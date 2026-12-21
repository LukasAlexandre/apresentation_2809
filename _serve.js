const http = require("http");
const fs = require("fs");
const path = require("path");
const root = __dirname;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
http.createServer((req, res) => {
  let p = req.url.split("?")[0];
  const qs = req.url.includes("?") ? "?" + req.url.split("?")[1] : "";
  // /roteiro (sem barra) -> /roteiro/ para que os caminhos relativos da página funcionem.
  if (p === "/roteiro") { res.writeHead(301, { Location: "/roteiro/" + qs }); res.end(); return; }
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, decodeURIComponent(p));
  if (!file.startsWith(root)) { res.writeHead(403); res.end("forbidden"); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("not found"); return; }
    res.writeHead(200, {
      "Content-Type": types[path.extname(file)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(data);
  });
}).listen(8642, "127.0.0.1", () => console.log("serving " + root + " on 8642"));
