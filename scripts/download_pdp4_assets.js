const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const destDir = path.resolve(__dirname, '../public/curvd_assets/pdp4');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const assets = [
  { name: 'hero_1.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_10.webp?v=1782901271' },
  { name: 'hero_2.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_02.webp?v=1782901271' },
  { name: 'hero_3.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_01.webp?v=1782901271' },
  { name: 'hero_4.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_12.webp?v=1782901272' },
  { name: 'hero_5.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_14.webp?v=1782901272' },
  { name: 'hero_6.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_13.webp?v=1782901271' },
  { name: 'hero_7.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_11.webp?v=1782901271' },
  { name: 'B2pm6Yc.jpg', url: 'https://i.imgur.com/B2pm6Yc.jpeg' },
  { name: 'shape_3.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47198_lf_05.webp?v=1782901271' },
  { name: 'qqRKsBv.jpg', url: 'https://i.imgur.com/qqRKsBv.jpeg' },
  { name: 'LXCS5ww.jpg', url: 'https://i.imgur.com/LXCS5ww.jpeg' },
  { name: 'DSe6aT5.jpg', url: 'https://i.imgur.com/DSe6aT5.jpeg' },
  { name: 'IWi2adX.jpg', url: 'https://i.imgur.com/IWi2adX.jpeg' },
  { name: 'SUtsMo4.jpg', url: 'https://i.imgur.com/SUtsMo4.jpeg' }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const client = url.startsWith('https') ? https : http;

    const request = (currentUrl) => {
      client.get(currentUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        }
      }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          return request(res.headers.location);
        }
        if (res.statusCode !== 200) {
          return reject(new Error(`Failed to download ${currentUrl}: Status ${res.statusCode}`));
        }
        res.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    };

    request(url);
  });
}

async function run() {
  for (const item of assets) {
    const filePath = path.join(destDir, item.name);
    console.log(`Downloading ${item.name} from ${item.url}...`);
    try {
      await download(item.url, filePath);
      const stat = fs.statSync(filePath);
      console.log(`✓ Saved ${item.name} (${stat.size} bytes)`);
    } catch (e) {
      console.error(`✗ Error downloading ${item.name}: ${e.message}`);
    }
  }
}

run();
