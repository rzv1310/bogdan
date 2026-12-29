/**
 * Build-time SEO validation for the prerendered output.
 *
 * Reads every prerendered page from dist/ and checks title, description,
 * canonical, hreflang reciprocity, JSON-LD validity and the Open Graph /
 * Twitter Card set. Any error fails the build.
 */
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { ROUTES, SITE_ORIGIN } from "./routes.mjs";
import { checkNap } from "./nap.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");

/** Routes that intentionally exist only in Romanian (no hreflang pair). */
const RO_ONLY = new Set([
  "/cazuri-reprezentative",
  "/calculator-despagubiri",
  "/te-cheama-politia-prin-telefon",
  "/cearta-loc-parcare-dosar-penal",
  "/protest-bucuresti-amenda-sau-dosar-penal",
  "/delapidare-universitatea-bucuresti-arestare",
  "/blog/plangere-penala",
  "/blog/plangere-prealabila",
  "/harta-site",
  "/servicii/urmarire-penala",
  "/servicii/masuri-preventive",
  "/servicii/infractiuni-contra-persoanei",
  "/servicii/executarea-pedepselor",
  "/servicii/liberare-conditionata",
  "/servicii/reabilitare-cazier-judiciar",
  "/servicii/contestatie-executare-penala",
  "/servicii/contopirea-pedepselor",
  "/servicii/amanarea-executarii-pedepsei",
  "/servicii/intreruperea-executarii-pedepsei",
  "/servicii/suspendarea-executarii-pedepsei",
  "/servicii/prescriptia-executarii-pedepsei",
  "/servicii/revocarea-suspendarii",
]);

const errors = [];
const warnings = [];
const err = (route, message) => errors.push(`${route}: ${message}`);
const warn = (route, message) => warnings.push(`${route}: ${message}`);

const abs = (route) => SITE_ORIGIN + (route === "/" ? "/" : route);

const fileFor = (route) =>
  route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route, "index.html");

const metaContent = (html, attr, name) => {
  const matches = [
    ...html.matchAll(
      new RegExp(`<meta\\s+${attr}="${name}"\\s+content="([^"]*)"[^>]*>`, "gi"),
    ),
  ];
  return matches.map((m) => m[1]);
};

const decode = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

const REQUIRED_SOCIAL = [
  ["property", "og:title"],
  ["property", "og:description"],
  ["property", "og:type"],
  ["property", "og:url"],
  ["property", "og:locale"],
  ["property", "og:site_name"],
  ["property", "og:image"],
  ["name", "twitter:card"],
  ["name", "twitter:title"],
  ["name", "twitter:description"],
  ["name", "twitter:image"],
];

/** Service pages must carry BreadcrumbList + LegalService (+ FAQPage where a FAQ exists). */
const isServiceRoute = (route) => route.startsWith("/servicii/") || route.startsWith("/en/services/");
/** /servicii and the Romanian service pages publish only the src/lib/schema-servicii.ts graph. */
const isRoServiceGraphRoute = (route) => route === "/servicii" || route.startsWith("/servicii/");

/**
 * Romanian resource pages: /blog, the calculator and every article in
 * src/pages/blog (read from each file's PATH constant). They publish only the
 * src/lib/schema-resurse.ts graph.
 */
const RESOURCE_INDEX = "/blog";
const RESOURCE_APP = "/calculator-despagubiri";
const ARTICLE_ROUTES = [];
for (const file of await readdir(path.join(root, "src/pages/blog"))) {
  if (!file.endsWith(".tsx")) continue;
  const source = await readFile(path.join(root, "src/pages/blog", file), "utf8");
  const match = source.match(/^const PATH = "([^"]+)";/m);
  if (!match) throw new Error(`src/pages/blog/${file} has no PATH constant`);
  ARTICLE_ROUTES.push(match[1]);
}
const RESOURCE_ROUTES = new Set([RESOURCE_INDEX, RESOURCE_APP, ...ARTICLE_ROUTES]);
/** Articles with downloadable models: their graph also carries the ItemList of documents. */
const DOCUMENT_ARTICLES = new Map([
  ["/blog/plangere-penala", 14],
  ["/blog/plangere-prealabila", 2],
]);

/** Every English page publishes only the src/lib/schema-en.ts graph. */
const isEnglishRoute = (route) => route === "/en" || route.startsWith("/en/");

/** Informative pages: they publish only the src/lib/schema-pagini-informative.ts graph. */
const INFO_SITEMAP = "/harta-site";
const INFO_ROUTES = new Set([INFO_SITEMAP, "/termeni-si-conditii", "/gdpr", "/politica-cookies"]);

function validateBreadcrumb(route, node) {
  const items = node.itemListElement;
  if (!Array.isArray(items) || items.length < 2) {
    err(route, "BreadcrumbList needs at least 2 itemListElement entries");
    return;
  }
  items.forEach((item, index) => {
    if (item?.["@type"] !== "ListItem") err(route, `BreadcrumbList item ${index + 1} is not a ListItem`);
    if (item?.position !== index + 1) err(route, `BreadcrumbList item ${index + 1} has wrong position`);
    if (!item?.name) err(route, `BreadcrumbList item ${index + 1} has no name`);
    const target = item?.item ?? item?.["@id"];
    const isLast = index === items.length - 1;
    if (!target && !isLast) err(route, `BreadcrumbList item ${index + 1} has no item URL`);
    if (target && !String(target).startsWith(SITE_ORIGIN)) {
      err(route, `BreadcrumbList item ${index + 1} URL is not absolute on ${SITE_ORIGIN}`);
    }
  });
}

const LEGAL_SERVICE_DESCRIPTION_OPTIONAL = new Set(["/despre-mine", "/cazuri-reprezentative", "/contact"]);

function validateLegalService(route, node) {
  // Reference-only stubs ({ "@type": ..., "@id": ... }) point at the full node elsewhere.
  const keys = Object.keys(node).filter((key) => key !== "@type" && key !== "@context");
  if (keys.length === 1 && keys[0] === "@id") return;

  if (!node.name) err(route, "LegalService has no name");
  if (
    !node.description &&
    !LEGAL_SERVICE_DESCRIPTION_OPTIONAL.has(route) &&
    !isRoServiceGraphRoute(route) &&
    !RESOURCE_ROUTES.has(route) &&
    !INFO_ROUTES.has(route) &&
    !isEnglishRoute(route)
  ) {
    err(route, "LegalService has no description");
  }
  if (!node.url) err(route, "LegalService has no url");
  else if (!String(node.url).startsWith(SITE_ORIGIN)) err(route, "LegalService url is not absolute");
  if (!node.areaServed) err(route, "LegalService has no areaServed");
  const person = node.provider ?? node.founder ?? node.employee;
  // The supplied graph of the informative pages has no Person (no personal author there).
  if (!person && !INFO_ROUTES.has(route)) err(route, "LegalService has no provider/founder reference");
  if (!node.telephone && !person?.telephone) err(route, "LegalService has no telephone");
}


function validateFaq(route, node) {
  const entities = node.mainEntity;
  if (!Array.isArray(entities) || entities.length === 0) {
    err(route, "FAQPage has no mainEntity questions");
    return;
  }
  entities.forEach((question, index) => {
    if (question?.["@type"] !== "Question") err(route, `FAQPage entry ${index + 1} is not a Question`);
    if (!question?.name) err(route, `FAQPage entry ${index + 1} has no question text (name)`);
    const answer = question?.acceptedAnswer;
    if (!answer || answer["@type"] !== "Answer") err(route, `FAQPage entry ${index + 1} has no Answer`);
    else if (!answer.text?.trim()) err(route, `FAQPage entry ${index + 1} Answer has no text`);
  });
}

function validateFaqHeadings(route, html) {
  const hasFaqContent = /Întrebări frecvente|Frequently asked/i.test(html);
  if (!hasFaqContent) return;

  const h2Matches = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)];
  for (const match of h2Matches) {
    const text = match[1].replace(/<[^>]+>/g, "");
    if (!/Întrebări frecvente|Frequently asked/i.test(text)) continue;

    const start = match.index + match[0].length;
    const nextClose = html.indexOf("</section>", start) !== -1
      ? html.indexOf("</section>", start)
      : html.indexOf("</main>", start) !== -1
        ? html.indexOf("</main>", start)
        : html.length;
    const snippet = html.slice(start, nextClose);
    const h3Count = (snippet.match(/<h3[^>]*>/gi) || []).length;
    if (h3Count === 0) {
      err(route, "FAQ section found but questions are not marked as <h3>");
    }
  }
}

/** The business entity was previously identified by an S3 URL. It must be gone. */
const LEGACY_BUSINESS_ID = "https://s3.amazonaws.com/slstacks/avocatpenalbucuresti/id.html";

const HOME_REQUIRED_NODES = {
  "/": [
    ["WebPage", `${SITE_ORIGIN}/#webpage`],
    ["LegalService", `${SITE_ORIGIN}/#legalservice`],
    ["Person", `${SITE_ORIGIN}/despre-mine#person`],
    ["WebSite", `${SITE_ORIGIN}/#website`],
  ],
};

/** Exact source-of-truth schemas supplied for these Romanian routes. */
const SUPPLIED_SCHEMA_FILES = {
  "/": "src/lib/schemas/homepage-ro.json",
  "/despre-mine": "src/lib/schemas/about-ro.json",
  "/contact": "src/lib/schemas/contact-ro.json",
};

/**
 * Guards the single-script @graph shape: one data-managed script per page, a
 * payload of @context + @graph, and exactly one top-level definition per @id.
 * Repeated @id values used as references (publisher, worksFor, itemReviewed,
 * provider, isPartOf, ...) are expected and are not duplicates.
 */
function validateGraphShape(route, html) {
  const managed = [
    ...html.matchAll(
      /<script type="application\/ld\+json"[^>]*data-managed="true"[^>]*>([\s\S]*?)<\/script>/g,
    ),
  ];
  if (managed.length > 1) {
    err(route, `expected exactly one data-managed JSON-LD script, found ${managed.length}`);
  }
  if (managed.length === 0) return;

  let parsed;
  try {
    parsed = JSON.parse(managed[0][1].replace(/\\u003c/g, "<"));
  } catch {
    return; // parse errors are reported by collectJsonLd
  }

  if (!parsed["@context"]) err(route, "JSON-LD payload has no @context");
  if (!Array.isArray(parsed["@graph"])) {
    err(route, "JSON-LD payload is not an @context + @graph structure");
    return;
  }

  // Top-level definitions only: reference stubs never appear at graph level.
  const seenIds = new Map();
  for (const node of parsed["@graph"]) {
    const id = node?.["@id"];
    if (!id) continue;
    const count = (seenIds.get(id) ?? 0) + 1;
    seenIds.set(id, count);
    if (count === 2) err(route, `duplicate top-level @graph definition for @id "${id}"`);
  }

  const required = HOME_REQUIRED_NODES[route];
  if (required) {
    for (const [type, id] of required) {
      const node = parsed["@graph"].find((n) => n?.["@id"] === id);
      if (!node) err(route, `homepage @graph is missing node ${type} (${id})`);
      else {
        const typeList = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
        if (!typeList.includes(type)) err(route, `node ${id} is not a ${type}`);
      }
    }
  }

  // Legacy business @id must be gone everywhere.
  if (html.includes(LEGACY_BUSINESS_ID)) err(route, "legacy S3 business @id is still present");

  // priceRange: exactly one occurrence, value "$$".
  const priceRanges = [...html.matchAll(/"priceRange"\s*:\s*"([^"]*)"/g)].map((m) => m[1]);
  if (priceRanges.length > 1) {
    err(route, `priceRange appears ${priceRanges.length} times (expected at most one)`);
  }
  for (const value of priceRanges) {
    if (value !== "$$") err(route, `priceRange must be "$$" (found "${value}")`);
  }
}

async function validateSuppliedSchema(route, html) {
  const source = SUPPLIED_SCHEMA_FILES[route];
  if (!source) return;

  const scripts = [
    ...html.matchAll(
      /<script\s+type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g,
    ),
  ];
  if (scripts.length !== 1) {
    err(route, `expected exactly one JSON-LD script, found ${scripts.length}`);
    return;
  }
  if (!scripts[0][1].includes('data-managed="true"')) {
    err(route, "supplied JSON-LD is not the managed head script");
  }

  try {
    const actual = JSON.parse(scripts[0][2].replace(/\\u003c/g, "<"));
    const expected = JSON.parse(await readFile(path.join(root, source), "utf8"));
    if (!isDeepStrictEqual(actual, expected)) {
      err(route, `JSON-LD differs from ${source}`);
    }
  } catch (error) {
    err(route, `supplied JSON-LD comparison failed (${error.message})`);
  }
}

/**
 * Romanian service routes: exactly one managed JSON-LD script holding the
 * schema-servicii graph for this URL, no FAQPage, no leftovers from old schemas.
 * On /servicii the ItemList must list exactly the prerendered /servicii/* pages,
 * so adding or renaming a page without updating the module fails the build.
 */
function validateServiceGraph(route, html) {
  if (!isRoServiceGraphRoute(route)) return;
  const scripts = [
    ...html.matchAll(/<script\s+type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g),
  ];
  if (scripts.length !== 1) {
    err(route, `expected exactly one JSON-LD script, found ${scripts.length}`);
    return;
  }
  if (!scripts[0][1].includes('data-managed="true"')) err(route, "service JSON-LD is not the managed head script");
  if (html.indexOf(scripts[0][0]) > html.indexOf("</head>")) err(route, "service JSON-LD is not inside <head>");
  let graph;
  try {
    graph = JSON.parse(scripts[0][2].replace(/\\u003c/g, "<"))["@graph"];
  } catch (error) {
    err(route, `service JSON-LD does not parse (${error.message})`);
    return;
  }
  if (!Array.isArray(graph)) {
    err(route, "service JSON-LD has no @graph");
    return;
  }
  const url = SITE_ORIGIN + route;
  const isIndex = route === "/servicii";
  const expected = [
    [isIndex ? "CollectionPage" : "WebPage", `${url}#webpage`],
    [isIndex ? "ItemList" : "Service", isIndex ? `${url}#lista-servicii` : `${url}#service`],
    ["BreadcrumbList", `${url}#breadcrumb`],
    ["WebSite", `${SITE_ORIGIN}/#website`],
    ["LegalService", `${SITE_ORIGIN}/#legalservice`],
    ["Person", `${SITE_ORIGIN}/despre-mine#person`],
  ];
  const actual = graph.map((node) => `${node?.["@type"]} ${node?.["@id"]}`);
  const wanted = expected.map(([type, id]) => `${type} ${id}`);
  if (actual.length !== wanted.length || wanted.some((entry, index) => actual[index] !== entry)) {
    err(route, `service @graph must be exactly [${wanted.join(", ")}] (found [${actual.join(", ")}])`);
    return;
  }
  const page = graph[0];
  if (page.url !== url) err(route, `service WebPage url is ${page.url}, expected ${url}`);
  if (page.mainEntity?.["@id"] !== expected[1][1]) err(route, "service WebPage mainEntity does not point at the page entity");
  if (isIndex) {
    const listed = (graph[1].itemListElement ?? []).map((entry) => entry?.item?.url).sort();
    const prerendered = ROUTES.filter((r) => r.startsWith("/servicii/")).map((r) => SITE_ORIGIN + r).sort();
    if (graph[1].numberOfItems !== listed.length) err(route, "ItemList numberOfItems differs from its entries");
    const missing = prerendered.filter((item) => !listed.includes(item));
    const extra = listed.filter((item) => !prerendered.includes(item));
    if (missing.length) err(route, `schema-servicii.ts is missing service pages: ${missing.join(", ")}`);
    if (extra.length) err(route, `schema-servicii.ts lists pages that do not exist: ${extra.join(", ")}`);
    // The ItemList follows the service links the page shows, in the same order.
    const entries = graph[1].itemListElement ?? [];
    const ordered = entries.map((entry) => entry?.item?.url);
    if (new Set(ordered).size !== ordered.length) err(route, "ItemList lists a service more than once");
    entries.forEach((entry, index) => {
      if (entry?.position !== index + 1) err(route, `ItemList position ${entry?.position} at index ${index} is not consecutive`);
    });
    const body = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>")).replace(/<!--.*?-->/g, "");
    const shown = [];
    for (const [, href] of body.matchAll(/<a\s[^>]*href="(\/servicii\/[^"#?]+)"/g)) {
      const item = SITE_ORIGIN + href;
      if (!shown.includes(item)) shown.push(item);
    }
    if (shown.length !== ordered.length || shown.some((item, index) => item !== ordered[index])) {
      const at = shown.findIndex((item, index) => item !== ordered[index]);
      err(route, `ItemList order differs from the visible service links (${shown.length} shown, ${ordered.length} listed; first difference at position ${at + 1}: page ${shown[at]}, list ${ordered[at]})`);
    }
  }
}

/**
 * Resource routes: exactly one managed JSON-LD script in <head> holding the
 * schema-resurse graph for this URL. The /blog ItemList must list the
 * calculator plus exactly the articles in src/pages/blog, so adding or renaming
 * an article without updating the module fails the build.
 */
const resourceApplications = new Map();

/**
 * The two complaint articles: the headline is the visible H1, the ItemList
 * names each downloadable model once, every listed file exists in the build
 * and every download link on the page points to a listed file.
 */
function validateDocumentArticle(route, html, graph) {
  const [, , article, list] = graph;
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, "")));
  if (h1.length !== 1) err(route, `expected exactly one <h1>, found ${h1.length}`);
  else if (h1[0] !== article.headline) err(route, "BlogPosting headline differs from the visible H1");
  const items = list.itemListElement ?? [];
  if (items.length !== DOCUMENT_ARTICLES.get(route) || list.numberOfItems !== items.length)
    err(route, `document ItemList must have ${DOCUMENT_ARTICLES.get(route)} entries (found ${items.length})`);
  const listed = new Set();
  items.forEach((entry, index) => {
    if (entry.position !== index + 1) err(route, `document ${index + 1} has wrong position`);
    const encodings = entry.item?.encoding ?? [];
    if (entry.item?.["@type"] !== "DigitalDocument" || encodings.length !== 2) err(route, `document ${index + 1} is not a DigitalDocument with two encodings`);
    for (const { contentUrl } of encodings) {
      const file = String(contentUrl).replace(SITE_ORIGIN, "");
      if (listed.has(file)) err(route, `document file listed twice: ${file}`);
      listed.add(file);
      if (!existsSync(path.join(distDir, file))) err(route, `document file is missing from the build: ${file}`);
    }
  });
  const linked = new Set([...html.matchAll(/href="(\/documente\/plangeri\/[^"]+)"/g)].map((m) => m[1]));
  for (const file of linked) if (!listed.has(file)) err(route, `download link is not in the document ItemList: ${file}`);
  for (const file of listed) if (!linked.has(file)) err(route, `listed document has no download link on the page: ${file}`);
  if (/<!--\s*(CUPRINS|FORMULAR|GENERATOR|CALCULATOR|FILE)/.test(html) || /\{#[a-z-]+\}/.test(html))
    err(route, "an unexpanded content marker is visible in the HTML");
}

function validateResourceGraph(route, html) {
  if (!RESOURCE_ROUTES.has(route)) return;
  const scripts = [
    ...html.matchAll(/<script\s+type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g),
  ];
  if (scripts.length !== 1) {
    err(route, `expected exactly one JSON-LD script, found ${scripts.length}`);
    return;
  }
  if (!scripts[0][1].includes('data-managed="true"')) err(route, "resource JSON-LD is not the managed head script");
  if (html.indexOf(scripts[0][0]) > html.indexOf("</head>")) err(route, "resource JSON-LD is not inside <head>");
  let graph;
  try {
    graph = JSON.parse(scripts[0][2].replace(/\\u003c/g, "<"))["@graph"];
  } catch (error) {
    err(route, `resource JSON-LD does not parse (${error.message})`);
    return;
  }
  if (!Array.isArray(graph)) {
    err(route, "resource JSON-LD has no @graph");
    return;
  }
  const url = SITE_ORIGIN + route;
  const blog = ["Blog", `${SITE_ORIGIN}${RESOURCE_INDEX}#blog`];
  const app = ["WebApplication", `${SITE_ORIGIN}${RESOURCE_APP}#app`];
  const pageNodes =
    route === RESOURCE_INDEX
      ? [["CollectionPage", `${url}#webpage`], ["BreadcrumbList", `${url}#breadcrumb`], ["ItemList", `${url}#lista-resurse`], blog, app]
      : route === RESOURCE_APP
        ? [["WebPage", `${url}#webpage`], ["BreadcrumbList", `${url}#breadcrumb`], app]
        : DOCUMENT_ARTICLES.has(route)
          ? [["WebPage", `${url}#webpage`], ["BreadcrumbList", `${url}#breadcrumb`], ["BlogPosting", `${url}#article`], ["ItemList", `${url}#modele`], blog]
          : [["WebPage", `${url}#webpage`], ["BreadcrumbList", `${url}#breadcrumb`], ["BlogPosting", `${url}#article`], blog];
  const expected = [
    ...pageNodes,
    ["WebSite", `${SITE_ORIGIN}/#website`],
    ["LegalService", `${SITE_ORIGIN}/#legalservice`],
    ["Person", `${SITE_ORIGIN}/despre-mine#person`],
  ];
  const actual = graph.map((node) => `${node?.["@type"]} ${node?.["@id"]}`);
  const wanted = expected.map(([type, id]) => `${type} ${id}`);
  if (actual.length !== wanted.length || wanted.some((entry, index) => actual[index] !== entry)) {
    err(route, `resource @graph must be exactly [${wanted.join(", ")}] (found [${actual.join(", ")}])`);
    return;
  }
  if (graph[0].url !== url) err(route, `resource page url is ${graph[0].url}, expected ${url}`);
  if (/"(aggregateRating|review)"\s*:/.test(scripts[0][2])) err(route, "resource JSON-LD must not carry ratings or reviews");
  if (DOCUMENT_ARTICLES.has(route)) validateDocumentArticle(route, html, graph);
  if (route === RESOURCE_INDEX || route === RESOURCE_APP) {
    resourceApplications.set(route, graph[route === RESOURCE_INDEX ? 4 : 2]);
  }
  if (route === RESOURCE_INDEX) {
    const listed = (graph[2].itemListElement ?? []).map((entry) => entry?.item?.["@id"]);
    const posts = (graph[3].blogPost ?? []).map((post) => post?.["@id"]);
    const articles = ARTICLE_ROUTES.map((r) => `${SITE_ORIGIN}${r}#article`);
    if (graph[2].numberOfItems !== listed.length) err(route, "ItemList numberOfItems differs from its entries");
    if (listed[0] !== app[1]) err(route, "ItemList must start with the calculator WebApplication");
    for (const [label, ids] of [["ItemList", listed.slice(1)], ["Blog.blogPost", posts]]) {
      const missing = articles.filter((id) => !ids.includes(id));
      const extra = ids.filter((id) => !articles.includes(id));
      if (missing.length) err(route, `schema-resurse.ts ${label} is missing articles: ${missing.join(", ")}`);
      if (extra.length) err(route, `schema-resurse.ts ${label} lists articles that do not exist: ${extra.join(", ")}`);
    }
  }
}

/**
 * /cazuri-reprezentative: exactly one managed head script, equal to the graph
 * built from src/lib/schemas/cazuri-reprezentative.json (page nodes + ItemList)
 * and the WebSite, LegalService and Person nodes of about-ro.json. The ItemList
 * must match the articles the page shows.
 */
const CASES_ROUTE = "/cazuri-reprezentative";
async function validateCasesGraph(route, html) {
  if (route !== CASES_ROUTE) return;
  const scripts = [
    ...html.matchAll(/<script\s+type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g),
  ];
  if (scripts.length !== 1) {
    err(route, `expected exactly one JSON-LD script, found ${scripts.length}`);
    return;
  }
  if (!scripts[0][1].includes('data-managed="true"')) err(route, "cases JSON-LD is not the managed head script");
  if (html.indexOf(scripts[0][0]) > html.indexOf("</head>")) err(route, "cases JSON-LD is not inside <head>");
  if (/"(FAQPage|Attorney|aggregateRating|review)"/.test(scripts[0][2])) {
    err(route, "cases JSON-LD must not carry FAQPage, Attorney, ratings or reviews");
  }
  let actual;
  try {
    actual = JSON.parse(scripts[0][2].replace(/\\u003c/g, "<"));
  } catch (error) {
    err(route, `cases JSON-LD does not parse (${error.message})`);
    return;
  }
  const read = async (file) => JSON.parse(await readFile(path.join(root, file), "utf8"));
  const data = await read("src/lib/schemas/cazuri-reprezentative.json");
  const identity = await read("src/lib/schemas/business-identity.json");
  const about = (await read("src/lib/schemas/about-ro.json"))["@graph"];
  const url = SITE_ORIGIN + route;
  const ids = [`${SITE_ORIGIN}/#website`, `${SITE_ORIGIN}/#legalservice`, `${SITE_ORIGIN}/despre-mine#person`];
  const cases = data.groups.flatMap((group) => group.cases);
  const title = metaContent(html, "property", "og:title")[0];
  const description = metaContent(html, "name", "description")[0];
  const expected = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: decode(title ?? ""),
        description: decode(description ?? ""),
        inLanguage: "ro-RO",
        isPartOf: { "@id": ids[0] },
        publisher: { "@id": ids[1] },
        author: { "@id": ids[2] },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: { "@id": `${url}#lista` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Acasă", item: `${SITE_ORIGIN}/` },
          { "@type": "ListItem", position: 2, name: data.title, item: url },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${url}#lista`,
        name: data.title,
        numberOfItems: cases.length,
        itemListElement: cases.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: `${url}#${item.id}`,
        })),
      },
      ...ids.map((id) => {
        const node = about.find((entry) => entry["@id"] === id);
        return id.endsWith("#person") ? node : { ...node, ...identity };
      }),
    ],
  };
  if (!isDeepStrictEqual(actual, expected)) err(route, "JSON-LD differs from the cases graph");

  // The visible articles (id + H3) must be exactly the ItemList entries.
  const body = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>"));
  const shown = [...body.matchAll(/<article\b[^>]*\bid="([^"]+)"[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(
    ([, id, inner]) => `${id}|${decode(inner.replace(/<[^>]+>/g, "")).trim()}`,
  );
  const listed = cases.map((item) => `${item.id}|${item.title}`);
  if (!isDeepStrictEqual(shown, listed)) {
    err(route, `visible articles (${shown.length}) differ from the ItemList (${listed.length})`);
  }
}

/**
 * /harta-site, /termeni-si-conditii, /gdpr, /politica-cookies: exactly the
 * schema-pagini-informative graph in one head script. On the sitemap page the
 * ItemList must match the links the page shows and its "Total pagini" counter.
 */
function validateInfoGraph(route, html) {
  if (!INFO_ROUTES.has(route)) return;
  const scripts = [
    ...html.matchAll(/<script\s+type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g),
  ];
  if (scripts.length !== 1) {
    err(route, `expected exactly one JSON-LD script, found ${scripts.length}`);
    return;
  }
  if (!scripts[0][1].includes('data-managed="true"')) err(route, "info JSON-LD is not the managed head script");
  if (html.indexOf(scripts[0][0]) > html.indexOf("</head>")) err(route, "info JSON-LD is not inside <head>");
  let graph;
  try {
    graph = JSON.parse(scripts[0][2].replace(/\\u003c/g, "<"))["@graph"];
  } catch (error) {
    err(route, `info JSON-LD does not parse (${error.message})`);
    return;
  }
  if (!Array.isArray(graph)) {
    err(route, "info JSON-LD has no @graph");
    return;
  }
  const url = SITE_ORIGIN + route;
  const isSitemap = route === INFO_SITEMAP;
  const expected = [
    [isSitemap ? "CollectionPage" : "WebPage", `${url}#webpage`],
    ["BreadcrumbList", `${url}#breadcrumb`],
    ["WebSite", `${SITE_ORIGIN}/#website`],
    ["LegalService", `${SITE_ORIGIN}/#legalservice`],
    ...(isSitemap ? [["ItemList", `${url}#lista-pagini`]] : []),
  ];
  const actual = graph.map((node) => `${node?.["@type"]} ${node?.["@id"]}`);
  const wanted = expected.map(([type, id]) => `${type} ${id}`);
  if (actual.length !== wanted.length || wanted.some((entry, index) => actual[index] !== entry)) {
    err(route, `info @graph must be exactly [${wanted.join(", ")}] (found [${actual.join(", ")}])`);
    return;
  }
  if (graph[0].url !== url) err(route, `info page url is ${graph[0].url}, expected ${url}`);
  if (/"(aggregateRating|review|author|dateModified|datePublished)"\s*:/.test(scripts[0][2])) {
    err(route, "info JSON-LD must not carry ratings, reviews, authors or dates");
  }
  if (!isSitemap) return;

  const items = graph[4].itemListElement ?? [];
  if (graph[4].numberOfItems !== items.length) err(route, "ItemList numberOfItems differs from its entries");
  const body = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>")).replace(/<!--.*?-->/g, "");
  const shown = Number(body.match(/Total pagini:\s*(\d+)/)?.[1]);
  if (shown !== items.length) {
    err(route, `"Total pagini" shows ${shown}, ItemList has ${items.length} entries`);
  }
  // Visible links of the page content (the menu and footer sit outside <main>).
  const visible = new Map();
  for (const [, href, inner] of body.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const text = decode(inner.replace(/<[^>]+>/g, "")).trim();
    if (!visible.has(href)) visible.set(href, text);
  }
  items.forEach((item, index) => {
    const pathName = String(item.url).slice(SITE_ORIGIN.length) || "/";
    if (item.position !== index + 1) err(route, `ItemList entry ${index + 1} has wrong position`);
    if (!ROUTES.includes(pathName)) err(route, `ItemList lists ${pathName}, which is not a published page`);
    if (!visible.has(pathName)) err(route, `ItemList lists ${pathName}, which the page does not show`);
    else if (visible.get(pathName) !== item.name) {
      err(route, `ItemList name for ${pathName} is "${item.name}", the page shows "${visible.get(pathName)}"`);
    }
  });
  // The list is the XML sitemap minus this page: no duplicates, nothing missing, in visible order.
  const listed = items.map((item) => String(item.url).slice(SITE_ORIGIN.length) || "/");
  const duplicates = listed.filter((pathName, index) => listed.indexOf(pathName) !== index);
  if (duplicates.length) err(route, `ItemList repeats: ${duplicates.join(", ")}`);
  if (listed.includes(route)) err(route, "ItemList must not list the sitemap page itself");
  const missing = ROUTES.filter((r) => r !== route && !listed.includes(r));
  if (missing.length) err(route, `ItemList misses published pages: ${missing.join(", ")}`);
  const shownOrder = [...visible.keys()].filter((href) => listed.includes(href));
  if (shownOrder.join("\n") !== listed.join("\n")) err(route, "ItemList order differs from the visible link order");
}

/**
 * English pages: exactly the schema-en graph in one managed head script. The
 * lists (homepage catalog, /en/services, /en/blog, /en/sitemap) must match the
 * links each page shows and the published routes, so adding or renaming an
 * English page without updating schema-en.ts fails the build.
 */
const EN_COLLECTIONS = new Set(["/en/services", "/en/blog", "/en/sitemap"]);
const EN_CALCULATOR = "/en/compensation-calculator";

function validateEnglishGraph(route, html) {
  if (!isEnglishRoute(route)) return;
  const scripts = [
    ...html.matchAll(/<script\s+type="application\/ld\+json"([^>]*)>([\s\S]*?)<\/script>/g),
  ];
  if (scripts.length !== 1) {
    err(route, `expected exactly one JSON-LD script, found ${scripts.length}`);
    return;
  }
  if (!scripts[0][1].includes('data-managed="true"')) err(route, "English JSON-LD is not the managed head script");
  if (html.indexOf(scripts[0][0]) > html.indexOf("</head>")) err(route, "English JSON-LD is not inside <head>");
  let graph;
  try {
    graph = JSON.parse(scripts[0][2].replace(/\\u003c/g, "<"))["@graph"];
  } catch (error) {
    err(route, `English JSON-LD does not parse (${error.message})`);
    return;
  }
  if (!Array.isArray(graph)) {
    err(route, "English JSON-LD has no @graph");
    return;
  }
  const url = SITE_ORIGIN + route;
  const firmId = `${SITE_ORIGIN}/#legalservice`;
  const siteId = `${SITE_ORIGIN}/#website`;
  const personId = `${SITE_ORIGIN}/despre-mine#person`;
  const isService = route.startsWith("/en/services/");
  const pageType =
    route === "/en/about" ? "ProfilePage" : route === "/en/contact" ? "ContactPage" : EN_COLLECTIONS.has(route) ? "CollectionPage" : "WebPage";
  const expected = [
    [pageType, `${url}#webpage`],
    ["WebSite", siteId],
    ["LegalService", firmId],
    ["Person", personId],
    ...(route === "/en" ? [] : [["BreadcrumbList", `${url}#breadcrumb`]]),
    ...(isService ? [["Service", `${url}#service`]] : []),
    ...(EN_COLLECTIONS.has(route) ? [["ItemList", `${url}#list`]] : []),
    ...(route === EN_CALCULATOR ? [["WebApplication", `${url}#app`]] : []),
  ];
  const actual = graph.map((node) => `${node?.["@type"]} ${node?.["@id"]}`);
  const wanted = expected.map(([type, id]) => `${type} ${id}`);
  if (actual.length !== wanted.length || wanted.some((entry, index) => actual[index] !== entry)) {
    err(route, `English @graph must be exactly [${wanted.join(", ")}] (found [${actual.join(", ")}])`);
    return;
  }
  const raw = scripts[0][2];
  if (/"(aggregateRating|review)"\s*:/.test(raw)) err(route, "English JSON-LD must not carry ratings or reviews");
  if (/"@type"\s*:\s*"(Attorney|FAQPage)"/.test(raw)) err(route, "English JSON-LD must not use Attorney or FAQPage");

  const [page, site, firm, person] = graph;
  if (page.url !== url) err(route, `English page url is ${page.url}, expected ${url}`);
  if (page.inLanguage !== "en") err(route, `English page inLanguage is ${page.inLanguage}`);
  if (page.isPartOf?.["@id"] !== siteId) err(route, "English page isPartOf does not point at the WebSite");
  if (page.publisher?.["@id"] !== firmId) err(route, "English page publisher does not point at the law office");
  if (!isDeepStrictEqual(site.inLanguage, ["ro-RO", "en"])) err(route, "WebSite must keep both languages");
  if (person.worksFor?.["@id"] !== firmId) err(route, "Person.worksFor does not point at the law office");
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  if (page.name !== title) err(route, `English page name "${page.name}" differs from <title> "${title}"`);
  const metaDescription = decode(metaContent(html, "name", "description")[0] ?? "");
  if (page.description !== metaDescription) err(route, "English page description differs from the meta description");

  // Links of the page content (the menu and footer sit outside <main>).
  const body = html.slice(html.indexOf("<main"), html.lastIndexOf("</main>")).replace(/<!--.*?-->/g, "");
  const visible = new Map();
  for (const [, href, inner] of body.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
    const text = decode(inner.replace(/<[^>]+>/g, "")).trim();
    if (!visible.has(href)) visible.set(href, text);
  }
  const toPath = (value) => String(value).slice(SITE_ORIGIN.length) || "/";
  // The homepage catalog covers all 12 categories; four of them are linked only from the page footer.
  const anywhere = new Set([...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => m[1]));
  const checkTargets = (label, paths, shown = visible) => {
    const duplicates = paths.filter((pathName, index) => paths.indexOf(pathName) !== index);
    if (duplicates.length) err(route, `${label} repeats: ${duplicates.join(", ")}`);
    for (const pathName of paths) {
      if (!ROUTES.includes(pathName)) err(route, `${label} lists ${pathName}, which is not a published page`);
      if (!shown.has(pathName)) err(route, `${label} lists ${pathName}, which the page does not show`);
    }
  };

  if (route !== "/en") {
    const trail = graph[4].itemListElement ?? [];
    page.breadcrumb?.["@id"] === graph[4]["@id"] || err(route, "English page breadcrumb reference is wrong");
    if (trail[0]?.item !== `${SITE_ORIGIN}/en`) err(route, "English breadcrumb must start at /en");
    if (trail.at(-1)?.item !== url) err(route, "English breadcrumb must end at the page itself");
    for (const item of trail) {
      if (!ROUTES.includes(toPath(item.item))) err(route, `English breadcrumb links ${item.item}, which is not a published page`);
    }
  }

  const enServices = ROUTES.filter((r) => r.startsWith("/en/services/"));
  if (route === "/en") {
    const catalog = firm.hasOfferCatalog;
    const offers = catalog?.itemListElement ?? [];
    if (page.mainEntity?.["@id"] !== firmId) err(route, "English homepage mainEntity must be the law office");
    if (catalog?.numberOfItems !== offers.length) err(route, "OfferCatalog numberOfItems differs from its entries");
    for (const offer of offers) {
      if (offer.itemOffered?.provider?.["@id"] !== firmId) err(route, `catalog Service ${offer.url} has no provider link`);
      if (offer.itemOffered?.url !== offer.url) err(route, `catalog Offer ${offer.url} differs from its Service url`);
    }
    checkTargets("OfferCatalog", offers.map((offer) => toPath(offer.url)), anywhere);
  } else if (route === "/en/about") {
    if (page.mainEntity?.["@id"] !== personId) err(route, "ProfilePage mainEntity must be the lawyer");
  } else if (route === "/en/contact") {
    if (page.mainEntity?.["@id"] !== firmId) err(route, "ContactPage mainEntity must be the law office");
  } else if (isService) {
    const service = graph[5];
    if (page.mainEntity?.["@id"] !== service["@id"]) err(route, "English service page mainEntity is wrong");
    if (service.url !== url) err(route, "English Service url differs from the page url");
    if (service.provider?.["@id"] !== firmId) err(route, "English Service provider does not point at the law office");
    if (!service.name) err(route, "English Service has no name");
  } else if (EN_COLLECTIONS.has(route)) {
    const list = graph[5];
    const items = list.itemListElement ?? [];
    if (page.mainEntity?.["@id"] !== list["@id"]) err(route, "CollectionPage mainEntity must be its ItemList");
    if (list.numberOfItems !== items.length) err(route, "ItemList numberOfItems differs from its entries");
    items.forEach((item, index) => {
      if (item.position !== index + 1) err(route, `ItemList entry ${index + 1} has wrong position`);
    });
    const listed = items.map((item) => toPath(item.item?.url ?? item.url));
    if (route === "/en/sitemap") {
      // The page deliberately links Romanian pages too: compare with what it shows, not with ROUTES.
      const duplicates = listed.filter((pathName, index) => listed.indexOf(pathName) !== index);
      if (duplicates.length) err(route, `ItemList repeats: ${duplicates.join(", ")}`);
      const shown = [...visible.keys()];
      if (shown.join("\n") !== listed.join("\n")) err(route, "ItemList differs from the visible links or their order");
      items.forEach((item) => {
        const pathName = toPath(item.url);
        if (!ROUTES.includes(pathName)) err(route, `ItemList lists ${pathName}, which is not a published page`);
        if (visible.has(pathName) && visible.get(pathName) !== item.name) {
          err(route, `ItemList name for ${pathName} is "${item.name}", the page shows "${visible.get(pathName)}"`);
        }
      });
      const total = Number(body.match(/Total pages:\s*(\d+)/)?.[1]);
      if (total !== items.length) err(route, `"Total pages" shows ${total}, ItemList has ${items.length} entries`);
      const missing = ROUTES.filter((r) => isEnglishRoute(r) && r !== route && !listed.includes(r));
      if (missing.length) err(route, `ItemList misses published English pages: ${missing.join(", ")}`);
    } else {
      checkTargets("ItemList", listed);
      if (route === "/en/services") {
        for (const item of items) {
          if (item.item?.provider?.["@id"] !== firmId) err(route, `listed Service ${item.item?.url} has no provider link`);
        }
        const missing = enServices.filter((r) => !listed.includes(r));
        if (missing.length) err(route, `schema-en.ts is missing service pages: ${missing.join(", ")}`);
        const shownOrder = [...visible.keys()].filter((href) => listed.includes(href));
        if (shownOrder.join("\n") !== listed.join("\n")) err(route, "ItemList order differs from the visible link order");
      } else if (listed.join() !== EN_CALCULATOR) {
        err(route, "the English resources list must hold only the calculator");
      }
    }
  } else if (route === EN_CALCULATOR) {
    const app = graph[5];
    if (page.mainEntity?.["@id"] !== app["@id"]) err(route, "calculator page mainEntity must be the WebApplication");
    if (!isDeepStrictEqual(app.offers, { "@type": "Offer", price: 0, priceCurrency: "RON", url })) {
      err(route, "English WebApplication must carry the free offer");
    }
  }
}

/**
 * Every page: each full LegalService / WebSite node carries exactly the
 * shared identity from src/lib/schemas/business-identity.json.
 */
const BUSINESS_IDENTITY = JSON.parse(
  await readFile(path.join(root, "src/lib/schemas/business-identity.json"), "utf8"),
);
const IDENTITY_IDS = new Set([`${SITE_ORIGIN}/#legalservice`, `${SITE_ORIGIN}/#website`]);

function validateBusinessIdentity(route, payload) {
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== "object") return;
    const isFull = Object.keys(node).some((key) => !key.startsWith("@"));
    if (IDENTITY_IDS.has(node["@id"]) && isFull) {
      if (node.name !== BUSINESS_IDENTITY.name) {
        err(route, `${node["@id"]} name is "${node.name}", expected "${BUSINESS_IDENTITY.name}"`);
      }
      if (!isDeepStrictEqual(node.alternateName, BUSINESS_IDENTITY.alternateName)) {
        err(route, `${node["@id"]} alternateName differs from business-identity.json`);
      }
    }
    Object.values(node).forEach(walk);
  };
  walk(payload);
}

function collectJsonLd(route, html) {
  validateGraphShape(route, html);

  const types = [];
  for (const match of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    let parsed;
    try {
      parsed = JSON.parse(match[1].replace(/\\u003c/g, "<"));
    } catch (error) {
      err(route, `JSON-LD does not parse (${error.message})`);
      continue;
    }
    for (const problem of checkNap(parsed, route)) err(route, `NAP mismatch: ${problem}`);
    validateBusinessIdentity(route, parsed);
    const nodes = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
    for (const node of nodes) {
      if (!node || !node["@type"]) {
        err(route, "JSON-LD node without @type");
        continue;
      }
      const type = Array.isArray(node["@type"]) ? node["@type"].join(",") : node["@type"];
      types.push(type);
      const typeList = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
      if (typeList.includes("BreadcrumbList")) validateBreadcrumb(route, node);
      if (typeList.includes("LegalService")) validateLegalService(route, node);
      if (typeList.includes("FAQPage")) validateFaq(route, node);
    }
  }
  if (types.length === 0) warn(route, "no JSON-LD on this page");
  const seen = new Set();
  for (const type of types) {
    if (seen.has(type)) err(route, `duplicate JSON-LD @type "${type}"`);
    seen.add(type);
  }

  if (isServiceRoute(route) && !isRoServiceGraphRoute(route) && !isEnglishRoute(route)) {
    const flat = types.flatMap((type) => type.split(","));
    for (const required of ["BreadcrumbList", "LegalService"]) {
      if (!flat.includes(required)) err(route, `service page is missing ${required} JSON-LD`);
    }
    // FAQPage is only valid when the page really renders a FAQ block.
    const hasFaqContent = /Întrebări frecvente|Frequently asked|FAQ/i.test(html);
    if (!flat.includes("FAQPage")) {
      if (hasFaqContent) err(route, "service page renders a FAQ but has no FAQPage JSON-LD");
      else warn(route, "service page has no FAQPage JSON-LD (no FAQ section on the page)");
    }
  }
  return types;
}

/**
 * Style rule (no-em-dash): em dashes and en dashes must never appear in the
 * site's source content. Prerender normalizes the HTML output, but source files
 * are flagged here so the text stays consistent everywhere (schema included).
 */
const DASH_SCAN_DIRS = [path.join(root, "src"), path.join(root, "scripts")];
const DASH_SCAN_FILES = [path.join(root, "index.html"), path.join(root, "public", "llms.txt")];
const DASH_SCAN_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".html", ".txt", ".md"]);

async function checkNoFancyDashes() {
  const targets = [...DASH_SCAN_FILES];
  for (const dir of DASH_SCAN_DIRS) {
    const stack = [dir];
    while (stack.length) {
      const current = stack.pop();
      let entries;
      try {
        entries = await readdir(current, { withFileTypes: true });
      } catch {
        continue;
      }
      for (const entry of entries) {
        const full = path.join(current, entry.name);
        if (entry.isDirectory()) {
          if (entry.name !== "node_modules" && entry.name !== "dist") stack.push(full);
        } else if (DASH_SCAN_EXT.has(path.extname(entry.name))) {
          targets.push(full);
        }
      }
    }
  }

  for (const file of targets) {
    let content;
    try {
      content = await readFile(file, "utf8");
    } catch {
      continue;
    }
    if (!/[\u2014\u2013]/.test(content)) continue;
    const rel = path.relative(root, file);
    content.split("\n").forEach((line, index) => {
      if (/[\u2014\u2013]/.test(line)) {
        errors.push(`${rel}:${index + 1}: em/en dash found - replace it with "-"`);
      }
    });
  }
}

async function main() {
  const pages = new Map();

  for (const route of ROUTES) {
    let html;
    try {
      html = await readFile(fileFor(route), "utf8");
    } catch {
      err(route, "prerendered HTML file is missing");
      continue;
    }

    const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
    if (!title) err(route, "missing or empty <title>");

    const description = metaContent(html, "name", "description");
    if (description.length !== 1 || !description[0].trim()) {
      err(route, `expected exactly one non-empty meta description (found ${description.length})`);
    }

    const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]*)"/g)].map((m) => m[1]);
    if (canonicals.length !== 1) {
      err(route, `expected exactly one canonical (found ${canonicals.length})`);
    } else if (canonicals[0] !== abs(route)) {
      err(route, `canonical is not self-referential: ${canonicals[0]} (expected ${abs(route)})`);
    }

    // Open Graph / Twitter
    for (const [attr, name] of REQUIRED_SOCIAL) {
      const values = metaContent(html, attr, name);
      if (values.length === 0) err(route, `missing ${name}`);
      else if (values.length > 1) err(route, `duplicate ${name} (${values.length} tags)`);
    }
    const ogUrl = metaContent(html, "property", "og:url")[0];
    if (ogUrl && canonicals[0] && ogUrl !== canonicals[0]) {
      err(route, `og:url (${ogUrl}) differs from canonical (${canonicals[0]})`);
    }
    const metaDesc = description[0] ? decode(description[0]) : undefined;
    for (const [attr, name] of [
      ["property", "og:description"],
      ["name", "twitter:description"],
    ]) {
      const value = metaContent(html, attr, name)[0];
      if (metaDesc && value && decode(value) !== metaDesc) {
        err(route, `${name} differs from meta description`);
      }
    }
    const ogTitle = metaContent(html, "property", "og:title")[0];
    if (title && ogTitle && decode(ogTitle) !== decode(title)) {
      err(route, "og:title differs from <title>");
    }
    for (const name of ["og:image", "twitter:image"]) {
      const value = metaContent(html, name === "og:image" ? "property" : "name", name)[0];
      if (value && !value.startsWith("https://")) err(route, `${name} is not an absolute https URL`);
    }

    const alternates = [
      ...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g),
    ].map((m) => ({ hreflang: m[1], href: m[2] }));

    await validateSuppliedSchema(route, html);
    validateServiceGraph(route, html);
    validateResourceGraph(route, html);
    validateInfoGraph(route, html);
    await validateCasesGraph(route, html);
    validateEnglishGraph(route, html);
    collectJsonLd(route, html);
    validateFaqHeadings(route, html);
    pages.set(route, { alternates, html });

    if (alternates.length === 0) {
      if (RO_ONLY.has(route)) warn(route, "no hreflang (Romanian-only page)");
      else err(route, "no hreflang alternates");
    }
  }

  const blogApplication = resourceApplications.get(RESOURCE_INDEX);
  const calculatorApplication = resourceApplications.get(RESOURCE_APP);
  if (!isDeepStrictEqual(blogApplication, calculatorApplication)) {
    err(RESOURCE_INDEX, "WebApplication definition differs from /calculator-despagubiri");
  }
  const requiredApplicationProperties = {
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "JavaScript",
    inLanguage: "ro-RO",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "RON",
      url: `${SITE_ORIGIN}${RESOURCE_APP}`,
    },
  };
  for (const [route, application] of resourceApplications) {
    for (const [property, value] of Object.entries(requiredApplicationProperties)) {
      if (!isDeepStrictEqual(application?.[property], value)) {
        err(route, `WebApplication ${property} is missing or incorrect`);
      }
    }
  }

  // hreflang reciprocity + x-default must point at the Romanian variant.
  for (const [route, { alternates }] of pages) {
    const xDefault = alternates.find((a) => a.hreflang === "x-default");
    if (alternates.length > 0 && !xDefault) err(route, "missing hreflang x-default");
    if (xDefault) {
      const target = xDefault.href.replace(SITE_ORIGIN, "") || "/";
      if (target.startsWith("/en")) err(route, `x-default points at an English URL (${target})`);
    }

    for (const { hreflang, href } of alternates) {
      if (hreflang === "x-default") continue;
      const target = href.replace(SITE_ORIGIN, "") || "/";
      if (!href.startsWith(SITE_ORIGIN)) {
        err(route, `hreflang ${hreflang} href is not absolute: ${href}`);
        continue;
      }
      if (!pages.has(target)) {
        err(route, `hreflang ${hreflang} points at a non-prerendered route: ${target}`);
        continue;
      }
      const back = pages
        .get(target)
        .alternates.some((a) => (a.href.replace(SITE_ORIGIN, "") || "/") === route);
      if (!back) err(route, `hreflang is not reciprocal with ${target}`);
    }
  }

  // Internal links must use the canonical no-trailing-slash form.
  for (const [route, page] of pages) {
    const slashed = new Set();
    for (const match of page.html.matchAll(/<a[^>]+href="(\/[^"#?]+\/)(?:[#?][^"]*)?"/g)) {
      slashed.add(match[1]);
    }
    for (const href of slashed) err(route, `internal link with trailing slash: ${href}`);
  }

  // Contextual internal links: every route needs >= 2 in-content inbound links
  // from other pages (header/footer nav, /harta-site and 404 are excluded).
  const CONTEXTUAL_MIN = 2;
  const inbound = new Map(ROUTES.map((r) => [r, new Set()]));
  for (const [route, page] of pages) {
    if (route === "/harta-site" || route === "/en/sitemap") continue;
    const body = (page.html.split(/<body[^>]*>/i)[1] ?? "")
      .replace(/<header[\s\S]*?<\/header>/gi, "")
      .replace(/<footer[\s\S]*?<\/footer>/gi, "");
    const main = body;
    if (!main) continue;
    for (const match of main.matchAll(/<a[^>]+href="(\/[^"#?]*)"/g)) {
      const target = match[1].replace(/\/$/, "") || "/";
      if (target === route) continue;
      if (inbound.has(target)) inbound.get(target).add(route);
    }
  }
  const CONTEXTUAL_EXEMPT = new Set(["/harta-site", "/en/sitemap"]);
  for (const [route, sources] of inbound) {
    if (CONTEXTUAL_EXEMPT.has(route)) continue;
    if (sources.size < CONTEXTUAL_MIN) {
      warn(
        route,
        `only ${sources.size} contextual internal link(s) (expected >= ${CONTEXTUAL_MIN})`,
      );
    }
  }

  // Prerendered 404 must exist and be noindex.
  try {
    const html = await readFile(path.join(distDir, "404.html"), "utf8");
    const robots = metaContent(html, "name", "robots")[0] ?? "";
    if (!robots.includes("noindex")) err("/404", "404.html is not marked noindex");
    if (!/<title>[\s\S]*?\S[\s\S]*?<\/title>/i.test(html)) err("/404", "404.html has no title");
  } catch {
    err("/404", "dist/404.html is missing");
  }

  // Style rule: no em dash / en dash anywhere in source content. Use "-".
  await checkNoFancyDashes();



  for (const message of warnings) console.warn(`[seo] warning ${message}`);
  for (const message of errors) console.error(`[seo] ERROR ${message}`);

  console.log(
    `[seo] validated ${pages.size} routes + 404 - ${errors.length} error(s), ${warnings.length} warning(s)`,
  );
  if (errors.length > 0) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
