/**
 * A small static server for the built site (build/client), standing in for the host's static
 * hosting so Playwright sees what a visitor will: each page's own file, a 301 from the trailing
 * slash form to the bare path (site-stack 13), and 404.html with a real 404 status for anything
 * else, with the security headers the build wrote for CloudFront (W-0300). vite preview can't stand in, since
 * it answers every path with the Home page (site-stack 13). Run with
 * `node scripts/serve-static.ts [port]`. Local and test use only; never a live server.
 * Postcondition: never serves a file outside build/client.
 */
import { createReadStream, readFileSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const ROOT = resolve("build/client");
const PORT = Number(process.argv[2] ?? 4173);
if (!Number.isInteger(PORT) || PORT <= 0) throw new Error(`Not a port: ${process.argv[2] ?? ""}`);
/** The headers CloudFront adds (scripts/security-headers.ts), as the build wrote them. */
const SECURITY_HEADERS = JSON.parse(
  readFileSync(resolve("build/security-headers.json"), "utf8"),
) as Record<string, string>;

const TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".data": "text/x-script",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".csv": "text/csv; charset=utf-8",
};

/** The file a URL path names, inside ROOT, or undefined when there's none. */
async function fileFor(urlPath: string): Promise<string | undefined> {
  let decoded: string;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return undefined;
  }
  const candidate = normalize(join(ROOT, decoded));
  if (candidate !== ROOT && !candidate.startsWith(ROOT + sep)) return undefined;
  for (const path of [candidate, join(candidate, "index.html")]) {
    try {
      if ((await stat(path)).isFile()) return path;
    } catch {
      // Not there; try the next.
    }
  }
  return undefined;
}

const server = createServer((request, response) => {
  void (async () => {
    if (request.method !== "GET" && request.method !== "HEAD") {
      response.writeHead(405, { ...SECURITY_HEADERS, Allow: "GET, HEAD" }).end();
      return;
    }
    const url = new URL(request.url ?? "/", "http://localhost");
    const urlPath = url.pathname;
    // No trailing slash anywhere but Home, as the host config does (site-stack 13). The path
    // starts with one slash, so the Location stays on this site.
    if (urlPath.length > 1 && urlPath.endsWith("/")) {
      const bare = `/${urlPath.replace(/^\/+|\/+$/g, "")}`;
      response.writeHead(301, { ...SECURITY_HEADERS, Location: bare + url.search }).end();
      return;
    }
    const found = await fileFor(urlPath);
    const path = found ?? join(ROOT, "404.html");
    response.writeHead(found ? 200 : 404, {
      ...SECURITY_HEADERS,
      "Content-Type": TYPES[extname(path)] ?? "application/octet-stream",
    });
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    createReadStream(path)
      .on("error", () => response.destroy())
      .pipe(response);
  })();
});

server.listen(PORT, () => {
  console.log(`Serving build/client at http://localhost:${String(PORT)}`);
});
