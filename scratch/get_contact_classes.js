const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const sIdx = html.indexOf('id="contact_us"');
const eIdx = html.indexOf('</section>', sIdx);
const contactHtml = html.substring(sIdx, eIdx + 10);

// Extract all class names
const classMatches = [...contactHtml.matchAll(/class="([^"]+)"/g)].map(m => m[1]);
const classes = new Set();
classMatches.forEach(c => c.split(/\s+/).forEach(cls => classes.add(cls)));
console.log('Classes used in contact_us:', Array.from(classes));
