const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const matches = [...html.matchAll(/rid-query-grid/g)];
console.log('Occurrences of rid-query-grid in views/home.ejs:', matches.length);
matches.forEach(m => {
  const idx = m.index;
  console.log('--- At index', idx);
  console.log(html.substring(Math.max(0, idx - 50), Math.min(html.length, idx + 80)));
});
