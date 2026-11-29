const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const defineIdx = html.indexOf('Define us!');
console.log('Define us! index:', defineIdx);

// Look backwards from Define us! to see which section/container it belongs to
console.log('--- BEFORE Define us! (500 chars) ---');
console.log(html.substring(defineIdx - 500, defineIdx));

// Look forwards from Define us!
console.log('--- AFTER Define us! (500 chars) ---');
console.log(html.substring(defineIdx, defineIdx + 500));
