const siteModel = require('../models/siteModel');
const cmsStore = require('../models/cmsStore');

const insightsController = {
    renderEventGallery: async (req, res) => {
        const data = await cmsStore.getSection('insights');
        const insightsVis = (data && data.visibility) || {};
        if (insightsVis.eventGallery === false) {
            return res.redirect(insightsVis.technologyBlog !== false ? '/insights/technology-blog' : '/');
        }
        res.render('event-gallery', {
            page: 'insights',
            pageTitle: 'Event & Gallery | RID Tech Pvt Ltd Insights',
            site: siteModel,
            gallery: data.eventGallery,
            overviewStats: data.overviewStats,
            insightsVis
        });
    },

    renderEventDetail: async (req, res) => {
        const data = await cmsStore.getSection('insights');
        const insightsVis = (data && data.visibility) || {};
        if (insightsVis.eventGallery === false) {
            return res.redirect(insightsVis.technologyBlog !== false ? '/insights/technology-blog' : '/');
        }
        const clean = String(req.params.slug || '').toLowerCase().trim();
        const eventItem = (data.eventGallery.items || []).find((i) => i.slug === clean) || null;
        if (!eventItem) {
            return res.redirect('/insights/event-gallery');
        }
        res.render('event-detail', {
            page: 'insights',
            pageTitle: `${eventItem.title} | RID Tech Event & Gallery`,
            site: siteModel,
            event: eventItem,
            allEvents: data.eventGallery.items
        });
    },

    renderTechnologyBlog: async (req, res) => {
        const data = await cmsStore.getSection('insights');
        const insightsVis = (data && data.visibility) || {};
        if (insightsVis.technologyBlog === false) {
            return res.redirect(insightsVis.eventGallery !== false ? '/insights/event-gallery' : '/');
        }
        res.render('technology-blog', {
            page: 'insights',
            pageTitle: 'Technology & Blog | RID Tech Pvt Ltd Insights',
            site: siteModel,
            blogData: data.technologyBlog,
            overviewStats: data.overviewStats,
            insightsVis
        });
    },

    renderBlogDetail: async (req, res) => {
        const data = await cmsStore.getSection('insights');
        const insightsVis = (data && data.visibility) || {};
        if (insightsVis.technologyBlog === false) {
            return res.redirect(insightsVis.eventGallery !== false ? '/insights/event-gallery' : '/');
        }
        const clean = String(req.params.slug || '').toLowerCase().trim();
        const blogItem = (data.technologyBlog.items || []).find((i) => i.slug === clean) || null;
        if (!blogItem) {
            return res.redirect('/insights/technology-blog');
        }
        res.render('blog-detail', {
            page: 'insights',
            pageTitle: `${blogItem.title} | RID Tech Technology & Blog`,
            site: siteModel,
            blog: blogItem,
            allBlogs: data.technologyBlog.items
        });
    }
};

module.exports = insightsController;
