const fs = require('fs');
const path = require('path');

const files = [
    'views/partials/header.ejs',
    'views/home.ejs',
    'index.html'
];

files.forEach(relPath => {
    const fullPath = path.join(__dirname, '..', relPath);
    let content = fs.readFileSync(fullPath, 'utf8');

    // 1. Fix Services top-level link so it never jumps to #platform-engine
    content = content.replace(/href="\/#platform-engine"/g, 'href="/services/website-development"');

    // 2. Replace lazy-load placeholder icons inside .fd-mm-card-icon with direct src URLs
    const panelsStart = content.indexOf('id="fd-mm-panels"');
    const panelsEnd = content.indexOf('Our Client', panelsStart);
    if (panelsStart !== -1 && panelsEnd !== -1) {
        let panelsHtml = content.slice(panelsStart, panelsEnd);
        panelsHtml = panelsHtml.replace(
            /<div class="fd-mm-card-icon">\s*<img([^>]*?)data-lzl-src="([^"]+)"([^>]*?)\/>\s*(?:<noscript[^>]*>[\s\S]*?<\/noscript>\s*)?<\/div>/g,
            (match, before, realSrc, after) => {
                const altMatch = (before + after).match(/alt="([^"]*)"/);
                const alt = altMatch ? altMatch[1] : 'Service Icon';
                return `<div class="fd-mm-card-icon">\n<img alt="${alt}" src="${realSrc}" />\n</div>`;
            }
        );
        content = content.slice(0, panelsStart) + panelsHtml + content.slice(panelsEnd);
    }

    fs.writeFileSync(fullPath, content, 'utf8');
    const remainingLzl = (content.slice(content.indexOf('id="fd-mm-panels"'), content.indexOf('Our Client')).match(/data-lzl-src/g) || []).length;
    console.log(`Fixed ${relPath} | hasPlatformEngineLink: ${content.includes('/#platform-engine')} | remainingLzlInMegamenu: ${remainingLzl}`);
});
