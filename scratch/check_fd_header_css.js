const fs = require('fs');

function checkFdHeader(file) {
  const css = fs.readFileSync(file, 'utf8');
  const matches = [...css.matchAll(/\.fd-header\b[^{]*\{[^}]*\}/g)];
  console.log(`Matches in ${file}:`, matches.length);
  matches.forEach(m => console.log(m[0]));
}

checkFdHeader('public/css/style.css');
checkFdHeader('public/css/pages.css');
