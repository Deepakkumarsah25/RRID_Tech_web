const fs = require('fs');

const updatedHeroFixStyle = `<style id="rid-hero-perfect-fix">
    /* Header & Hero Section Fix */
    .fd-header {
        position: absolute !important;
        top: 0 !important;
        left: 0 !important;
        width: 100% !important;
        z-index: 99999 !important;
        background: transparent !important;
    }
    
    .elementor-element-b1f2161 {
        position: relative !important;
        min-height: 680px !important;
        padding-top: 160px !important;
        padding-bottom: 70px !important;
        margin-top: 0 !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: space-between !important;
        visibility: visible !important;
        opacity: 1 !important;
        background-color: #2563eb !important;
        background-image: url("/assets/images/image-2.jpg") !important;
        background-size: cover !important;
        background-position: center top !important;
        background-repeat: no-repeat !important;
    }

    .elementor-element-3c10e02 {
        flex: 1 1 52% !important;
        max-width: 650px !important;
        margin-top: 0 !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: flex-start !important;
        justify-content: center !important;
        text-align: left !important;
        padding: 0 40px !important;
        visibility: visible !important;
        opacity: 1 !important;
        z-index: 2 !important;
    }

    .elementor-element-08eead6 {
        flex: 1 1 48% !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        position: relative !important;
        visibility: visible !important;
        opacity: 1 !important;
        z-index: 2 !important;
    }

    /* Prevent rollIn animation from rotating/cutting off title */
    .elementor-element-cda2bed,
    .elementor-element-cda2bed h1,
    .elementor-element-cda2bed .elementor-heading-title {
        transform: none !important;
        -webkit-transform: none !important;
        animation: none !important;
        -webkit-animation: none !important;
        text-align: left !important;
    }

    .elementor-element-cda2bed,
    .elementor-element-bd11d13,
    .elementor-element-cda2bed h1,
    .elementor-element-bd11d13 p,
    .elementor-element-3d3c04d,
    .elementor-element-d05bd5d,
    .elementor-element-840e10f {
        visibility: visible !important;
        opacity: 1 !important;
        display: block !important;
    }

    .elementor-element-cda2bed h1 {
        color: #ffffff !important;
        font-family: 'Archivo', sans-serif !important;
        font-size: clamp(32px, 4vw, 56px) !important;
        font-weight: 800 !important;
        line-height: 1.18 !important;
        margin-bottom: 20px !important;
        text-shadow: 0 4px 20px rgba(0, 0, 0, 0.25) !important;
    }

    .elementor-element-bd11d13 p,
    .elementor-element-bd11d13 .pt-plus-cd-headline {
        color: rgba(255, 255, 255, 0.95) !important;
        font-size: clamp(18px, 2.2vw, 28px) !important;
        font-weight: 700 !important;
        margin-bottom: 30px !important;
        text-align: left !important;
    }

    .elementor-invisible {
        visibility: visible !important;
        opacity: 1 !important;
    }

    .elementor-section.elementor-section-stretched {
        width: 100% !important;
        left: 0 !important;
    }

    /* Fix image sizing for Welcome section */
    .elementor-element-2499 img,
    .attachment-large {
        max-width: 100% !important;
        height: auto !important;
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
    }

    @media (max-width: 991px) {
        .elementor-element-b1f2161 {
            flex-direction: column !important;
            padding-top: 140px !important;
            min-height: auto !important;
            text-align: center !important;
        }
        .elementor-element-3c10e02 {
            align-items: center !important;
            text-align: center !important;
            padding: 0 20px !important;
            max-width: 100% !important;
        }
        .elementor-element-cda2bed,
        .elementor-element-cda2bed h1,
        .elementor-element-bd11d13 p {
            text-align: center !important;
        }
    }
</style>`;

function patchFile(filePath) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace rid-hero-perfect-fix style block
    const heroFixRegex = /<style id="rid-hero-perfect-fix">[\s\S]*?<\/style>/;
    if (heroFixRegex.test(content)) {
        content = content.replace(heroFixRegex, updatedHeroFixStyle);
        console.log(`Replaced rid-hero-perfect-fix in ${filePath}`);
    } else {
        console.log(`rid-hero-perfect-fix not found in ${filePath}`);
    }

    // Ensure contact-query.css link exists in <head>
    if (!content.includes('contact-query.css')) {
        content = content.replace('</head>', '    <link rel="stylesheet" href="/css/contact-query.css" />\n</head>');
        console.log(`Added contact-query.css link to ${filePath}`);
    } else {
        console.log(`contact-query.css link already present in ${filePath}`);
    }

    fs.writeFileSync(filePath, content, 'utf8');
}

patchFile('views/home.ejs');
patchFile('index.html');
console.log('Done patching files!');
