const fs = require('fs');

const home = fs.readFileSync('views/home.ejs', 'utf8');
const startMarker = '<section class="has_eae_slider elementor-section elementor-top-section elementor-element elementor-element-a83837e';
const endMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743';

const startIdx = home.indexOf(startMarker);
const endIdx = home.indexOf(endMarker);

const sectionHtml = home.substring(startIdx, endIdx);
console.log('Section HTML length:', sectionHtml.length);

// Let's see all classes and structure
const cardMatches = sectionHtml.match(/class="[^"]*pt_plus_asb_wrapper[^"]*"/g);
console.log('pt_plus_asb_wrapper occurrences:', cardMatches ? cardMatches.length : 0);

// Let's see the parent containers holding the cards
const containerMatches = sectionHtml.match(/<div class="[^"]*e-con[^"]*"/g);
console.log('e-con containers in section:', containerMatches ? containerMatches.length : 0);
if (containerMatches) {
    containerMatches.slice(0, 10).forEach(c => console.log('  ', c));
}
