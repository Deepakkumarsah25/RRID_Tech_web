const fs = require('fs');

let home = fs.readFileSync('views/home.ejs', 'utf8');
const snippet = fs.readFileSync('scratch/why_choose_snippet.html', 'utf8');

const startMarker = '<section class="has_eae_slider elementor-section elementor-top-section elementor-element elementor-element-a83837e';
const endMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';

const startIdx = home.indexOf(startMarker);
const endIdx = home.indexOf(endMarker);

console.log('startIdx:', startIdx);
console.log('endIdx:', endIdx);

if (startIdx === -1 || endIdx === -1) {
    console.error('Could not find markers!');
    process.exit(1);
}

const before = home.substring(0, startIdx);
const after = home.substring(endIdx);

const updatedHome = before + snippet + '\r\n' + after;
fs.writeFileSync('views/home.ejs', updatedHome, 'utf8');
console.log('Successfully replaced Why Choose section in views/home.ejs!');
