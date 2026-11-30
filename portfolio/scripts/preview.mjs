import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

const root = fileURLToPath(new URL("../out/", import.meta.url));
const port = Number(process.argv[2] ?? 4173);
// Serve under the published prefix (for example /pedrohpsantos) the way GitHub Pages does for a project site.
const base = (process.env.PORTFOLIO_BASE_PATH ?? "").replace(/\/+$/, "");
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".json": "application/json", ".svg": "image/svg+xml", ".pdf": "application/pdf",
  ".woff2": "font/woff2", ".ico": "image/x-icon", ".png": "image/png",
  ".avif": "image/avif", ".webp": "image/webp", ".jpg": "image/jpeg",
};
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Porta inválida.");
await stat(path.join(root, "index.html")).catch(cause => { throw new Error("Execute npm run build para gerar out/.", { cause }); });

async function locate(file) {
  try {
    return await stat(file);
  } catch (error) {
    if (error.code === "ENOENT" || error.code === "ENOTDIR") return null;
    throw error;
  }
}

const server = createServer(async (request, response) => {
  try {
    if (!["GET", "HEAD"].includes(request.method)) {
      response.writeHead(405, { Allow: "GET, HEAD" }).end();
      return;
    }
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    } catch {
      response.writeHead(400).end();
      return;
    }
    if (pathname.includes("\\") || pathname.includes(":") || /[\u0000-\u001f]/.test(pathname)) {
      response.writeHead(400).end();
      return;
    }
    if (base) {
      if (pathname === base) { response.writeHead(301, { Location: base + "/" }).end(); return; }
      pathname = pathname.startsWith(base + "/") ? pathname.slice(base.length) : "/__outside-base__";
    }
    let file = path.resolve(root, "." + pathname);
    const relative = path.relative(root, file);
    if (relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) {
      response.writeHead(404).end();
      return;
    }
    let info = await locate(file);
    if (info?.isDirectory()) {
      file = path.join(file, "index.html");
      info = await locate(file);
    }
    const status = info?.isFile() ? 200 : 404;
    if (status === 404) file = path.join(root, "404.html");
    const ext = path.extname(file);
    const gzip = [".html", ".js", ".css", ".txt", ".svg", ".json"].includes(ext) && /\bgzip\b/.test(request.headers["accept-encoding"] ?? "");
    response.writeHead(status, {
      "Content-Type": types[ext] ?? "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": pathname.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "no-cache",
      Vary: "Accept-Encoding",
      ...(gzip ? { "Content-Encoding": "gzip" } : {}),
    });
    if (request.method === "HEAD") { response.end(); return; }
    const source = createReadStream(file);
    if (gzip) await pipeline(source, createGzip(), response);
    else await pipeline(source, response);
  } catch (error) {
    if (error.code === "ERR_STREAM_PREMATURE_CLOSE" || error.code === "ECONNRESET") return;
    console.error("Falha ao servir a prévia:", error.code ?? error.name);
    if (!response.headersSent) response.writeHead(500);
    response.end();
  }
});
server.listen(port, "127.0.0.1", () => console.log(`Portfólio disponível em http://127.0.0.1:${port}/`));
