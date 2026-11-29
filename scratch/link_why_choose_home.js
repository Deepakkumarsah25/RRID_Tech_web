const fs = require('fs');

let home = fs.readFileSync('views/home.ejs', 'utf8');

// 1. Add CSS links if not present
if (!home.includes('/css/why-choose.css')) {
    const targetCss = '<link rel="stylesheet" href="/css/contact-query.css" />';
    const replaceCss = '<link rel="stylesheet" href="/css/contact-query.css" />\r\n    <link rel="stylesheet" href="/css/why-choose.css" />\r\n    <link rel="stylesheet" href="/css/unified-typography.css" />';
    home = home.replace(targetCss, replaceCss);
    console.log('Added why-choose.css & unified-typography.css to views/home.ejs head');
}

// 2. Add JS script if not present
if (!home.includes('/js/why-choose.js')) {
    const targetJs = '<script src="/js/ambient-background.js" defer></script>';
    const replaceJs = '<script src="/js/why-choose.js" defer></script>\r\n        <script src="/js/ambient-background.js" defer></script>';
    home = home.replace(targetJs, replaceJs);
    console.log('Added why-choose.js to views/home.ejs scripts');
}

fs.writeFileSync('views/home.ejs', home, 'utf8');
console.log('views/home.ejs updated successfully!');
