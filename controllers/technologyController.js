const siteModel = require('../models/siteModel');
const cmsStore = require('../models/cmsStore');

const technologyController = {
    renderTechnologies: async (req, res) => {
        const techData = await cmsStore.getSection('technologies');
        res.render('technologies', {
            page: 'technologies',
            pageTitle: 'Technologies & Engineering Documentation | RID Tech Pvt Ltd',
            site: siteModel,
            techData: techData
        });
    },

    renderTechnologyDetail: async (req, res) => {
        const techData = await cmsStore.getSection('technologies');
        const match = cmsStore.findItemBySlug(techData.categories, req.params.slug, 'technology');
        if (!match) {
            return res.redirect('/technologies');
        }
        return res.redirect(`/technologies#${match.technology.slug}`);
    }
};

module.exports = technologyController;
