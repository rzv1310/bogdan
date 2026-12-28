import { useEffect } from "react";
import { collectHead, DEFAULT_META_KEYWORDS, isPrerender, SITE_ORIGIN } from "@/lib/ssr-head";

/**
 * Canonical / og:url must be absolute URLs on the production origin, with no
 * trailing slash (except the homepage) so they stay consistent with sitemap.xml.
 */
function toAbsoluteUrl(value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  const path = value.startsWith("/") ? value : `/${value}`;
  const normalized = path.length > 1 ? path.replace(/\/+$/, "") : "/";
  return SITE_ORIGIN + normalized;
}

interface SEOOptions {
  title?: string;
  description?: string;
  // Undefined preserves existing behavior; null explicitly removes the tag.
  keywords?: string | null;
  canonical?: string;
  // Absolute or path-only URLs; if path-only, origin will be prefixed automatically
  alternates?: { ro?: string; en?: string; xDefault?: string };
  // Open Graph locale, e.g. "ro_RO" | "en_GB" | "en_US"
  locale?: string;
  // Meta robots directives for search engine optimization
  robotsDirectives?: string;
  // Schema.org structured data to inject into <head>
  schemas?: object[];
  // Open Graph type; articles pass "article" together with their ISO dates.
  ogType?: string;
  ogImageAlt?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

export function useSEO({ title, description, keywords, canonical, alternates, locale, robotsDirectives, schemas, ogType, ogImageAlt, publishedTime, modifiedTime }: SEOOptions) {
  // Build-time prerender: report the metadata so it can be written into the
  // static HTML head. No-op in the browser.
  if (isPrerender) {
    collectHead({ title, description, keywords, canonical, alternates, locale, robotsDirectives, schemas, ogType, ogImageAlt, publishedTime, modifiedTime });
  }

  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }

    const removedKeywords = keywords === null
      ? Array.from(document.head.querySelectorAll<HTMLMetaElement>('meta[name="keywords"]'))
      : [];
    if (keywords === null) {
      removedKeywords.forEach((tag) => tag.remove());
    } else if (keywords) {
      let kw = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null;
      if (!kw) {
        kw = document.createElement('meta');
        kw.setAttribute('name', 'keywords');
        document.head.appendChild(kw);
      }
      kw.setAttribute('content', keywords);
    }

    const origin = window.location.origin;
    const url = toAbsoluteUrl(canonical || window.location.pathname);
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', url);

    // Open Graph basics
    const setMeta = (selector: string, attr: 'property' | 'name', name: string, content: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    if (title) setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    if (description) setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', ogType || 'website');
    // Article-only tags: set them for this route, drop the previous route's.
    for (const [name, content] of [
      ['og:image:alt', ogImageAlt],
      ['article:published_time', publishedTime],
      ['article:modified_time', modifiedTime],
    ] as const) {
      if (content) setMeta(`meta[property="${name}"]`, 'property', name, content);
      else document.head.querySelector(`meta[property="${name}"]`)?.remove();
    }
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    if (locale) setMeta('meta[property="og:locale"]', 'property', 'og:locale', locale);

    // Twitter basics
    if (title) setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    if (description) setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');

    // Meta robots and googlebot directives
    if (robotsDirectives) {
      setMeta('meta[name="robots"]', 'name', 'robots', robotsDirectives);
      setMeta('meta[name="googlebot"]', 'name', 'googlebot', robotsDirectives);
    }

    // hreflang alternates: drop the ones the previous route left behind and
    // this route does not declare (a Romanian-only page has none).
    const declared: Record<string, string | undefined> = {
      ro: alternates?.ro,
      en: alternates?.en,
      "x-default": alternates?.xDefault,
    };
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => {
      if (!declared[el.getAttribute("hreflang") ?? ""]) el.remove();
    });
    if (alternates) {
      const ensureLink = (hreflang: string, href?: string) => {
        if (!href) return;
        const absolute = href.startsWith('http') ? href : origin + href;
        let el = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`) as HTMLLinkElement | null;
        if (!el) {
          el = document.createElement('link');
          el.setAttribute('rel', 'alternate');
          el.setAttribute('hreflang', hreflang);
          document.head.appendChild(el);
        }
        el.setAttribute('href', absolute);
      };
      ensureLink('ro', alternates.ro);
      ensureLink('en', alternates.en);
      if (alternates.xDefault) ensureLink('x-default', alternates.xDefault);
    }

    // Schema.org structured data: always remove the previous route's managed
    // payload, including when the destination route has no JSON-LD of its own.
    const existingSchemas = document.head.querySelectorAll('script[type="application/ld+json"][data-managed="true"]');
    existingSchemas.forEach(el => el.remove());

    if (schemas && schemas.length > 0) {
      // Inject all schemas as a single @graph so prerender and hydration match.
      let payload: object;
      if (schemas.length === 1 && (schemas[0] as Record<string, unknown>)["@graph"]) {
        payload = schemas[0];
      } else {
        const graph = schemas.map((schema) => {
          const { ["@context"]: _, ...rest } = schema as Record<string, unknown>;
          return rest;
        });
        payload = { "@context": "https://schema.org", "@graph": graph };
      }
      const script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-managed', 'true');
      script.textContent = JSON.stringify(payload);
      document.head.appendChild(script);
    }

    // Restore only the tags this route removed. The destination's own keywords
    // effect may then override them, exactly as before this opt-out existed.
    if (keywords === null) {
      return () => {
        if (document.head.querySelector('meta[name="keywords"]')) return;
        if (removedKeywords.length) {
          removedKeywords.forEach((tag) => document.head.appendChild(tag));
        } else {
          const tag = document.createElement('meta');
          tag.name = 'keywords';
          tag.content = DEFAULT_META_KEYWORDS;
          document.head.appendChild(tag);
        }
      };
    }
  }, [title, description, keywords, canonical, alternates, locale, robotsDirectives, schemas, ogType, ogImageAlt, publishedTime, modifiedTime]);
}
