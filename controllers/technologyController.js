const siteModel = require('../models/siteModel');
const technologyModel = require('../models/technologyModel');

const technologyController = {
    renderTechnologies: (req, res) => {
        res.render('technologies', {
            page: 'technologies',
            pageTitle: 'Technologies & Engineering Documentation | RID Tech Pvt Ltd',
            site: siteModel,
            techData: technologyModel
        });
    },

    renderTechnologyDetail: (req, res) => {
        const match = technologyModel.findBySlug(req.params.slug);
        if (!match) {
            return res.redirect('/technologies');
        }
        res.render('technology-detail', {
            page: 'technologies',
            pageTitle: `${match.technology.title} Documentation | RID Tech Pvt Ltd`,
            site: siteModel,
            category: match.category,
            technology: match.technology,
            overviewStats: technologyModel.overviewStats
        });
    }
};

module.exports = technologyController;
