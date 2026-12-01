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
const siteModel = require('./models/siteModel');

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

// Mount application routes
app.use('/', hackathonRoutes);
app.use('/', pageRoutes);
app.use('/', contactRoutes);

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
