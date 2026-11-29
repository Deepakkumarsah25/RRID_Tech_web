const fs = require('fs');
const html = fs.readFileSync('public/footer-preview.html', 'utf8');

const sIdx = html.indexOf('<style>');
const eIdx = html.indexOf('</style>');
console.log('CSS in footer-preview.html:');
console.log(html.substring(sIdx, sIdx + 1500));

// Check if footer-preview.html has script at the end
const scriptIdx = html.lastIndexOf('<script');
console.log('Script in footer-preview.html:');
console.log(html.substring(scriptIdx));
