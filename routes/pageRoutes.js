/**
 * pageRoutes.js
 * Routing for Home, About, Projects, and all 7 Dedicated Service pages.
 */

const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const projectController = require('../controllers/projectController');
const serviceController = require('../controllers/serviceController');

// Home page route
router.get('/', homeController.renderHome);

// About Us page route
router.get('/about', aboutController.renderAbout);

// Projects page routes
router.get('/projects', projectController.renderProjects);
router.get('/project', (req, res) => res.redirect(301, '/projects'));

// Dedicated Service pages (all 7 services)
router.get('/services', (req, res) => res.redirect('/services/website-development'));
router.get('/services/:slug', serviceController.renderService);

// Legacy service URLs mapped cleanly to the new Service pages
router.get(['/shopify-website-development-company', '/shopify-website-development-company/'], (req, res) => res.redirect(301, '/services/custom-ecommerce#shopify'));
router.get(['/e-commerce', '/e-commerce/'], (req, res) => res.redirect(301, '/services/custom-ecommerce'));
router.get(['/app-development', '/app-development/'], (req, res) => res.redirect(301, '/services/mobile-app-development'));
router.get(['/seo-service-provider', '/seo-service-provider/'], (req, res) => res.redirect(301, '/services/digital-marketing#seo-services'));
router.get(['/social-media-marketing', '/social-media-marketing/'], (req, res) => res.redirect(301, '/services/digital-marketing#social-media'));
router.get(['/erp-crm-development', '/erp-crm-development/'], (req, res) => res.redirect(301, '/services/erp-crm-systems'));
router.get(['/ai-consultancy', '/ai-consultancy/'], (req, res) => res.redirect(301, '/services/ai-consultancy'));
router.get(['/game-development', '/game-development/'], (req, res) => res.redirect(301, '/services/game-development'));

// Technical Support route redirect to Contact Consultation
router.get(['/technical-support', '/technical-support/'], (req, res) => res.redirect('/contact'));

module.exports = router;
