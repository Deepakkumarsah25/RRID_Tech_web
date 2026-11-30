const siteModel = require('../models/siteModel');
const industryModel = require('../models/industryModel');

const industryController = {
    renderIndustries: (req, res) => {
        res.render('industries', {
            page: 'industries',
            pageTitle: 'Industries We Serve | RID Tech Pvt Ltd - Sector Software Solutions',
            site: siteModel,
            industriesData: industryModel
        });
    },

    renderIndustryDetail: (req, res) => {
        const match = industryModel.findBySlug(req.params.slug);
        if (!match) {
            return res.redirect('/industries');
        }
        res.render('industry-detail', {
            page: 'industries',
            pageTitle: `${match.industry.title} Solutions | RID Tech Pvt Ltd`,
            site: siteModel,
            category: match.category,
            industry: match.industry,
            overviewStats: industryModel.overviewStats
        });
    }
};

module.exports = industryController;
