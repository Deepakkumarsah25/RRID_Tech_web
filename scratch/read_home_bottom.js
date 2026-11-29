const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const sIdx = html.lastIndexOf('</footer>');
console.log('From footer end to end of home.ejs:');
console.log(html.substring(sIdx));
