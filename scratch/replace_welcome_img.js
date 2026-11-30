const fs = require('fs');
const path = require('path');

const oldBlockRegex = /<div class="elementor-element elementor-element-1e23188[\s\S]*?<\/div>\s*<\/div>/;
const newBlock = `<div class="elementor-element elementor-element-1e23188 elementor-widget elementor-widget-image" data-e-type="widget" data-element_type="widget" data-id="1e23188" data-widget_type="image.default">
<div class="elementor-widget-container">
<img src="/assets/images/welcome-rid-tech.jpg" alt="RID Tech Pvt Ltd - Software & Product Development" class="rid-welcome-img" loading="eager" decoding="async" />
</div>
</div>`;

['views/home.ejs', 'index.html'].forEach(rel => {
    const f = path.join(__dirname, '..', rel);
    let c = fs.readFileSync(f, 'utf8');
    if (oldBlockRegex.test(c)) {
        c = c.replace(oldBlockRegex, newBlock);
        fs.writeFileSync(f, c, 'utf8');
        console.log('Updated', rel, '| hasWelcomeImg:', c.includes('/assets/images/welcome-rid-tech.jpg'));
    } else {
        console.warn('Could not match oldBlockRegex in', rel);
    }
});
