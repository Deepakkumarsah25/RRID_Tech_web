const fs = require('fs');
let content = fs.readFileSync('views/partials/scripts.ejs', 'utf8');
const target = '<script id="rid-interactive-sections-js" src="/js/interactive.js"></script>';
const replacement = target + '\r\n<script src="/js/why-choose.js" defer></script>';
if (content.includes(target) && !content.includes('/js/why-choose.js')) {
  content = content.replace(target, replacement);
  fs.writeFileSync('views/partials/scripts.ejs', content, 'utf8');
  console.log('Successfully updated scripts.ejs');
} else {
  console.log('Already updated or target not found');
}
