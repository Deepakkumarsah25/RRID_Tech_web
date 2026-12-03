const siteModel = require('../models/siteModel');
const cmsStore = require('../models/cmsStore');

const serviceController = {
    renderServices: async (req, res) => {
        const servicesData = await cmsStore.getSection('services');
        res.render('services', {
            page: 'services',
            pageTitle: 'Our Services | RID Tech Pvt Ltd - Software Engineering & Digital Solutions',
            site: siteModel,
            servicesData: servicesData
        });
    },

    renderServiceDetail: async (req, res) => {
        const servicesData = await cmsStore.getSection('services');
        const match = cmsStore.findItemBySlug(servicesData.categories, req.params.slug, 'service');
        if (!match) {
            return res.redirect('/services');
        }
        const vis = (servicesData && servicesData.visibility) || {};
        if (match.category && vis[match.category.id] === false) {
            return res.redirect('/services');
        }
        res.render('service-detail', {
            page: 'services',
            pageTitle: `${match.service.title} | RID Tech Pvt Ltd Services`,
            site: siteModel,
            category: match.category,
            service: match.service,
            heroVideoUrl: servicesData.heroVideoUrl || '/assets/videos/servicevideo.mp4',
            overviewStats: servicesData.overviewStats
        });
    }
};

module.exports = serviceController;
