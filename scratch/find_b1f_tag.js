const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

const matches = [...html.matchAll(/<[a-z0-9]+[^>]*elementor-element-b1f2161[^>]*>/gi)];
console.log('Matches count:', matches.length);
matches.forEach((m, idx) => {
  console.log(`Tag ${idx}:`, m[0]);
  const start = m.index;
  console.log('Surrounding HTML:', html.substring(Math.max(0, start - 200), start + 800));
});
