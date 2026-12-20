/** Kept apart from articles.ts so the layout can test the route without loading the article text. */
export const PLANGERE_PENALA_PATH = "/blog/plangere-penala";
export const PLANGERE_PREALABILA_PATH = "/blog/plangere-prealabila";
export const PLANGERI_PATHS = [PLANGERE_PENALA_PATH, PLANGERE_PREALABILA_PATH];
export const isPlangeriPath = (path: string) => PLANGERI_PATHS.includes(path);
