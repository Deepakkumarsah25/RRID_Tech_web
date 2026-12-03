/**
 * contactRoutes.js
 * Routing for Contact Us page, query submission, and MongoDB inquiry data.
 */

const express = require('express');
const router = express.Router();

const contactController = require('../controllers/contactController');
const contactModel = require('../models/contactModel');
const { createRateLimiter, requireSyncOrAdminKey } = require('../middleware/security');

const contactSubmitLimiter = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 15,
    message: 'Too many inquiries submitted. Please wait a few minutes before trying again.'
});

// Contact Us page route
router.get('/contact', contactController.renderContact);

// Form submission handler (rate-limited)
router.post('/contact', contactSubmitLimiter, contactController.submitContact);

// AJAX submission API endpoint (rate-limited)
router.post('/api/contact', contactSubmitLimiter, contactController.submitContactApi);

// GET Inquiries API endpoint (protected: requires valid admin/sync key)
router.get('/api/inquiries', requireSyncOrAdminKey, async (req, res) => {
    try {
        const list = await contactModel.getInquiries();
        res.json({
            success: true,
            count: list.length,
            inquiries: list
        });
    } catch (e) {
        res.status(500).json({ success: false, error: 'Failed to retrieve inquiries.' });
    }
});

module.exports = router;
