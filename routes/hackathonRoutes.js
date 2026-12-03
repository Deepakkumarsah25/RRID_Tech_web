/**
 * routes/hackathonRoutes.js
 * Public routes for Hackathon Campaign (/hackathon) and Registration API.
 * Admin management lives in ridadmin (/hackathon).
 */
const express = require('express');
const router = express.Router();
const hackathonController = require('../controllers/hackathonController');

// Public Hackathon page & unified aliases
router.get('/hackathon', hackathonController.renderHackathon);
router.get('/careers/hackinnovates', hackathonController.renderHackathon);
router.get('/hackinnovates', (req, res) => res.redirect(301, '/hackathon'));

// Public APIs
router.get('/api/hackathon/public', hackathonController.getPublicCampaignApi);
router.post('/api/hackathon/register', hackathonController.registerLimiter, hackathonController.registerTeamApi);

// Internal Admin Sync API (protected by x-cms-sync-key)
router.post('/api/hackathon/internal/send-invite', hackathonController.sendInviteInternalApi);

module.exports = router;
