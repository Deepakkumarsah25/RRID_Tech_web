const fs = require('fs');
const path = require('path');

// 1. Revert views/home.ejs and index.html
['views/home.ejs', 'index.html'].forEach(rel => {
    const f = path.join(__dirname, '..', rel);
    let c = fs.readFileSync(f, 'utf8');
    c = c.replace(/\r?\n\s*<link rel="stylesheet" href="\/css\/key-features-mobile\.css">/g, '');
    c = c.replace(/\r?\n\s*<script src="\/js\/mobile-menu\.js" defer><\/script>/g, '');
    fs.writeFileSync(f, c, 'utf8');
    console.log('Reverted', rel, '| kfCss:', c.includes('key-features-mobile.css'), '| mobileJs:', c.includes('mobile-menu.js'));
});

// 2. Revert views/partials/scripts.ejs
const sPath = path.join(__dirname, '..', 'views/partials/scripts.ejs');
let s = fs.readFileSync(sPath, 'utf8');
s = s.replace(/\r?\n<script src="\/js\/mobile-menu\.js" defer><\/script>/g, '');
fs.writeFileSync(sPath, s, 'utf8');
console.log('Reverted views/partials/scripts.ejs | mobileJs:', s.includes('mobile-menu.js'));

// 3. Revert public/css/style.css
const cssPath = path.join(__dirname, '..', 'public/css/style.css');
let css = fs.readFileSync(cssPath, 'utf8');
const marker = '/* Mobile Menu Drawer Open States */';
const idx = css.indexOf(marker);
if (idx !== -1) {
    css = css.slice(0, idx).trimEnd() + '\n';
    fs.writeFileSync(cssPath, css, 'utf8');
    console.log('Reverted public/css/style.css');
}

// 4. Delete newly created files
['public/css/key-features-mobile.css', 'public/js/mobile-menu.js'].forEach(rel => {
    const f = path.join(__dirname, '..', rel);
    if (fs.existsSync(f)) {
        fs.unlinkSync(f);
        console.log('Deleted', rel);
    }
});
