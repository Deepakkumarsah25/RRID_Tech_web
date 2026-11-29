const fs = require('fs');

const home = fs.readFileSync('views/home.ejs', 'utf8');

const heroIdx = home.indexOf('elementor-element-b1f2161');
const heroDivStart = home.indexOf('<div', heroIdx - 200);
const heroDivEnd = home.indexOf('>', heroDivStart);
console.log('Hero div:', home.substring(heroDivStart, heroDivEnd + 1));

console.log('Next 1000 chars:');
console.log(home.substring(heroDivEnd + 1, heroDivEnd + 1000));
