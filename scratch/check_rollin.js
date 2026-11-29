const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const matches = [...html.matchAll(/(cda2bed|rollIn)/g)];
console.log('Matches:', matches.length);
matches.forEach(m => {
  const idx = m.index;
  console.log(`Match ${m[0]} at ${idx}:`);
  console.log(html.substring(Math.max(0, idx - 100), Math.min(html.length, idx + 150)));
});
