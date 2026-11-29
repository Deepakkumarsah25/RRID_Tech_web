const mongoose = require('mongoose');

const siteSettingSchema = new mongoose.Schema({
    brand: {
        name: { type: String, default: 'RID Tech' },
        tagline: { type: String, default: 'Next-Gen IT Software Solutions & Engineering' },
        logoUrl: { type: String, default: '/assets/rid-logo.svg' },
        faviconUrl: { type: String, default: '/assets/rid-logo.svg' }
    },
    contact: {
        phone: { type: String, default: '+91 8240740018' },
        phoneRaw: { type: String, default: '8240740018' },
        whatsapp: { type: String, default: 'https://wa.me/918240740018?text=Hello%20RID%20Tech%2C%20I%20am%20interested%20in%20your%20services.' },
        email: { type: String, default: 'contact@ridtech.in' },
        supportEmail: { type: String, default: 'support@ridtech.in' },
        address: { type: String, default: 'Indrapuri, Bhopal, MP' },
        workingHours: { type: String, default: 'Mon - Sat: 9:00 AM - 7:00 PM IST' }
    },
    navigation: [{
        title: String,
        url: String,
        id: String
    }],
    socialLinks: [{
        platform: String,
        url: String,
        icon: String
    }],
    footer: {
        copyright: { type: String, default: '© 2026 RID Tech. All Rights Reserved.' },
        quickLinks: [{
            title: String,
            url: String
        }],
        servicesList: [{
            title: String,
            url: String
        }]
    }
}, {
    timestamps: true
});

module.exports = mongoose.models.SiteSetting || mongoose.model('SiteSetting', siteSettingSchema);
