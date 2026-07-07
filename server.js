const http = require("http");
const fs = require("fs");
const path = require("path");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
    let filePath =
        req.url === "/"
            ? "./public/index.html"
            : "./public" + req.url;

    const ext = path.extname(filePath);

    const contentType =
        ext === ".css"
            ? "text/css"
            : ext === ".js"
            ? "text/javascript"
            : "text/html";

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end("File not found");
            return;
        }

        res.writeHead(200, {
            "Content-Type": contentType,

            
        });
        res.end(content);
    });
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
    console.log("Client Connected");

    ws.on("message", (message) => {
        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        });
    });

    ws.on("close", () => {
        console.log("Client Disconnected");
    });
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});