const fs = require('fs');

function updateHomeAndIndex(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');

    // 1. Update rid-hero-perfect-fix style block with sticky royal blue header
    content = content.replace(
        /\.fd-header\s*\{[\s\S]*?\}/,
        `.fd-header {
        position: sticky !important;
        top: 0 !important;
        left: 0 !important;
        width: 100% !important;
        z-index: 99999 !important;
        background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%) !important;
        box-shadow: 0 4px 20px rgba(15, 23, 42, 0.15) !important;
    }`
    );

    // Adjust b1f padding-top to 70px for sticky header
    content = content.replace(/padding-top:\s*160px\s*!important;/, 'padding-top: 70px !important;');

    // 2. Ensure ambient-background.css is linked in <head>
    if (!content.includes('ambient-background.css')) {
        content = content.replace('</head>', '    <link rel="stylesheet" href="/css/ambient-background.css" />\n</head>');
    }

    // 3. Ensure ambient-background.js is linked before </body>
    if (!content.includes('ambient-background.js')) {
        content = content.replace('</body>', '    <script src="/js/ambient-background.js" defer></script>\n</body>');
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${filePath}`);
}

updateHomeAndIndex('views/home.ejs');
updateHomeAndIndex('index.html');
