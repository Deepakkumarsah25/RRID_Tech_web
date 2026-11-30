const fs = require('fs');
const path = require('path');

['views/home.ejs', 'index.html'].forEach(rel => {
    const f = path.join(__dirname, '..', rel);
    let c = fs.readFileSync(f, 'utf8');

    // 1. Remove "Proven Engineering in Action" badge
    c = c.replace(/\s*<div class="fp-pill-badge">[\s\S]*?Proven Engineering in Action[\s\S]*?<\/div>/g, '');

    // 2. Remove all .fp-card-top-bar blocks
    c = c.replace(/\s*<div class="fp-card-top-bar">[\s\S]*?<span class="fp-category-tag">[\s\S]*?<\/span>\s*<\/div>/g, '');

    // 3. Remove all .fp-card-tags blocks
    c = c.replace(/\s*<div class="fp-card-tags">[\s\S]*?<\/div>/g, '');

    fs.writeFileSync(f, c, 'utf8');
    console.log(
        'Cleaned', rel,
        '| hasBadge:', c.includes('Proven Engineering in Action'),
        '| hasTopBar:', c.includes('fp-card-top-bar'),
        '| hasCardTags:', c.includes('fp-card-tags')
    );
});
