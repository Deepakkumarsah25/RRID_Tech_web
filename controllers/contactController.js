const siteModel = require('../models/siteModel');
const contactModel = require('../models/contactModel');
const cmsStore = require('../models/cmsStore');

const contactController = {
    renderContact: async (req, res) => {
        const status = req.query.status || null;
        const msg = req.query.msg || null;
        const contactCms = await cmsStore.getSection('contact');

        res.render('contact', {
            page: 'contact',
            pageTitle: 'Contact Us | Start Your Project with RID Tech',
            site: siteModel,
            contact: contactCms,
            status: status,
            feedbackMessage: msg
        });
    },

    submitContact: async (req, res) => {
        try {
            const result = await contactModel.saveInquiry(req.body);
            if (result.success) {
                return res.redirect(`/contact?status=success&msg=${encodeURIComponent(result.message)}#query-form`);
            } else {
                return res.redirect(`/contact?status=error&msg=${encodeURIComponent(result.message)}#query-form`);
            }
        } catch (err) {
            console.error('Error submitting contact form:', err);
            return res.redirect('/contact?status=error&msg=An+error+occurred.+Please+try+again.#query-form');
        }
    },

    submitContactApi: async (req, res) => {
        try {
            const result = await contactModel.saveInquiry(req.body);
            return res.status(result.success ? 200 : 400).json(result);
        } catch (err) {
            console.error('Error in submitContactApi:', err);
            return res.status(500).json({ success: false, message: 'Server error processing inquiry.' });
        }
    }
};

module.exports = contactController;
