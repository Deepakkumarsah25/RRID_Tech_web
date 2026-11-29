const fs = require('fs');

const snippet = fs.readFileSync('scratch/why_choose_reconstructed_snippet.html', 'utf8');

const startMarker = '<section class="has_eae_slider elementor-section elementor-top-section elementor-element elementor-element-a83837e';
const endMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';

// 1. Update views/home.ejs
let home = fs.readFileSync('views/home.ejs', 'utf8');
const homeStartIdx = home.indexOf(startMarker);
const homeEndIdx = home.indexOf(endMarker);

console.log('views/home.ejs markers:', homeStartIdx, homeEndIdx);
if (homeStartIdx === -1 || homeEndIdx === -1) {
    console.error('Markers not found in views/home.ejs!');
    process.exit(1);
}

home = home.substring(0, homeStartIdx) + snippet + '\r\n' + home.substring(homeEndIdx);

// Add CSS link to head if not present
if (!home.includes('why-choose-reconstructed.css')) {
    const headInsertPos = home.indexOf('</head>');
    if (headInsertPos !== -1) {
        home = home.substring(0, headInsertPos) + '    <link rel="stylesheet" href="/css/why-choose-reconstructed.css">\r\n' + home.substring(headInsertPos);
    }
}
fs.writeFileSync('views/home.ejs', home, 'utf8');
console.log('Successfully updated views/home.ejs!');

// 2. Update index.html
let index = fs.readFileSync('index.html', 'utf8');
const indexStartIdx = index.indexOf(startMarker);
const indexEndIdx = index.indexOf(endMarker);

console.log('index.html markers:', indexStartIdx, indexEndIdx);
if (indexStartIdx !== -1 && indexEndIdx !== -1) {
    index = index.substring(0, indexStartIdx) + snippet + '\r\n' + index.substring(indexEndIdx);
    if (!index.includes('why-choose-reconstructed.css')) {
        const headInsertPos = index.indexOf('</head>');
        if (headInsertPos !== -1) {
            index = index.substring(0, headInsertPos) + '    <link rel="stylesheet" href="/css/why-choose-reconstructed.css">\r\n' + index.substring(headInsertPos);
        }
    }
    fs.writeFileSync('index.html', index, 'utf8');
    console.log('Successfully updated index.html!');
}

// 3. Update views/partials/head.ejs
let head = fs.readFileSync('views/partials/head.ejs', 'utf8');
if (!head.includes('why-choose-reconstructed.css')) {
    const headClose = head.indexOf('</head>');
    if (headClose !== -1) {
        head = head.substring(0, headClose) + '    <link rel="stylesheet" href="/css/why-choose-reconstructed.css">\r\n' + head.substring(headClose);
    } else {
        head += '\r\n<link rel="stylesheet" href="/css/why-choose-reconstructed.css">\r\n';
    }
    fs.writeFileSync('views/partials/head.ejs', head, 'utf8');
    console.log('Successfully updated views/partials/head.ejs!');
}
