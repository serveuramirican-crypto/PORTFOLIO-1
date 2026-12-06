const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const destDir = path.resolve(__dirname, '../public/curvd_assets/pdp3');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

const assets = [
  { name: 'hero_1.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_01.webp?v=1782901415' },
  { name: 'hero_2.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_03.webp?v=1782901415' },
  { name: 'hero_3.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_05.webp?v=1782901415' },
  { name: 'hero_4.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_02.webp?v=1782901414' },
  { name: 'hero_5.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_10.webp?v=1782901414' },
  { name: 'hero_6.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_12.webp?v=1782901414' },
  { name: 'top3_1.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_04.webp?v=1782901414' },
  { name: 'XU52V4q.jpg', url: 'https://i.imgur.com/XU52V4q.jpeg' },
  { name: 'shape_3.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_06.webp?v=1782901414' },
  { name: 'shape_4.webp', url: 'https://cdn.shopify.com/s/files/1/0052/6503/1286/files/47199_lf_07.webp?v=1782901415' },
  { name: 'kPVw3i5.jpg', url: 'https://i.imgur.com/kPVw3i5.jpeg' },
  { name: 'VT42ixc.jpg', url: 'https://i.imgur.com/VT42ixc.jpeg' },
  { name: 'nsWp263.jpg', url: 'https://i.imgur.com/nsWp263.jpeg' },
  { name: 'ZUaP3BY.jpg', url: 'https://i.imgur.com/ZUaP3BY.jpeg' }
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

