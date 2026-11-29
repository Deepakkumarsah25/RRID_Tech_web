const fs = require('fs');

const css = fs.readFileSync('public/css/pages.css', 'utf8');
console.log('pages.css has rid-footer-beam:', css.includes('rid-footer-beam'));
console.log('pages.css has rid-footer-particle-canvas:', css.includes('rid-footer-particle-canvas'));
console.log('pages.css has rid-f-orb:', css.includes('rid-f-orb'));

const css2 = fs.readFileSync('views/home.ejs', 'utf8');
console.log('home.ejs has rid-footer-beam in styles:', css2.includes('rid-footer-beam'));
