const fs = require('fs');
const content = fs.readFileSync('views/home.ejs', 'utf8');
const lines = content.split('\n');

console.log('Searching for sections and cards in home.ejs...');
lines.forEach((l, i) => {
  if (/<section|<main|hero|card|elementor-section/i.test(l)) {
    if (i < 4500 && i > 3900) {
      console.log((i+1) + ': ' + l.trim().substring(0, 100));
    }
  }
});
