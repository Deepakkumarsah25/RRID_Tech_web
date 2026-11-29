/**
 * siteModel.js
 * Global site configuration, navigation, brand identity, and contact metadata.
 */

const siteModel = {
    brand: {
        name: 'RID Tech',
        tagline: 'Next-Gen IT Software Solutions & Engineering',
        logoUrl: '/assets/rid-logo.svg',
        faviconUrl: '/assets/rid-logo.svg'
    },
    contact: {
        phone: '+91 8240740018',
        phoneRaw: '8240740018',
        whatsapp: 'https://wa.me/918240740018?text=Hello%20RID%20Tech%2C%20I%20am%20interested%20in%20your%20services.',
        email: 'contact@ridtech.in',
        supportEmail: 'support@ridtech.in',
        address: 'Indrapuri, Bhopal, MP',
        workingHours: 'Mon - Sat: 9:00 AM - 7:00 PM IST'
    },
    navigation: [
        { title: 'Home', url: '/', id: 'home' },
        { title: 'About Us', url: '/about', id: 'about' },
        { title: 'Services', url: '/#platform-engine', id: 'services' },
        { title: 'Projects', url: '/projects', id: 'projects' },
        { title: 'Contact Us', url: '/contact', id: 'contact' }
    ],
    socialLinks: [
        { platform: 'WhatsApp', url: 'https://wa.me/918240740018?text=Hello%20RID%20Tech%20team', icon: 'whatsapp' },
        { platform: 'Instagram', url: 'https://instagram.com', icon: 'instagram' },
        { platform: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
        { platform: 'YouTube', url: 'https://youtube.com', icon: 'youtube' }
    ],
    footer: {
        copyright: '© 2026 RID Tech. All Rights Reserved.',
        quickLinks: [
            { title: 'Home', url: '/' },
            { title: 'About Us', url: '/about' },
            { title: 'Services', url: '/#platform-engine' },
            { title: 'Contact Us', url: '/contact' }
        ],
        servicesList: [
            { title: 'Enterprise Web Apps', url: '/#gc' },
            { title: 'Mobile Applications', url: '/#gc' },
            { title: 'Cloud SaaS & Software', url: '/#gc' },
            { title: 'AI & Automation Systems', url: '/#gc' }
        ]
    }
};

module.exports = siteModel;
