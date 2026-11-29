/**
 * scripts/seedDatabase.js
 * Seeds all website data (Inquiries, Projects, Site Settings, About & Home content)
 * into MongoDB Atlas.
 */

require('dotenv').config();
const path = require('path');
const fs = require('fs');
const { connectDB } = require('../config/db');
const mongoose = require('mongoose');

const Inquiry = require('../models/Inquiry');
const Project = require('../models/Project');
const SiteSetting = require('../models/SiteSetting');
const AboutContent = require('../models/AboutContent');
const HomeContent = require('../models/HomeContent');

// Static fallback data sources
const projectModel = require('../models/projectModel');
const siteModel = require('../models/siteModel');
const aboutModel = require('../models/aboutModel');
const homeModel = require('../models/homeModel');

async function seed() {
    console.log('🚀 Starting MongoDB Data Seeding Process...');
    await connectDB();

    // 1. Seed Inquiries from inquiries.json
    console.log('\n--- 1. Seeding Inquiries ---');
    const inquiriesFile = path.join(__dirname, '..', 'inquiries.json');
    if (fs.existsSync(inquiriesFile)) {
        try {
            const raw = fs.readFileSync(inquiriesFile, 'utf8');
            const list = JSON.parse(raw);
            let count = 0;
            for (const item of list) {
                const existing = await Inquiry.findOne({ id: item.id });
                if (!existing) {
                    await Inquiry.create({
                        id: item.id,
                        name: item.name,
                        email: item.email,
                        phone: item.phone,
                        service: item.service,
                        message: item.message,
                        createdAt: item.createdAt ? new Date(item.createdAt) : new Date()
                    });
                    count++;
                }
            }
            console.log(`✅ Inquiries seeded: ${count} new inserted (${list.length} total in JSON)`);
        } catch (e) {
            console.error('Error seeding inquiries:', e.message);
        }
    } else {
        console.log('ℹ️ No inquiries.json found, skipping.');
    }

    // 2. Seed Projects from projectModel.js
    console.log('\n--- 2. Seeding Projects ---');
    try {
        let projCount = 0;
        const projects = projectModel.projects || [];
        for (let i = 0; i < projects.length; i++) {
            const p = projects[i];
            await Project.findOneAndUpdate(
                { id: p.id },
                {
                    ...p,
                    order: i + 1
                },
                { upsert: true, new: true }
            );
            projCount++;
        }
        console.log(`✅ Projects seeded: ${projCount} projects updated/inserted.`);
    } catch (e) {
        console.error('Error seeding projects:', e.message);
    }

    // 3. Seed Site Settings from siteModel.js
    console.log('\n--- 3. Seeding Site Settings ---');
    try {
        await SiteSetting.findOneAndUpdate(
            {},
            {
                brand: siteModel.brand,
                contact: siteModel.contact,
                navigation: siteModel.navigation,
                socialLinks: siteModel.socialLinks,
                footer: siteModel.footer
            },
            { upsert: true, new: true }
        );
        console.log('✅ Site Settings seeded successfully.');
    } catch (e) {
        console.error('Error seeding site settings:', e.message);
    }

    // 4. Seed About Content from aboutModel.js
    console.log('\n--- 4. Seeding About Page Content ---');
    try {
        await AboutContent.findOneAndUpdate(
            {},
            { ...aboutModel },
            { upsert: true, new: true }
        );
        console.log('✅ About Page Content seeded successfully.');
    } catch (e) {
        console.error('Error seeding about content:', e.message);
    }

    // 5. Seed Home Content from homeModel.js
    console.log('\n--- 5. Seeding Home Page Content ---');
    try {
        await HomeContent.findOneAndUpdate(
            {},
            { ...homeModel },
            { upsert: true, new: true }
        );
        console.log('✅ Home Page Content seeded successfully.');
    } catch (e) {
        console.error('Error seeding home content:', e.message);
    }

    // Verify all counts
    console.log('\n===============================================');
    console.log('📊 DATABASE SUMMARY (rid_tech_web):');
    const inqCount = await Inquiry.countDocuments();
    const prjCount = await Project.countDocuments();
    const siteCount = await SiteSetting.countDocuments();
    const abtCount = await AboutContent.countDocuments();
    const hmCount = await HomeContent.countDocuments();

    console.log(` • Inquiries: ${inqCount}`);
    console.log(` • Projects: ${prjCount}`);
    console.log(` • Site Settings: ${siteCount}`);
    console.log(` • About Content: ${abtCount}`);
    console.log(` • Home Content: ${hmCount}`);
    console.log('===============================================\n');

    await mongoose.disconnect();
    console.log('🎉 Seeding completed and database connection closed.');
}

if (require.main === module) {
    seed().catch(err => {
        console.error('❌ Seeding process failed:', err);
        process.exit(1);
    });
}

module.exports = seed;
