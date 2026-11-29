const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');
const formIdx = html.indexOf('<form');
console.log('formIdx:', formIdx);
console.log(html.substring(formIdx, formIdx + 200));
