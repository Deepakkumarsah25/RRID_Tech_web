const fs = require('fs');
let c = fs.readFileSync('views/partials/scripts.ejs', 'utf8');
c = c.replace(/<script src="\/js\/ambient-background\.js" defer><\/script>/g, '');
c = c.replace('</body>', '<script src="/js/ambient-background.js" defer></script>\n</body>');
fs.writeFileSync('views/partials/scripts.ejs', c, 'utf8');
console.log('Successfully updated scripts.ejs');
