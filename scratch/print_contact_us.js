const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const sIdx = html.indexOf('id="contact_us"');
console.log('sIdx:', sIdx);
if (sIdx !== -1) {
  const eIdx = html.indexOf('</section>', sIdx);
  console.log('eIdx:', eIdx);
  console.log(html.substring(sIdx - 10, eIdx + 10));
}
