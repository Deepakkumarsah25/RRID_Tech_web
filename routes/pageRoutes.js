/**
 * pageRoutes.js
 * Routing for Home, About, and Projects pages.
 */

const express = require('express');
const router = express.Router();

const homeController = require('../controllers/homeController');
const aboutController = require('../controllers/aboutController');
const projectController = require('../controllers/projectController');

// Home page route
router.get('/', homeController.renderHome);

// About Us page route
router.get('/about', aboutController.renderAbout);

// Projects page routes
router.get('/projects', projectController.renderProjects);
router.get('/project', (req, res) => res.redirect(301, '/projects'));

// Technical Support route redirect to Contact Consultation
router.get(['/technical-support', '/technical-support/'], (req, res) => res.redirect('/contact'));

module.exports = router;
