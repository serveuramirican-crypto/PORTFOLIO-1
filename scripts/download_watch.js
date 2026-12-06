const fs = require('fs');
const https = require('https');
const path = require('path');

const url = 'https://cdn.shopify.com/s/files/1/0841/6228/1690/files/Screenshot2025-10-12151007.png?v=1788026256';
const dest = path.resolve(__dirname, '../public/curvd_assets/pdp3/nyaah_watch.png');

const file = fs.createWriteStream(dest);
https.get(url, (res) => {
  res.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Saved watch image to', dest);
  });
}).on('error', (err) => {
  console.error('Error downloading watch image:', err.message);
});
