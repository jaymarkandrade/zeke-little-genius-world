// Tiny, dependency-free static server for the test suite (serves ./out).
import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { join, extname, normalize } from "node:path";
const port = Number(process.argv[2] ?? 3100);
const ROOT = normalize("out");
// Optional sub-folder, like GitHub Pages: BASE_PATH=/zeke-little-genius-world node scripts/serve-out.mjs
const BASE = (process.env.BASE_PATH ?? "").replace(/\/$/, "");
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json" };
http
  .createServer((req, res) => {
    try {
      let url = decodeURIComponent((req.url ?? "/").split("?")[0]);
      if (BASE) {
        if (url === BASE) return res.writeHead(301, { Location: BASE + "/" }).end();
        if (!url.startsWith(BASE + "/")) return res.writeHead(404).end("outside " + BASE);
        url = url.slice(BASE.length);
      }
      let p = normalize(join(ROOT, url));
      if (!p.startsWith(ROOT)) return res.writeHead(403).end();
      if (existsSync(p) && statSync(p).isDirectory()) p = join(p, "index.html");
      if (!existsSync(p)) {
        res.writeHead(404, { "Content-Type": "text/html" });
        return createReadStream(join(ROOT, "404.html")).on("error", () => res.end()).pipe(res);
      }
      res.writeHead(200, { "Content-Type": MIME[extname(p)] ?? "application/octet-stream", "Cache-Control": "no-cache" });
      createReadStream(p).on("error", () => res.end()).pipe(res);
    } catch {
      res.writeHead(500).end();
    }
  })
  .on("clientError", (_e, sock) => sock.destroy())
  .listen(port, () => console.log(`serving out/ on http://localhost:${port}${BASE}/`));
