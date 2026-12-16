import { useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { englishGraph, type EnglishLists } from "@/lib/schema-en";

type EnglishSEOOptions = Omit<Parameters<typeof useSEO>[0], "schemas">;

/**
 * SEO head for every /en page: the JSON-LD is always the single graph from
 * schema-en for that path, fed with the page's own title and description.
 * `lists` must be a stable (module-level or memoized) object holding the links
 * the page shows, in visible order. Unknown paths get no JSON-LD at all.
 */
export function useEnglishSEO(path: string, options: EnglishSEOOptions, lists?: EnglishLists) {
  const { title, description } = options;
  const schemas = useMemo(() => {
    const graph = englishGraph(path, { title, description }, lists);
    return graph ? [graph] : [];
  }, [path, title, description, lists]);
  useSEO({ ...options, schemas });
}
