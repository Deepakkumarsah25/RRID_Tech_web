const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const startTag = '<div class="has_eae_slider elementor-element elementor-element-b1f2161';
const startIdx = html.indexOf(startTag);

let depth = 0;
let endIdx = -1;
const tagRegex = /<\/?div\b[^>]*>/gi;
tagRegex.lastIndex = startIdx;
let match;
while ((match = tagRegex.exec(html)) !== null) {
  if (match[0].startsWith('</')) {
    depth--;
    if (depth === 0) {
      endIdx = match.index + match[0].length;
      break;
    }
  } else if (!match[0].endsWith('/>')) {
    depth++;
  }
}

const b1fReal = html.substring(startIdx, endIdx);
console.log('--- ENTIRE b1fReal ---');
console.log(b1fReal);
