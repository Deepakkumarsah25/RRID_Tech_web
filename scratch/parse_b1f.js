const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const startTag = '<div class="has_eae_slider elementor-element elementor-element-b1f2161';
const startIdx = html.indexOf(startTag);
console.log('startIdx:', startIdx);

// Count tags to find the end of this div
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
  } else {
    // Check if it's self-closing
    if (!match[0].endsWith('/>')) {
      depth++;
    }
  }
}

console.log('End index of b1f2161:', endIdx);
const b1fReal = html.substring(startIdx, endIdx);
console.log('Length of b1f container:', b1fReal.length);
console.log('--- CONTENT OF b1f2161 ---');
console.log(b1fReal.substring(0, 1500));
console.log('--- SUB-CONTAINERS IN b1f2161 ---');
const subCons = [...b1fReal.matchAll(/data-id="([^"]+)"/g)].map(m => m[1]);
console.log('Data IDs:', subCons);

// Next element right after b1f2161
console.log('--- AFTER b1f2161 (next 1000 chars) ---');
console.log(html.substring(endIdx, endIdx + 1000));
