const fs = require('fs');

const snippet = fs.readFileSync('scratch/featured_projects_snippet.html', 'utf8');

const startMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';
const nextSectionMarker = '<!-- ================================================================\r\n     RID TECH PVT LTD - SECTION: WHAT DO YOU WANT TO GROW?\r\n     ================================================================ -->';
const fallbackNextSectionMarker = '<section class="gc" id="gc" aria-label="What do you want to build and grow?">';

// 1. Update views/home.ejs
let home = fs.readFileSync('views/home.ejs', 'utf8');
const homeStartIdx = home.indexOf(startMarker);
let homeEndIdx = home.indexOf(nextSectionMarker);
if (homeEndIdx === -1) homeEndIdx = home.indexOf(fallbackNextSectionMarker);

console.log('views/home.ejs indices:', homeStartIdx, homeEndIdx);
if (homeStartIdx === -1 || homeEndIdx === -1) {
    console.error('Markers not found in views/home.ejs');
    process.exit(1);
}

home = home.substring(0, homeStartIdx) + snippet + '\r\n\r\n' + home.substring(homeEndIdx);

if (!home.includes('featured-projects.css')) {
    const headInsertPos = home.indexOf('</head>');
    if (headInsertPos !== -1) {
        home = home.substring(0, headInsertPos) + '    <link rel="stylesheet" href="/css/featured-projects.css">\r\n' + home.substring(headInsertPos);
    }
}
fs.writeFileSync('views/home.ejs', home, 'utf8');
console.log('Updated views/home.ejs successfully!');

// 2. Update index.html
let index = fs.readFileSync('index.html', 'utf8');
const indexStartIdx = index.indexOf(startMarker);
let indexEndIdx = index.indexOf(nextSectionMarker);
if (indexEndIdx === -1) indexEndIdx = index.indexOf(fallbackNextSectionMarker);

console.log('index.html indices:', indexStartIdx, indexEndIdx);
if (indexStartIdx !== -1 && indexEndIdx !== -1) {
    index = index.substring(0, indexStartIdx) + snippet + '\r\n\r\n' + index.substring(indexEndIdx);
    if (!index.includes('featured-projects.css')) {
        const headInsertPos = index.indexOf('</head>');
        if (headInsertPos !== -1) {
            index = index.substring(0, headInsertPos) + '    <link rel="stylesheet" href="/css/featured-projects.css">\r\n' + index.substring(headInsertPos);
        }
    }
    fs.writeFileSync('index.html', index, 'utf8');
    console.log('Updated index.html successfully!');
}

// 3. Update views/partials/head.ejs
let head = fs.readFileSync('views/partials/head.ejs', 'utf8');
if (!head.includes('featured-projects.css')) {
    const headClose = head.indexOf('</head>');
    if (headClose !== -1) {
        head = head.substring(0, headClose) + '    <link rel="stylesheet" href="/css/featured-projects.css">\r\n' + head.substring(headClose);
    } else {
        head += '\r\n<link rel="stylesheet" href="/css/featured-projects.css">\r\n';
    }
    fs.writeFileSync('views/partials/head.ejs', head, 'utf8');
    console.log('Updated views/partials/head.ejs successfully!');
}
