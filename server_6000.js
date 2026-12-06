const http = require('http');
const fs = require('fs');
const path = require('path');

const PRIMARY_PORT = 6000;
const SECONDARY_PORT = 6001;
const OUT_DIR = path.resolve(__dirname, 'out');

const mimeTypes = {
  '.html': 'text/html',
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
  '.woff': 'font/woff'
};

function requestHandler(req, res) {
  let cleanUrl = req.url.split('?')[0];

  // Route root "/" directly to pdp-3
  if (cleanUrl === '/' || cleanUrl === '') {
    cleanUrl = '/pdp-3.html';
  }

  let filePath = path.join(OUT_DIR, cleanUrl);

  // If path is a directory, look for index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath = filePath + '.html';
  }

  // Fallback to out/index.html if not found
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    filePath = path.join(OUT_DIR, 'index.html');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Access-Control-Allow-Origin': '*'
    });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
}

// Start on port 6000
const server6000 = http.createServer(requestHandler);
server6000.listen(PRIMARY_PORT, '0.0.0.0', () => {
  console.log(`PDP 3 primary server running at http://localhost:${PRIMARY_PORT}`);
});

// Also start on port 6001 (Chrome-safe fallback if browser blocks 6000 as ERR_UNSAFE_PORT)
const server6001 = http.createServer(requestHandler);
server6001.listen(SECONDARY_PORT, '0.0.0.0', () => {
  console.log(`PDP 3 secondary server running at http://localhost:${SECONDARY_PORT}`);
});
