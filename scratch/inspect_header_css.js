const fs = require('fs');

['views/home.ejs', 'views/partials/header.ejs', 'index.html'].forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    if (l.includes('.fd-header')) {
      console.log(`${f}:${i+1}: ${l.trim().substring(0, 100)}`);
    }
  });
});
