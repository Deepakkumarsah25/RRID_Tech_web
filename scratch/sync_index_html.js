const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');
const snippet = fs.readFileSync('scratch/why_choose_snippet.html', 'utf8');

const startMarker = '<section class="has_eae_slider elementor-section elementor-top-section elementor-element elementor-element-a83837e';
const endMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';

const startIdx = indexHtml.indexOf(startMarker);
const endIdx = indexHtml.indexOf(endMarker);

console.log('index.html startIdx:', startIdx);
console.log('index.html endIdx:', endIdx);

if (startIdx !== -1 && endIdx !== -1) {
    const before = indexHtml.substring(0, startIdx);
    const after = indexHtml.substring(endIdx);
    indexHtml = before + snippet + '\r\n' + after;
    console.log('Replaced section in index.html');
}

// Also add CSS link if not present
if (!indexHtml.includes('/css/why-choose.css')) {
    indexHtml = indexHtml.replace('</head>', '    <link rel="stylesheet" href="/css/why-choose.css">\r\n</head>');
    console.log('Added why-choose.css to index.html head');
}

// Also add JS script if not present
if (!indexHtml.includes('/js/why-choose.js')) {
    indexHtml = indexHtml.replace('</body>', '<script src="/js/why-choose.js" defer></script>\r\n</body>');
    console.log('Added why-choose.js to index.html scripts');
}

fs.writeFileSync('index.html', indexHtml, 'utf8');
console.log('index.html synchronized successfully!');
