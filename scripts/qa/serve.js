// Static file server with gzip, like GitHub Pages. Serves scripts/qa/.site so the export is at /portfolio/.
// Usage: node serve.js [rootDir] [port]
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const root = path.resolve(process.argv[2] || path.join(__dirname, '.site'));
const port = Number(process.argv[3] || 8766);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain', '.json': 'application/json', '.pdf': 'application/pdf',
};

http
  .createServer((req, res) => {
    let file = path.join(root, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); return res.end(); }
      const type = types[path.extname(file)] || 'application/octet-stream';
      const gzip = /text|javascript|svg|json/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '');
      res.writeHead(200, { 'content-type': type, 'cache-control': 'max-age=600', ...(gzip && { 'content-encoding': 'gzip' }) });
      res.end(gzip ? zlib.gzipSync(data) : data);
    });
  })
  .listen(port, '127.0.0.1', () => console.log(`Serving ${root} at http://127.0.0.1:${port}/portfolio/`));
