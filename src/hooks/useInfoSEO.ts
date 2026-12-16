import { useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { infoGraph, type SitemapLink } from "@/lib/schema-pagini-informative";

type InfoSEOOptions = Omit<Parameters<typeof useSEO>[0], "schemas">;

/**
 * SEO head for /harta-site, /termeni-si-conditii, /gdpr and /politica-cookies:
 * the JSON-LD is always the single graph from schema-pagini-informative for
 * that path. `links` (sitemap page only) must be a stable array of the links
 * the page shows, in visible order.
 */
export function useInfoSEO(path: string, options: InfoSEOOptions, links?: readonly SitemapLink[]) {
  const schemas = useMemo(() => {
    const graph = infoGraph(path, links);
    return graph ? [graph] : [];
  }, [path, links]);
  useSEO({ ...options, schemas });
}
