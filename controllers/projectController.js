const Project = require('../models/Project');
const siteModel = require('../models/siteModel');
const projectModel = require('../models/projectModel');
const cmsStore = require('../models/cmsStore');

const projectController = {
    renderProjects: async (req, res) => {
        let portfolio = await cmsStore.getSection('projects');
        try {
            const dbProjects = await Project.find({}).sort({ order: 1 }).lean();
            if (dbProjects && dbProjects.length > 0) {
                const staticList = portfolio.projects || projectModel.projects || [];
                const staticById = new Map(staticList.map(p => [p.id, p]));
                const staticByTitle = new Map(staticList.map(p => [(p.title || '').toLowerCase(), p]));
                const mergedProjects = dbProjects.map((p, idx) => {
                    const fallback =
                        staticById.get(p.id) ||
                        staticByTitle.get((p.title || '').toLowerCase()) ||
                        staticList[idx];
                    return {
                        ...(fallback || {}),
                        ...p,
                        highlights: (p.highlights && p.highlights.length)
                            ? p.highlights
                            : (fallback && fallback.highlights ? fallback.highlights : undefined)
                    };
                });
                portfolio = {
                    ...portfolio,
                    categories: portfolio.categories || projectModel.categories,
                    projects: mergedProjects
                };
            }
        } catch (e) {
            console.warn('Falling back to CMS/static projectModel:', e.message);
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
