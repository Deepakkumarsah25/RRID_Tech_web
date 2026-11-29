const fs = require('fs');
const html = fs.readFileSync('views/home.ejs', 'utf8');

console.log('home.ejs links pages.css:', html.includes('/css/pages.css'));
console.log('home.ejs links ambient-background.js:', html.includes('ambient-background.js'));
console.log('home.ejs has rid-footer-particle-canvas:', html.includes('rid-footer-particle-canvas'));
