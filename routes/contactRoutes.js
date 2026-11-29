/**
 * contactRoutes.js
 * Routing for Contact Us page, query submission, and MongoDB inquiry data.
 */

const express = require('express');
const router = express.Router();

const contactController = require('../controllers/contactController');
const contactModel = require('../models/contactModel');

// Contact Us page route
router.get('/contact', contactController.renderContact);

// Form submission handler
router.post('/contact', contactController.submitContact);

// AJAX submission API endpoint
router.post('/api/contact', contactController.submitContactApi);

// GET Inquiries API endpoint (retrieves inquiries stored in MongoDB)
router.get('/api/inquiries', async (req, res) => {
    try {
        const list = await contactModel.getInquiries();
        res.json({
            success: true,
            count: list.length,
            inquiries: list
        });
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

module.exports = router;
