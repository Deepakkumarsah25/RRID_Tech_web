/**
 * serviceController.js
<<<<<<< HEAD
 * Controller for rendering the dedicated /services page.
 */

const siteModel = require('../models/siteModel');
const serviceModel = require('../models/serviceModel');

const serviceController = {
    renderServices: (req, res) => {
        res.render('services', {
            page: 'services',
            pageTitle: 'Our Services | RID Tech Pvt Ltd - Software Engineering & Digital Solutions',
            site: siteModel,
            servicesData: serviceModel
        });
    },

    renderServiceDetail: (req, res) => {
        const match = serviceModel.findBySlug(req.params.slug);
        if (!match) {
            return res.redirect('/services');
        }
        res.render('service-detail', {
            page: 'services',
            pageTitle: `${match.service.title} | RID Tech Pvt Ltd Services`,
            site: siteModel,
            category: match.category,
            service: match.service,
            overviewStats: serviceModel.overviewStats
=======
 * Controller for rendering each of the 7 dedicated Service pages with deep-linked sub-services.
 */

const serviceModel = require('../models/serviceModel');
const siteModel = require('../models/siteModel');

const serviceController = {
    renderService: (req, res, next) => {
        const slug = req.params.slug;
        const service = serviceModel.getServiceBySlug(slug);

        if (!service) {
            return next();
        }

        res.render('service', {
            page: 'services',
            pageTitle: `${service.title} | RID Tech Pvt Ltd`,
            site: siteModel,
            service: service,
            allServices: serviceModel.getAllServices()
>>>>>>> 6605a2556d2c8d6bbb10cec3325c1ebedb7990a1
        });
    }
};

module.exports = serviceController;
