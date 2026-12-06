const http = require('http');
require('../server_all.js');

setTimeout(async () => {
  const ports = [3000, 5000, 6000, 6001, 9000];
  for (const port of ports) {
    await new Promise((resolve) => {
      http.get('http://127.0.0.1:' + port, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          console.log(`Port ${port}: Status ${res.statusCode} (${data.length} bytes)`);
          resolve();
        });
      }).on('error', (err) => {
        console.error(`Port ${port} Error:`, err.message);
        resolve();
      });
    });
  }
  process.exit(0);
}, 1000);
