const http = require("http");
const fs = require("fs");
const path = require("path");
// const params = new URLSearchParams(body);
// const firstname = params.get("firstname");
// const birth = params.get("birth");
 
const server = http.createServer((req, res) => {
 
    if(req.method === "GET"){
        let urlpath = req.url;
                if(urlpath === "/"){
                    urlpath = "index.html";
                }
        const filepath = path.join(__dirname, "public", urlpath);
        console.log("FILE: ", filepath);
 
        fs.readFile(filepath, (err, data) => {
            if(err){
                console.log(err.message);
                res.writeHead(500, {"Content-Type":"text/plain"});
                res.end("500 Server Error");
                return;
            } 

            let contentType = "text/plain";
            if(urlpath.endsWith(".html")){
                contentType = "text/html";
            } else if(urlpath.endsWith(".css")){
                contentType = "text/css";
            }

            res.writeHead(200, {"Content-Type": contentType}); //please work
            res.end(data);
        });
 
 
        //res.writeHead(200, {"Content-Type":"text/plain"});
        //res.end("HOME");
        return;
    }
    else if(req.method === "GET" && req.url === "/css/style.css"){
 
        const filepath = path.join(__dirname, "public",req.url);
        console.log("FILE: ", filepath);
 
        fs.readFile(filepath, (err, data) => {
            if(err){
                console.log(err.message);
                res.writeHead(500, {"Content-Type":"Text/plaing"});
                res.end("500 Server Error");
                return;
            }
            res.writeHead(200, {"Content-Type":"text/css"});
            res.end(data);
        });
 
 
        //res.writeHead(200, {"Content-Type":"text/plain"});
        //res.end("HOME");
        return;
    }
    else if(req.method === "POST" && req.url === "/story"){
 
        let body = "";
        req.on("data", chunk =>{
            body += chunk;
        });



    req.on("end", () => {
        const params = new URLSearchParams(body);
        const firstname = params.get("firstname");
        const birth = params.get("birth");
        const height = params.get("height");
        const dob = params.get("dob");
        console.log("DOB:",dob);
        let yearstring = "an unknown year";
        if(dob ===""){
            yearstring = "an unknown year";
        } else{
            const dateDOB = new Date("dob");
            const year = dateDOB.getFullYear(); 
            yearstring = `the year of ${year}`;
        }
        

        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(`
                <!DOCTYPE html>
                <html lang="en">
                <head>
                <meta charset="UTF-8">
                <meta name="viewport"
                content="width=device-width, initial-scale=1.0">
                <title>The Story Thus Far...</title>
                </head>
                <body>
                <main>
                <h1>The Tale of ${firstname}</h1>
                <p>${firstname} was born at a very young age, born in the year of ${yearstring} to be exact
                in a ${birth}.</p>
                <p> Before long, ${firstname} stood ${height} feet tall</p>
                </main>
                </body>
                </html>
            `);
        })
        return;

        //res.writeHead(200, {"Content-Type":"text/plain"});
        //res.end("STORY");
        //return;
        }
         res.writeHead(404, {"Content-Type": "text/plain"}); 
    res.end(`Not Found`);
    });
    
 
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});

// COPY: npm run e03d