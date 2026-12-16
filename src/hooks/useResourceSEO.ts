import { useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { resourcesGraph } from "@/lib/schema-resurse";

type ResourceSEOOptions = Omit<Parameters<typeof useSEO>[0], "schemas"> & { canonical: string };

/**
 * SEO head for /blog, /calculator-despagubiri and the Romanian articles: the
 * JSON-LD is always the single graph from schema-resurse for the canonical
 * path. Paths the module does not know get no JSON-LD at all.
 */
export function useResourceSEO(options: ResourceSEOOptions) {
  const { canonical } = options;
  const schemas = useMemo(() => {
    const graph = resourcesGraph(canonical);
    return graph ? [graph] : [];
  }, [canonical]);
  useSEO({ ...options, schemas });
}
