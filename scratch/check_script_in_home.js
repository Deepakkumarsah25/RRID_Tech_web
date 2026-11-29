const fs = require('fs');

const home = fs.readFileSync('views/home.ejs', 'utf8');

console.log('ambient-background.js included in home.ejs:', home.includes('ambient-background.js'));
const idx = home.indexOf('ambient-background.js');
console.log('Index:', idx);
if (idx !== -1) {
  console.log(home.substring(idx - 100, idx + 100));
}
