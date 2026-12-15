// 301 any page URL ending in "/" (except the homepage) to the no-slash form,
// e.g. /servicii/ -> /servicii. Query strings are preserved.
export default (request: Request) => {
  const url = new URL(request.url);
  const { pathname } = url;
  if (pathname.length <= 1 || !pathname.endsWith("/")) return;
  if (request.method !== "GET" && request.method !== "HEAD") return;
  url.pathname = pathname.replace(/\/+$/, "") || "/";
  return Response.redirect(url.toString(), 301);
};
