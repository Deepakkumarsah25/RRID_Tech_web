/**
 * server.js
 * Main entry point for RID Tech MVC Node.js Application.
 */

require('dotenv').config();
const express = require('express');
const path = require('path');
const { connectDB, getStatus } = require('./config/db');

const pageRoutes = require('./routes/pageRoutes');
const contactRoutes = require('./routes/contactRoutes');
const hackathonRoutes = require('./routes/hackathonRoutes');
const legalRoutes = require('./routes/legalRoutes');
const siteModel = require('./models/siteModel');
const cmsStore = require('./models/cmsStore');

// Initialize MongoDB Connection
connectDB();

const app = express();
const DEFAULT_PORT = process.env.PORT || 3005;

// Set EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets from public/ and assets/
app.use(express.static(path.join(__dirname, 'public')));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Body parser middleware for forms and JSON (supports base64 resume uploads up to 10MB payload)
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.json({ limit: '10mb' }));

// API health endpoint showing MongoDB connection status
app.get('/api/health', (req, res) => {
    res.json({
        status: 'online',
        uptime: process.uptime(),
        database: getStatus(),
        timestamp: new Date().toISOString()
    });
});

// Cache refresh trigger from Admin Panel
app.post('/api/cms/refresh', (req, res) => {
    const syncKey = process.env.CMS_SYNC_KEY || 'ridtech-cms-sync-2026';
    if (req.headers['x-cms-key'] !== syncKey) {
        return res.status(403).json({ success: false, message: 'Invalid CMS sync key.' });
    }
    cmsStore.invalidateCache();
    return res.json({ success: true, message: 'Live website CMS cache refreshed.' });
});

// Inject dynamic Navbar & Footer from CMS on all rendered pages
app.use(async (req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.includes('.')) {
        return next();
    }
    try {
        const [cmsNavbar, cmsFooter, cmsAbout, cmsServices, cmsInsights, cmsCareers] = await Promise.all([
            cmsStore.getSection('navbar'),
            cmsStore.getSection('footer'),
            cmsStore.getSection('about'),
            cmsStore.getSection('services'),
            cmsStore.getSection('insights'),
            cmsStore.getSection('careers')
        ]);
        res.locals.cmsNavbar = cmsNavbar;
        res.locals.cmsFooter = cmsFooter;
        res.locals.cmsAboutVisibility = (cmsAbout && cmsAbout.visibility) || {};
        res.locals.cmsServicesVisibility = (cmsServices && cmsServices.visibility) || {};
        res.locals.cmsInsightsVisibility = (cmsInsights && cmsInsights.visibility) || {};
        res.locals.cmsCareersVisibility = (cmsCareers && cmsCareers.visibility) || {
            joinTeam: true,
            currentOpenings: true,
            internships: true,
            hackInnovates: true
        };
    } catch (e) {
        // Fallback to static defaults
    }
    next();
});

// Mount application routes
app.use('/', hackathonRoutes);
app.use('/', pageRoutes);
app.use('/', contactRoutes);
app.use('/', legalRoutes);

// 404 Not Found Handler
app.use((req, res) => {
    res.status(404).render('404', {
        page: '404',
        pageTitle: 'Page Not Found | RID Tech',
        site: siteModel,
        path: req.originalUrl
    });
});

// Start Server with auto-fallback if port is busy
function startServer(port) {
    const server = app.listen(port, () => {
        console.log(`===============================================`);
        console.log(`🚀 RID Tech MVC Server running on: http://localhost:${port}`);
        console.log(`📂 Environment: Node.js with Express & EJS`);
        console.log(`🍃 Database Status: ${getStatus().isConnected ? 'CONNECTED' : 'CONNECTING'}`);
        console.log(`===============================================`);
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            const nextPort = Number(port) + 1;
            console.warn(`⚠️ Port ${port} is already in use. Retrying automatically on http://localhost:${nextPort}...`);
            startServer(nextPort);
        } else {
            console.error('Server error:', err);
        }
    });
}

// Start Server if run directly
if (require.main === module) {
    startServer(DEFAULT_PORT);
}

module.exports = app;
