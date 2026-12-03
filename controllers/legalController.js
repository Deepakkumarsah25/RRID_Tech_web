const siteModel = require('../models/siteModel');

const legalController = {
    renderTerms: (req, res) => {
        res.render('legal/terms-and-conditions', {
            page: 'legal',
            activeLegal: 'terms',
            pageTitle: 'Terms & Conditions | RRID Tech Private Limited',
            site: siteModel,
            lastUpdated: 'December 2026'
        });
    },

    renderPrivacy: (req, res) => {
        res.render('legal/privacy-policy', {
            page: 'legal',
            activeLegal: 'privacy',
            pageTitle: 'Privacy Policy | RRID Tech Private Limited',
            site: siteModel,
            lastUpdated: 'December 2026'
        });
    },

    renderDisclaimer: (req, res) => {
        res.render('legal/disclaimer', {
            page: 'legal',
            activeLegal: 'disclaimer',
            pageTitle: 'Disclaimer | RRID Tech Private Limited',
            site: siteModel,
            lastUpdated: 'December 2026'
        });
    }
};

module.exports = legalController;
