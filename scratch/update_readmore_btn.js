const fs = require('fs');
const path = require('path');

const oldAccordionRegex = /<div class="elementor-element elementor-element-60040e2[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/;
const newButton = `<div class="elementor-element elementor-element-60040e2 rid-welcome-cta-wrap" id="about_us_section">
<a href="/about" class="rid-welcome-readmore-btn">
<span>Read More!</span>
<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
</a>
</div>`;

['views/home.ejs', 'index.html'].forEach(rel => {
    const f = path.join(__dirname, '..', rel);
    let c = fs.readFileSync(f, 'utf8');
    if (oldAccordionRegex.test(c)) {
        c = c.replace(oldAccordionRegex, newButton);
        fs.writeFileSync(f, c, 'utf8');
        console.log('Updated', rel, '| hasAboutReadMore:', c.includes('href="/about" class="rid-welcome-readmore-btn"'));
    } else {
        console.warn('Could not match oldAccordionRegex in', rel);
    }
});
