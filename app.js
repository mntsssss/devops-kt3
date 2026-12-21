const http = require('node:http');

function handleRequest(req, res) {
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('KT3 App');
  }
  if (req.method === 'GET' && req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }
  res.writeHead(404);
  res.end('Not found');
}

if (require.main === module) {
  http.createServer(handleRequest).listen(process.env.PORT || 3000);
}

module.exports = handleRequest;
