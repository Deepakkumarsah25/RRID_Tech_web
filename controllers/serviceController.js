/**
 * serviceController.js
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
        });
    }
};

module.exports = serviceController;
