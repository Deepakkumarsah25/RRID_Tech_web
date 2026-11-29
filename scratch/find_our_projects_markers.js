const fs = require('fs');

const home = fs.readFileSync('views/home.ejs', 'utf8');

const startMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';
const nextSectionMarker = '<!-- ================================================================\r\n     RID TECH PVT LTD - SECTION: WHAT DO YOU WANT TO GROW?\r\n     ================================================================ -->';
const fallbackNextSectionMarker = '<section class="gc" id="gc" aria-label="What do you want to build and grow?">';

const startIdx = home.indexOf(startMarker);
console.log('startIdx:', startIdx);

let endIdx = home.indexOf(nextSectionMarker);
if (endIdx === -1) {
    endIdx = home.indexOf(fallbackNextSectionMarker);
}
console.log('endIdx:', endIdx);

if (startIdx !== -1 && endIdx !== -1) {
    console.log('Old our_projects section length:', endIdx - startIdx);
    console.log('Before preview:', home.substring(startIdx - 100, startIdx));
    console.log('After preview:', home.substring(endIdx, endIdx + 150));
}
