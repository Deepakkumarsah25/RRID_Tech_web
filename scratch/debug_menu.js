const http = require('http');
const fs = require('fs');

http.get('http://localhost:3000/js/mobile-menu.js', res => {
    console.log('/js/mobile-menu.js status:', res.statusCode);
});

const c = fs.readFileSync('views/home.ejs', 'utf8');
console.log('Count of id="fd-mobile-toggle":', (c.match(/id="fd-mobile-toggle"/g) || []).length);
console.log('Count of id="fd-mobile-menu":', (c.match(/id="fd-mobile-menu"/g) || []).length);
console.log('Tail of home.ejs:', c.slice(-300));
