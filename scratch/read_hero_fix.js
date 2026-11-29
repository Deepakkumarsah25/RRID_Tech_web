const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const sIdx = html.indexOf('<style id="rid-hero-perfect-fix">');
const eIdx = html.indexOf('</style>', sIdx);
console.log(html.substring(sIdx, eIdx + 8));
