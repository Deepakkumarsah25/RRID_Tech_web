const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

// Find where css links are in head
const headIdx = html.indexOf('</head>');
const headContent = html.substring(Math.max(0, headIdx - 800), headIdx);
console.log('End of head in home.ejs:');
console.log(headContent);
