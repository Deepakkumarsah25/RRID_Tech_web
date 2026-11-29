/**
 * aboutController.js
 * Controller for rendering the About Us page with MongoDB Atlas data.
 */

const AboutContent = require('../models/AboutContent');
const siteModel = require('../models/siteModel');
const aboutModel = require('../models/aboutModel');

const aboutController = {
    renderAbout: async (req, res) => {
        let about = { ...aboutModel };
        try {
            const dbAbout = await AboutContent.findOne({}).lean();
            if (dbAbout) {
                about = { 
                    ...aboutModel, 
                    ...dbAbout,
                    videoShowcase: {
                        ...aboutModel.videoShowcase,
                        ...(dbAbout.videoShowcase || {})
                    }
                };
            }
        } catch (e) {
            console.warn('Falling back to static aboutModel:', e.message);
        }

        res.render('about', {
            page: 'about',
            pageTitle: 'About Us | RID Tech - Engineering Excellence & Digital Solutions',
            site: siteModel,
            about: about
        });
    }
};

module.exports = aboutController;
