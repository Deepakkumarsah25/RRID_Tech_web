const fs = require('fs');
const path = require('path');

['views/home.ejs', 'index.html'].forEach(rel => {
    const f = path.join(__dirname, '..', rel);
    let c = fs.readFileSync(f, 'utf8');
    if (!c.includes('mobile-menu.js')) {
        c = c.replace(
            'ambient-background.js" defer></script>',
            'ambient-background.js" defer></script>\n        <script src="/js/mobile-menu.js" defer></script>'
        );
    }
    fs.writeFileSync(f, c, 'utf8');
    console.log('Updated', rel, '| mobileJs:', c.includes('mobile-menu.js'));
});
