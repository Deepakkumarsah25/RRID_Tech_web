const fs = require('fs');
const path = require('path');

function searchFiles(dir, term) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    if (f === 'node_modules' || f === '.git' || f === 'scratch') continue;
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      searchFiles(full, term);
    } else if (/\.(html|ejs|js|css)$/i.test(f)) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes(term)) {
        console.log(`Found in: ${full}`);
      }
    }
  }
}

console.log('Searching for rid-footer-particle-canvas:');
searchFiles('.', 'rid-footer-particle-canvas');

console.log('Searching for rid-footer-bg-effects:');
searchFiles('.', 'rid-footer-bg-effects');
