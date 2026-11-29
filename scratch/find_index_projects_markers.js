const fs = require('fs');

const index = fs.readFileSync('index.html', 'utf8');

const startMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';
const nextSectionMarker = '<!-- ================================================================\r\n     RID TECH PVT LTD - SECTION: WHAT DO YOU WANT TO GROW?\r\n     ================================================================ -->';
const fallbackNextSectionMarker = '<section class="gc" id="gc" aria-label="What do you want to build and grow?">';

const startIdx = index.indexOf(startMarker);
console.log('index startIdx:', startIdx);

let endIdx = index.indexOf(nextSectionMarker);
if (endIdx === -1) {
    endIdx = index.indexOf(fallbackNextSectionMarker);
}
console.log('index endIdx:', endIdx);
