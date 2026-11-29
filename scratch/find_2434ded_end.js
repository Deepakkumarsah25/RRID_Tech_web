const fs = require('fs');

const home = fs.readFileSync('views/home.ejs', 'utf8');

const startMarker = '<div class="has_eae_slider elementor-element elementor-element-2434ded e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="99040" data-element_type="container" data-id="2434ded" data-settings=\'{"_ha_eqh_enable":false}\'>';
const startIdx = home.indexOf(startMarker);
console.log('2434ded startIdx:', startIdx);

// The next section is our_projects
const projectsMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';
const projectsIdx = home.indexOf(projectsMarker);
console.log('our_projects startIdx:', projectsIdx);

// Everything between startIdx and projectsIdx is the 2434ded container!
console.log('Content right before our_projects:');
console.log(home.substring(projectsIdx - 80, projectsIdx));
