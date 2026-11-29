const fs = require('fs');
const css = fs.readFileSync('public/css/style.css', 'utf8');

const matches = [...css.matchAll(/\.fd-nav-link\b[^{]*\{[^}]*\}/g)];
matches.forEach(m => console.log(m[0]));
