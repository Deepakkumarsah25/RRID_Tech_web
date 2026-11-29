const fs = require('fs');

const p = fs.readFileSync('public/css/pages.css', 'utf8');
console.log('pages.css has rid-hero-bg-layer:', p.includes('rid-hero-bg-layer'));

const s = fs.readFileSync('public/css/style.css', 'utf8');
console.log('style.css has rid-hero-bg-layer:', s.includes('rid-hero-bg-layer'));
