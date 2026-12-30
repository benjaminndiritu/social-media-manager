const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const routes = {
    "/": "index.html",
    "/index.html": "index.html",
    "/style.css": "style.css",
    "/script.js": "script.js"
  };

  if (req.url === "/api/health") {
    res.writeHead(200, {
      "Content-Type": "application/json"
    });
    res.end(JSON.stringify({
      status: "success",
      message: "Social Media Manager is running!"
    }));
    return;
  }

  const file = routes[req.url];

  if (!file) {
    res.writeHead(404);
    res.end("Page not found");
    return;
  }

  const filePath = path.join(__dirname, file);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("File not found");
      return;
    }

    const types = {
      ".html": "text/html",
      ".css": "text/css",
      ".js": "application/javascript"
    };

    res.writeHead(200, {
      "Content-Type": types[path.extname(file)] || "text/plain"
    });

    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log("Social Media Manager running on port " + PORT);
});
