/**
 * serviceController.js
 * Controller for rendering the dedicated /services overview and /services/:slug detail pages.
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
        });
    }
};

module.exports = serviceController;
