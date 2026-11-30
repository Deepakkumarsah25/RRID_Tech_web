const siteModel = require('../models/siteModel');
const insightsModel = require('../models/insightsModel');

const insightsController = {
    renderEventGallery: (req, res) => {
        res.render('event-gallery', {
            page: 'insights',
            pageTitle: 'Event & Gallery | RID Tech Pvt Ltd Insights',
            site: siteModel,
            gallery: insightsModel.eventGallery,
            overviewStats: insightsModel.overviewStats
        });
    },

    renderEventDetail: (req, res) => {
        const eventItem = insightsModel.findEventBySlug(req.params.slug);
        if (!eventItem) {
            return res.redirect('/insights/event-gallery');
        }
        res.render('event-detail', {
            page: 'insights',
            pageTitle: `${eventItem.title} | RID Tech Event & Gallery`,
            site: siteModel,
            event: eventItem,
            allEvents: insightsModel.eventGallery.items
        });
    },

    renderTechnologyBlog: (req, res) => {
        res.render('technology-blog', {
            page: 'insights',
            pageTitle: 'Technology & Blog | RID Tech Pvt Ltd Insights',
            site: siteModel,
            blogData: insightsModel.technologyBlog,
            overviewStats: insightsModel.overviewStats
        });
    },

    renderBlogDetail: (req, res) => {
        const blogItem = insightsModel.findBlogBySlug(req.params.slug);
        if (!blogItem) {
            return res.redirect('/insights/technology-blog');
        }
        res.render('blog-detail', {
            page: 'insights',
            pageTitle: `${blogItem.title} | RID Tech Technology & Blog`,
            site: siteModel,
            blog: blogItem,
            allBlogs: insightsModel.technologyBlog.items
        });
    }
};

module.exports = insightsController;
