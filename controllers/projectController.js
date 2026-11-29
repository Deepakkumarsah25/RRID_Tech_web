/**
 * projectController.js
 * Controller for rendering the Projects & Portfolio page with MongoDB Atlas data.
 */

const Project = require('../models/Project');
const siteModel = require('../models/siteModel');
const projectModel = require('../models/projectModel');

const projectController = {
    renderProjects: async (req, res) => {
        let portfolio = projectModel;
        try {
            const dbProjects = await Project.find({}).sort({ order: 1 }).lean();
            if (dbProjects && dbProjects.length > 0) {
                portfolio = {
                    categories: projectModel.categories,
                    projects: dbProjects
                };
            }
        } catch (e) {
            console.warn('Falling back to static projectModel:', e.message);
        }

        res.render('projects', {
            page: 'projects',
            pageTitle: 'Our Featured Projects & Products | RID Tech Pvt Ltd',
            site: siteModel,
            portfolio: portfolio
        });
    }
};

module.exports = projectController;
