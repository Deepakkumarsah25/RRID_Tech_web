/**
 * homeController.js
 * Controller for rendering the Home page with MongoDB Atlas CMS data.
 */

const HomeContent = require('../models/HomeContent');
const siteModel = require('../models/siteModel');
const homeModel = require('../models/homeModel');
const cmsStore = require('../models/cmsStore');

const homeController = {
    renderHome: async (req, res) => {
        let home = { ...homeModel };
        try {
            home = await cmsStore.getSection('home');
            const dbHome = await HomeContent.findOne({}).lean();
            if (dbHome) {
                home = { ...home, ...dbHome };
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
