const fs = require('fs');
const html = fs.readFileSync('C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa/cobra_preview_box.html', 'utf8');

const previewHtml = html.substring(119000);
fs.writeFileSync('scripts/cobra_preview_extracted.html', previewHtml, 'utf8');
console.log('Saved preview snippet, length:', previewHtml.length);
