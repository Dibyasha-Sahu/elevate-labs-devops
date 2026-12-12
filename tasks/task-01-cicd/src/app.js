
const http = require("node:http");

const PORT = process.env.PORT || 3001;

function createServer() {
  return http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.method === "GET" && req.url === "/") {
      res.writeHead(200);
      res.end(
        JSON.stringify({
          success: true,
          message: "Welcome to Elevate Labs DevOps CI/CD Demo!",
          application: "Node.js Demo App",
          version: "1.0.0",
        })
      );
    } 
    
    else if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200);
      res.end(
        JSON.stringify({
          status: "healthy",
          uptime: process.uptime(),
        })
      );
    } 
    
    else if (req.method === "GET" && req.url === "/api/message") {
      res.writeHead(200);
      res.end(
        JSON.stringify({
          message: "Hello! Your CI/CD pipeline is working.",
        })
      );
    } 
    
    else {
      res.writeHead(404);
      res.end(
        JSON.stringify({
          success: false,
          message: "Route not found",
        })
      );
    }
  });
}

if (require.main === module) {
  const server = createServer();

  server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
