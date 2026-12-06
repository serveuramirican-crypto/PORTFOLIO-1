const fs = require('fs');
const html = fs.readFileSync('C:/Users/dell/.gemini/antigravity/brain/506422e4-f2da-46c6-aa51-f66101c72afa/cobra_preview_box.html', 'utf8');

const terms = ['COMMANDER', 'DISVITAS', 'Selling Fast', 'APERÇU', 'Aperçu', 'aperçu', 'Low Stock', '425.00'];
terms.forEach(term => {
  console.log(`Term "${term}": found at ${html.indexOf(term)}`);
});
