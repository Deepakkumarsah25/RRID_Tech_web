/**
 * pageRoutes.js
 * Routing for Home, About, Projects, and all 7 Dedicated Service pages.
 */

const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const serviceController = require('../controllers/serviceController');
const industryController = require('../controllers/industryController');
const technologyController = require('../controllers/technologyController');
const insightsController = require('../controllers/insightsController');
const careerController = require('../controllers/careerController');
const projectController = require('../controllers/projectController');

// Home page route
router.get('/', homeController.renderHome);

// About Us page route
router.get('/about', aboutController.renderAbout);

// Services page routes
router.get('/services', serviceController.renderServices);
router.get('/services/:slug', serviceController.renderServiceDetail);
router.get('/service', (req, res) => res.redirect(301, '/services'));

// Industries page routes
router.get('/industries', industryController.renderIndustries);
router.get('/industries/:slug', industryController.renderIndustryDetail);
router.get('/industry', (req, res) => res.redirect(301, '/industries'));

// Technologies & Engineering Documentation routes
router.get('/technologies', technologyController.renderTechnologies);
router.get('/technologies/:slug', technologyController.renderTechnologyDetail);
router.get('/technology', (req, res) => res.redirect(301, '/technologies'));

// Insights routes (Event & Gallery + Technology & Blog)
router.get('/insights/event-gallery', insightsController.renderEventGallery);
router.get('/insights/event-gallery/:slug', insightsController.renderEventDetail);
router.get('/insights/technology-blog', insightsController.renderTechnologyBlog);
router.get('/insights/technology-blog/:slug', insightsController.renderBlogDetail);
router.get('/insights/gallery', (req, res) => res.redirect(301, '/insights/event-gallery'));
router.get('/insights/blog', (req, res) => res.redirect(301, '/insights/technology-blog'));

// Careers routes (Join Team, Current Openings, Internship Programs, HackInnovates & APIs)
router.get('/careers', (req, res) => res.redirect(301, '/careers/current-openings'));
router.get('/careers/join-team', careerController.renderJoinTeam);
router.get('/careers/current-openings', careerController.renderOpeningsList);
router.get('/careers/current-openings/:slug', careerController.renderOpeningDetail);
router.get('/careers/internship-programs', careerController.renderInternshipsList);
router.get('/careers/internship-programs/:slug', careerController.renderInternshipDetail);
router.get('/careers/hackinnovates', careerController.renderHackInnovates);
router.get('/hackinnovates', (req, res) => res.redirect(301, '/careers/hackinnovates'));
router.post('/api/careers/apply', careerController.submitApplicationApi);
router.post('/api/careers/hackinnovates', careerController.submitHackInnovatesApi);

// Projects page routes
router.get('/projects', projectController.renderProjects);
router.get('/project', (req, res) => res.redirect(301, '/projects'));

// Technical Support route redirect to Contact Consultation
router.get(['/technical-support', '/technical-support/'], (req, res) => res.redirect('/contact'));

module.exports = router;
