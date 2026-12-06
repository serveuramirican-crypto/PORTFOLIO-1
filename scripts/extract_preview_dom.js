const fs = require('fs');

const html = fs.readFileSync('C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa/cobra_preview_box.html', 'utf8');

const marker = 'APERÇU EN DIRECT';
const idx = html.indexOf(marker);
console.log('Marker index:', idx);

if (idx !== -1) {
  const slice = html.substring(idx - 200, idx + 25000);
  fs.writeFileSync('scripts/preview_snippet.html', slice, 'utf8');
  console.log('Wrote scripts/preview_snippet.html, length:', slice.length);
} else {
  console.log('Marker not found!');
}
