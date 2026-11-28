import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handleCheckout } from "./api/checkout.js";
import { handleMe } from "./api/me.js";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const PORT = Number(process.env.PORT || 47231);
const HOST = process.env.HOST || "0.0.0.0";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json; charset=utf-8",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

function forbidden(rel) {
  const first = rel.split(sep)[0];
  return first === ".git" || first === "node_modules" || first === ".env" || rel.includes("..");
}

async function serveStatic(urlPath, res) {
  let path = decodeURIComponent(urlPath.split("?")[0] || "/");
  if (path === "/") path = "/index.html";
  const rel = normalize(path.replace(/^\/+/, ""));
  if (forbidden(rel) || rel.startsWith(".." + sep) || rel === "..") {
    res.writeHead(403).end();
    return;
  }
  const full = join(ROOT, rel);
  if (!full.startsWith(ROOT)) {
    res.writeHead(403).end();
    return;
  }
  try {
    const info = await stat(full);
    if (info.isDirectory()) {
      await serveStatic(path.replace(/\/?$/, "/") + "index.html", res);
      return;
    }
    const data = await readFile(full);
    res.writeHead(200, { "content-type": TYPES[extname(full)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("No encontrado");
  }
}

function toWebRequest(req, body) {
  const host = req.headers.host || "127.0.0.1:" + PORT;
  const url = "http://" + host + req.url;
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (value == null) continue;
    if (Array.isArray(value)) value.forEach((v) => headers.append(key, v));
    else headers.set(key, String(value));
  }
  const method = req.method || "GET";
  const init = { method, headers };
  if (body && body.length && method !== "GET" && method !== "HEAD") init.body = body;
  return new Request(url, init);
}

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent((req.url || "/").split("?")[0]);
    async function writeWeb(response) {
      const out = Buffer.from(await response.arrayBuffer());
      const headers = {};
      response.headers.forEach((value, key) => {
        headers[key] = value;
      });
      res.writeHead(response.status, headers);
      res.end(out);
    }

    if (path === "/api/me" || path === "/api/me/") {
      await writeWeb(await handleMe(toWebRequest(req)));
      return;
    }
    if (path === "/api/checkout" || path === "/api/checkout/") {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 32_768) {
          res.writeHead(413, { "content-type": "application/json; charset=utf-8" });
          res.end(JSON.stringify({ error: "El pedido es demasiado grande." }));
          return;
        }
        chunks.push(chunk);
      }
      const body = Buffer.concat(chunks);
      await writeWeb(await handleCheckout(toWebRequest(req, body)));
      return;
    }
    await serveStatic(path, res);
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end("Error del servidor");
  }
}).listen(PORT, HOST, () => {
  console.log("Ojos de Gato en http://127.0.0.1:" + PORT + "/");
});
