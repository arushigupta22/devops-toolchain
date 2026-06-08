const http = require('http');
const server = http.createServer((req, res) => {
if (req.url === '/') {
res.write("Hello, Docker + Node.js");
} else if (req.url === '/about') {
res.write("This is a Node.js application running inside Docker");
}
res.end();
});
server.listen(3000, () => {
console.log("Server running on port 3000");
});