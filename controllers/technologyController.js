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
        return res.redirect(`/technologies#${match.technology.slug}`);
    }
};

module.exports = technologyController;
