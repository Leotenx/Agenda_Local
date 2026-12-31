const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC = new Set(['index.html',
  ...Array.from({length: 12}, (_, i) => `img-${String(i + 1).padStart(2, '0')}.webp`)]);
const TYPES = {'.html': 'text/html; charset=utf-8', '.webp': 'image/webp'};

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }
  if (urlPath === '/health') {
    res.writeHead(200, {'Content-Type': 'application/json'});
    return res.end(JSON.stringify({ok: true, app: 'Agenda Local'}));
  }
  const file = urlPath === '/' ? 'index.html' : urlPath.slice(1);
  if (!PUBLIC.has(file)) { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(path.join(__dirname, file), (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream',
      'Cache-Control': file === 'index.html' ? 'no-cache' : 'public, max-age=86400'});
    res.end(data);
  });
}).listen(PORT, () => console.log('Agenda Local on port ' + PORT));
