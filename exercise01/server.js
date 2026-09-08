
//Server Test by Christopher Siegel

const http = require("http");

const server = http.createServer((req, res) => {
  console.log("HTTP REQUEST");
  console.log(`${req.method} ${req.url} HTTP/${req.httpVersion}`);
  console.log("headers:", req.headers);


  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");

  console.log("** HTTP RESPONSE****************");
  console.log("Status:", res.statusCode);
  console.log("Content-Type:", res.getHeader("Content-Type"));
  console.log("********************************");

  res.end(`You asked for: ${req.url}`);
});


server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

// COPY: npm run e01

