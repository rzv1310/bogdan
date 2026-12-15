import { useMemo } from "react";
import { useSEO } from "@/hooks/useSEO";
import { serviceGraph } from "@/lib/schema-servicii";

type ServiceSEOOptions = Omit<Parameters<typeof useSEO>[0], "schemas"> & { canonical: string };

/**
 * SEO head for /servicii and the Romanian service pages: the JSON-LD is always
 * the single graph built by schema-servicii for the canonical path, fed with the
 * page's current title and description. Unknown paths get no JSON-LD at all.
 */
export function useServiceSEO(options: ServiceSEOOptions) {
  const { canonical, title, description } = options;
  const schemas = useMemo(() => {
    const graph = serviceGraph(canonical, { title, description });
    return graph ? [graph] : [];
  }, [canonical, title, description]);
  useSEO({ ...options, schemas });
}
