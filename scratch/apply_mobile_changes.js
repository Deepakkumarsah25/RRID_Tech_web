const fs = require('fs');

const snippet = fs.readFileSync('scratch/why_choose_mobile_snippet.html', 'utf8');

const projectsMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';

// 1. Update views/home.ejs
let home = fs.readFileSync('views/home.ejs', 'utf8');
if (!home.includes('why-choose-mobile-marquee')) {
    const projIdx = home.indexOf(projectsMarker);
    if (projIdx !== -1) {
        home = home.substring(0, projIdx) + snippet + '\r\n\r\n' + home.substring(projIdx);
    }
}
if (!home.includes('why-choose-mobile.css')) {
    const headInsertPos = home.indexOf('</head>');
    if (headInsertPos !== -1) {
        home = home.substring(0, headInsertPos) + '    <link rel="stylesheet" href="/css/why-choose-mobile.css">\r\n' + home.substring(headInsertPos);
    }
}
fs.writeFileSync('views/home.ejs', home, 'utf8');
console.log('Updated views/home.ejs successfully!');

// 2. Update index.html
let index = fs.readFileSync('index.html', 'utf8');
if (!index.includes('why-choose-mobile-marquee')) {
    const projIdx = index.indexOf(projectsMarker);
    if (projIdx !== -1) {
        index = index.substring(0, projIdx) + snippet + '\r\n\r\n' + index.substring(projIdx);
    }
}
if (!index.includes('why-choose-mobile.css')) {
    const headInsertPos = index.indexOf('</head>');
    if (headInsertPos !== -1) {
        index = index.substring(0, headInsertPos) + '    <link rel="stylesheet" href="/css/why-choose-mobile.css">\r\n' + index.substring(headInsertPos);
    }
}
fs.writeFileSync('index.html', index, 'utf8');
console.log('Updated index.html successfully!');

// 3. Update views/partials/head.ejs
let head = fs.readFileSync('views/partials/head.ejs', 'utf8');
if (!head.includes('why-choose-mobile.css')) {
    const headClose = head.indexOf('</head>');
    if (headClose !== -1) {
        head = head.substring(0, headClose) + '    <link rel="stylesheet" href="/css/why-choose-mobile.css">\r\n' + head.substring(headClose);
    } else {
        head += '\r\n<link rel="stylesheet" href="/css/why-choose-mobile.css">\r\n';
    }
    fs.writeFileSync('views/partials/head.ejs', head, 'utf8');
    console.log('Updated views/partials/head.ejs successfully!');
}
