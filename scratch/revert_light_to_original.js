const fs = require('fs');

const originalSection = fs.readFileSync('scratch/original_elementor_section.html', 'utf8');

const targetStart = '<section id="why_choose_us" class="rid-wcl-section">';
const targetEndMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';

// 1. Revert views/home.ejs
let home = fs.readFileSync('views/home.ejs', 'utf8');
const homeStartIdx = home.indexOf(targetStart);
const homeEndIdx = home.indexOf(targetEndMarker);

console.log('views/home.ejs indices:', homeStartIdx, homeEndIdx);
if (homeStartIdx !== -1 && homeEndIdx !== -1) {
    home = home.substring(0, homeStartIdx) + originalSection + '\r\n' + home.substring(homeEndIdx);
    home = home.replace(/\s*<link rel="stylesheet" href="\/css\/why-choose-light\.css"\s*\/?>/g, '');
    fs.writeFileSync('views/home.ejs', home, 'utf8');
    console.log('Reverted views/home.ejs');
}

// 2. Revert index.html
let index = fs.readFileSync('index.html', 'utf8');
const indexStartIdx = index.indexOf(targetStart);
const indexEndIdx = index.indexOf(targetEndMarker);

console.log('index.html indices:', indexStartIdx, indexEndIdx);
if (indexStartIdx !== -1 && indexEndIdx !== -1) {
    index = index.substring(0, indexStartIdx) + originalSection + '\r\n' + index.substring(indexEndIdx);
    index = index.replace(/\s*<link rel="stylesheet" href="\/css\/why-choose-light\.css"\s*\/?>/g, '');
    fs.writeFileSync('index.html', index, 'utf8');
    console.log('Reverted index.html');
}

// 3. Revert views/partials/head.ejs
let head = fs.readFileSync('views/partials/head.ejs', 'utf8');
head = head.replace(/\s*<link rel="stylesheet" href="\/css\/why-choose-light\.css"\s*\/?>/g, '');
fs.writeFileSync('views/partials/head.ejs', head, 'utf8');
console.log('Reverted views/partials/head.ejs');
