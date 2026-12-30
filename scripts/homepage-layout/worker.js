import layout from "./layout.css";

export default {
  async fetch(request, env) {
    const headers = new Headers(request.headers);
    for (const key of ["if-none-match", "if-modified-since", "range"]) headers.delete(key);
    const original = await env.SITE.fetch(new Request(request.url.replaceAll("@", "%40"), {method:request.method, headers}));
    if (original.status !== 200 || !original.headers.get("content-type")?.includes("text/css")) return original;
    const out = new Headers(original.headers);
    for (const key of ["etag","last-modified","content-length","content-encoding","accept-ranges"]) out.delete(key);
    out.set("cache-control", "public, max-age=300");
    return new Response(await original.text() + "\n" + layout, {headers:out});
  }
};
