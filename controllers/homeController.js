/**
 * homeController.js
 * Controller for rendering the Home page with MongoDB Atlas data.
 */

const HomeContent = require('../models/HomeContent');
const siteModel = require('../models/siteModel');
const homeModel = require('../models/homeModel');

const homeController = {
    renderHome: async (req, res) => {
        let home = { ...homeModel };
        try {
            const dbHome = await HomeContent.findOne({}).lean();
            if (dbHome) {
                home = { ...homeModel, ...dbHome };
            }
        } catch (e) {
            console.warn('Falling back to static homeModel:', e.message);
        }

        res.render('home', {
            page: 'home',
            pageTitle: 'RID Tech - Software Engineering & Digital Growth Studio',
            site: siteModel,
            home: home
        });
    }
};

module.exports = homeController;
