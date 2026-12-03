/**
 * routes/legalRoutes.js
 * Dedicated routes for Terms & Conditions, Privacy Policy, and Disclaimer pages.
 */

const express = require('express');
const router = express.Router();
const legalController = require('../controllers/legalController');

router.get('/terms-and-conditions', legalController.renderTerms);
router.get('/terms', (req, res) => res.redirect(301, '/terms-and-conditions'));

router.get('/privacy-policy', legalController.renderPrivacy);
router.get('/privacy', (req, res) => res.redirect(301, '/privacy-policy'));

router.get('/disclaimer', legalController.renderDisclaimer);

module.exports = router;
