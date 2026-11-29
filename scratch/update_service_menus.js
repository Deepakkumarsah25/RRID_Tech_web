const fs = require('fs');
const path = require('path');

const files = [
    'views/partials/header.ejs',
    'views/home.ejs',
    'index.html'
];

// Mapping of panel ID -> { slug, cards: { titleMatch -> anchorId } }
const panelMap = {
    'fd-panel-web': {
        slug: 'website-development',
        cards: {
            'WordPress': 'wordpress',
            'Shopify Development': 'shopify-development',
            'PHP (Laravel)': 'php-laravel',
            'Core PHP': 'core-php',
            'Node.JS': 'nodejs',
            'React.JS': 'reactjs'
        }
    },
    'fd-panel-mobile': {
        slug: 'mobile-app-development',
        cards: {
            'Android (Java/Kotlin)': 'android',
            'iOS (Swift/Obj C)': 'ios',
            'React Native': 'react-native',
            'Flutter': 'flutter'
        }
    },
    'fd-panel-ecommerce': {
        slug: 'custom-ecommerce',
        cards: {
            'E-commerce Solutions': 'ecommerce-solutions',
            'PHP': 'php',
            'Laravel': 'laravel',
            'CodeIgniter': 'codeigniter',
            'WordPress': 'wordpress',
            'Shopify': 'shopify',
            'WooCommerce': 'woocommerce',
            'Node.JS': 'nodejs',
            'React.JS': 'reactjs',
            'Next.JS': 'nextjs',
            'Python': 'python',
            'Frappe': 'frappe'
        }
    },
    'fd-panel-marketing': {
        slug: 'digital-marketing',
        cards: {
            'SEO Services': 'seo-services',
            'Social Media': 'social-media',
            'Google Ads (PPC)': 'google-ads',
            'Data Analytics': 'data-analytics'
        }
    },
    'fd-panel-erp': {
        slug: 'erp-crm-systems',
        cards: {
            'PHP': 'php',
            'Laravel': 'laravel',
            'CodeIgniter': 'codeigniter',
            'Node.JS': 'nodejs',
            'React.JS': 'reactjs',
            'Next.JS': 'nextjs',
            'Python': 'python',
            'Frappe': 'frappe'
        }
    },
    'fd-panel-ai': {
        slug: 'ai-consultancy',
        cards: {
            'Generative AI': 'generative-ai',
            'AI Chat bot': 'ai-chatbot',
            'Custom AI Development': 'custom-ai-development',
            'Machine Learning': 'machine-learning',
            'AI Integration': 'ai-integration',
            'AI Automation': 'ai-automation'
        }
    },
    'fd-panel-game': {
        slug: 'game-development',
        cards: {
            'Unity Development': 'unity',
            'Unreal Engine': 'unreal-engine',
            'Godot': 'godot',
            'Mobile Games': 'mobile-games',
            '2D/3D Game Art': 'game-art',
            'AR/VR Games': 'ar-vr-games'
        }
    }
};

const tabSlugs = {
    'web': 'website-development',
    'mobile': 'mobile-app-development',
    'ecommerce': 'custom-ecommerce',
    'marketing': 'digital-marketing',
    'erp': 'erp-crm-systems',
    'ai': 'ai-consultancy',
    'game': 'game-development'
};

const newMobileSublist = `<ul class="fd-mobile-sublist">
<li class="fd-mobile-subitem">
<a href="/services/website-development">
<i class="bi bi-laptop"></i> Website Development
                                    </a>
</li>
<li class="fd-mobile-subitem">
<a href="/services/mobile-app-development">
<i class="bi bi-phone"></i> Mobile App Development
                                    </a>
</li>
<li class="fd-mobile-subitem">
<a href="/services/custom-ecommerce">
<i class="bi bi-cart3"></i> Custom E-Commerce
                                    </a>
</li>
<li class="fd-mobile-subitem">
<a href="/services/digital-marketing">
<i class="bi bi-megaphone"></i> Digital Marketing
                                    </a>
</li>
<li class="fd-mobile-subitem">
<a href="/services/erp-crm-systems">
<i class="bi bi-building-gear"></i> ERP &amp; CRM Systems
                                    </a>
</li>
<li class="fd-mobile-subitem">
<a href="/services/ai-consultancy">
<i class="bi bi-cpu"></i> AI Consultancy
                                    </a>
</li>
<li class="fd-mobile-subitem">
<a href="/services/game-development">
<i class="bi bi-controller"></i> Game Development
                                    </a>
</li>
</ul>`;

files.forEach(relPath => {
    const fullPath = path.join(__dirname, '..', relPath);
    let content = fs.readFileSync(fullPath, 'utf8');

    // 1. Remove Graphic Designing tab button
    content = content.replace(/\s*<button[^>]*data-panel="design"[^>]*>[\s\S]*?<\/button>/g, '');
    content = content.replace(/\s*<a[^>]*data-panel="design"[^>]*>[\s\S]*?<\/a>/g, '');

    // 2. Remove Graphic Designing panel (#fd-panel-design)
    content = content.replace(/\s*<div class="fd-mm-panel" id="fd-panel-design">[\s\S]*?<\/div>\s*<\/div>\s*(?=<div class="fd-mm-panel")/g, '\n');

    // 3. Convert left tabs from <button class="fd-mm-tab" ...> to <a href="/services/..." class="fd-mm-tab" ...>
    Object.entries(tabSlugs).forEach(([panelKey, slug]) => {
        const btnRegex = new RegExp(`<button([^>]*data-panel="${panelKey}"[^>]*)>([\\s\\S]*?)<\\/button>`, 'g');
        content = content.replace(btnRegex, (match, attrs, inner) => {
            const cleanAttrs = attrs.replace(/\s*data-lzl-clk-nodef="\*"/g, '');
            return `<a href="/services/${slug}"${cleanAttrs} style="text-decoration:none;">${inner}</a>`;
        });
    });

    // 4. Update every card href inside each of the 7 panels
    Object.entries(panelMap).forEach(([panelId, info]) => {
        const panelStart = content.indexOf(`id="${panelId}"`);
        if (panelStart === -1) {
            console.warn(`Warning: ${panelId} not found in ${relPath}`);
            return;
        }
        const footerStart = content.indexOf('<div class="fd-mm-panel-footer">', panelStart);
        if (footerStart === -1) return;

        let panelBody = content.slice(panelStart, footerStart);
        panelBody = panelBody.replace(/<a class="fd-mm-card" href="[^"]*">([\s\S]*?)<h4 class="fd-mm-card-title">(.*?)<\/h4>/g, (match, middle, title) => {
            const cleanTitle = title.trim();
            const anchorId = info.cards[cleanTitle];
            if (!anchorId) {
                console.warn(`Warning: card "${cleanTitle}" not mapped in ${panelId} (${relPath})`);
                return match;
            }
            return `<a class="fd-mm-card" href="/services/${info.slug}#${anchorId}">${middle}<h4 class="fd-mm-card-title">${title}</h4>`;
        });

        content = content.slice(0, panelStart) + panelBody + content.slice(footerStart);
    });

    // 5. Replace mobile services sublist
    content = content.replace(/<ul class="fd-mobile-sublist">[\s\S]*?<\/ul>/, newMobileSublist);

    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`Updated ${relPath} | hasDesignPanel: ${content.includes('fd-panel-design')} | hasGraphicDesign: ${content.includes('Graphic Designing')}`);
});
