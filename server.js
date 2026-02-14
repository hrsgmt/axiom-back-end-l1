import http from "http";
import fs from "fs";
import path from "path";

const port = 3000;

const server = http.createServer((req, res) => {
  let filePath = "." + req.url;

  if (filePath === "./") filePath = "./index.html";

  const ext = path.extname(filePath);

  const map = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
  };

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
    } else {
      res.writeHead(200, { "Content-Type": map[ext] || "text/plain" });
      res.end(content);
    }
  });
});

server.listen(port, () => {
  console.log("Frontend running on http://localhost:" + port);
});
