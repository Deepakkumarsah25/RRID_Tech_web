const fs = require('fs');
const preview = fs.readFileSync('public/contact-preview.html', 'utf8');
const s = preview.indexOf('<style>');
const e = preview.indexOf('</style>');
console.log('CSS length in contact-preview.html:', e - s);
console.log(preview.substring(s, s + 1000));
