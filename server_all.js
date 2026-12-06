const http = require('http');
const fs = require('fs');
const path = require('path');

const OUT_DIR = path.resolve(__dirname, 'out');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon'
};

function createHandler(defaultPage) {
  return function (req, res) {
    let cleanUrl = req.url.split('?')[0];

    // Default landing page for root "/"
    if (cleanUrl === '/' || cleanUrl === '') {
      cleanUrl = defaultPage;
    }

    let filePath = path.join(OUT_DIR, cleanUrl);

    // If path is a directory, look for index.html
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
      filePath = filePath + '.html';
    }

    // Fallback if not found
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      filePath = path.join(OUT_DIR, defaultPage);
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': mimeTypes[ext] || 'application/octet-stream',
        'Access-Control-Allow-Origin': '*'
      });
      fs.createReadStream(filePath).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not Found');
    }
  };
}

const servers = [
  { port: 3000, page: '/index.html', label: 'PDP 1 (Curvd Capri Pants)' },
  { port: 5000, page: '/pdp-2.html', label: 'PDP 2 (Desmond & Dempsey Pyjama)' },
  { port: 6000, page: '/pdp-3.html', label: 'PDP 3 (Polo Club Dark Chocolate)' },
  { port: 6001, page: '/pdp-3.html', label: 'PDP 3 Alternate (Port 6001)' },
  { port: 9000, page: '/pdp-4.html', label: 'PDP 4 (Polo Club Stone Taupe)' },
  { port: 6006, page: '/pdp-6.html', label: 'PDP 6 (Polo Club Duplicate 6)' },
  { port: 6007, page: '/pdp-7.html', label: 'PDP 7 (Polo Club Duplicate 7)' },
  { port: 6008, page: '/pdp-8.html', label: 'PDP 8 (Polo Club Duplicate 8)' },
  { port: 6009, page: '/pdp-9.html', label: 'PDP 9 (Polo Club Duplicate 9)' },
  { port: 6010, page: '/pdp-10.html', label: 'PDP 10 (Polo Club Duplicate 10)' }
];

servers.forEach(({ port, page, label }) => {
  const s = http.createServer(createHandler(page));
  s.on('error', (err) => {
    console.warn(`[Warning] Port ${port} (${label}):`, err.message);
  });
  s.listen(port, '127.0.0.1', () => {
    console.log(`[Running] ${label} -> http://localhost:${port}`);
  });
});
