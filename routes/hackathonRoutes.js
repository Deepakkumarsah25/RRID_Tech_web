/**
 * routes/hackathonRoutes.js
 * Routes for Public Hackathon Campaign (/hackathon), Registration API, and Admin Panel.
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

// Admin Auth Routes
router.get('/hackathon/admin/login', hackathonController.renderAdminLogin);
router.post('/hackathon/admin/login', hackathonController.loginLimiter, hackathonController.handleAdminLogin);
router.post('/hackathon/admin/logout', hackathonController.handleAdminLogout);

// Admin Dashboard & Protected APIs
router.get('/hackathon/admin', hackathonController.requireAdminPage, hackathonController.renderAdminDashboard);
router.get('/api/hackathon/admin/registrations', hackathonController.requireAdminApi, hackathonController.getAdminRegistrationsApi);
router.get('/api/hackathon/admin/registrations/export', hackathonController.requireAdminApi, hackathonController.exportRegistrationsCsv);
router.patch('/api/hackathon/admin/registrations/:teamId', hackathonController.requireAdminApi, hackathonController.updateRegistrationStatusApi);
router.put('/api/hackathon/admin/campaign', hackathonController.requireAdminApi, hackathonController.updateCampaignApi);

module.exports = router;
