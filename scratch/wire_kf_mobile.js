const fs = require('fs');
const path = require('path');

['views/home.ejs', 'index.html'].forEach(rel => {
    const f = path.join(__dirname, '..', rel);
    let c = fs.readFileSync(f, 'utf8');
    if (!c.includes('key-features-mobile.css')) {
        c = c.replace(
            'why-choose-mobile.css">',
            'why-choose-mobile.css">\n    <link rel="stylesheet" href="/css/key-features-mobile.css">'
        );
    }
    if (!c.includes('key-features-mobile.js')) {
        c = c.replace(
            'ambient-background.js" defer></script>',
            'ambient-background.js" defer></script>\n        <script src="/js/key-features-mobile.js" defer></script>'
        );
    }
    fs.writeFileSync(f, c, 'utf8');
    console.log('Updated', rel, '| kfCss:', c.includes('key-features-mobile.css'), '| kfJs:', c.includes('key-features-mobile.js'));
});
