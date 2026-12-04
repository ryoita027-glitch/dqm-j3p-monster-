import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || "0.0.0.0";
const MIME = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".webp":"image/webp", ".svg":"image/svg+xml", ".ico":"image/x-icon" };

function resolveRequest(url) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(url, "http://localhost").pathname); } catch { return null; }
  if (pathname === "/") pathname = "/index.html";
  const target = path.resolve(ROOT, "." + pathname);
  return target.startsWith(ROOT + path.sep) || target === path.join(ROOT, "index.html") ? target : null;
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Allow":"GET, HEAD", "Content-Type":"text/plain; charset=utf-8" });
    return res.end("Method Not Allowed");
  }
  const target = resolveRequest(req.url || "/");
  if (!target) { res.writeHead(400); return res.end("Bad Request"); }
  fs.stat(target, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404, { "Content-Type":"text/plain; charset=utf-8" }); return res.end("Not Found"); }
    res.writeHead(200, { "Content-Type":MIME[path.extname(target).toLowerCase()] || "application/octet-stream", "Content-Length":stat.size, "X-Content-Type-Options":"nosniff", "Cache-Control":"no-cache" });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(target).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log("\nDQM J3P MONSTER ARCHIVE");
  console.log("PC: http://localhost:" + PORT);
  for (const entries of Object.values(os.networkInterfaces())) {
    for (const net of entries || []) if (net.family === "IPv4" && !net.internal) console.log("同じWi-Fiのスマホ: http://" + net.address + ":" + PORT);
  }
  console.log("\n終了するには Ctrl+C を押してください。\n");
});
