const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const sIdx = html.indexOf('<div class="rid-query-left">');
const eIdx = html.indexOf('<!-- Right Column: Elevated Modern Query Form Card -->', sIdx);
console.log('Current rid-query-left:');
console.log(html.substring(sIdx, eIdx));
