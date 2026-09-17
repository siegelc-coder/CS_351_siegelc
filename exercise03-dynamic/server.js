const http = require("http");

const server = http.createServer((req,res) => {

    if(req.method === "GET" && req.url === "/") {
        const filepath = path.join(__dirname, "public", "index.html");
        console.log("FILE", filepath);
        // TODO: Read the file and send its content as the response

        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("HOME");
        return;
    }
    else if(req.method === "POST" && req.url === "/story") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("STORY");
        return;
    }

    res.writeHead(404, {
        "Content-Type": "text/plain"
    });
    
    res.end("Not Found");
});

// COPY: npm run e03d