
//Server Test by Christopher Siegel

const http = require("http");

const server = http.createServer((req, res) => {
  console.log("HTTP REQUEST");
  console.log(`${req.method} ${req.url} HTTP/${req.httpVersion}`);
  console.log("headers:", req.headers);
});


server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

