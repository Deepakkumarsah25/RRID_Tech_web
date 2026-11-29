const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const idx = html.indexOf('data-id="840e10f"');
console.log('--- AROUND 840e10f ---');
console.log(html.substring(idx, idx + 4000));
