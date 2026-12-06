const fs = require('fs');

const pages = [
  { name: 'http://localhost:3000/pdp-3', file: 'out/pdp-3.html' },
  { name: 'http://localhost:3000/pdp-6', file: 'out/pdp-6.html' },
  { name: 'http://localhost:3000/pdp-7', file: 'out/pdp-7.html' },
  { name: 'http://localhost:3000/pdp-8', file: 'out/pdp-8.html' },
];

pages.forEach(({ name, file }) => {
  console.log(`\n========================================`);
  console.log(`PAGE: ${name}`);
  console.log(`========================================`);
  if (!fs.existsSync(file)) {
    console.log(`File ${file} does not exist.`);
    return;
  }
  const content = fs.readFileSync(file, 'utf8');

  // Match all video sources / mp4 references
  const matches = content.match(/\/?[a-zA-Z0-9_\-\.\/]+\.mp4(?:#[^\s"'>]*)?/g) || [];
  const unique = Array.from(new Set(matches));

  if (unique.length === 0) {
    console.log('No video links found.');
  } else {
    unique.forEach((v, i) => {
      console.log(`${i + 1}. http://localhost:3000${v.startsWith('/') ? '' : '/'}${v}`);
    });
  }
});
