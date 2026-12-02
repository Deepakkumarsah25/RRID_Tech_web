const siteModel = require('../models/siteModel');
const careerModel = require('../models/careerModel');
const cmsStore = require('../models/cmsStore');
const { sendHackInnovateConfirmationEmail } = require('../utils/hackEmailService');

function isCareerSectionEnabled(data, key) {
    const vis = (data && data.visibility) || {};
    return vis[key] !== false;
}

const careerController = {
    renderJoinTeam: async (req, res) => {
        const data = await cmsStore.getSection('careers');
        if (!isCareerSectionEnabled(data, 'joinTeam')) {
            return res.status(404).render('404', {
                page: 'careers',
                pageTitle: 'Section Unavailable | RID Tech',
                site: siteModel,
                path: req.originalUrl
            });
        }
        res.render('career-join', {
            page: 'careers',
            pageTitle: 'Join Our Team | Careers at RID Tech Pvt Ltd',
            site: siteModel,
            joinData: data.joinTeam,
            overviewStats: data.overviewStats
        });
    },

    renderOpeningsList: async (req, res) => {
        const data = await cmsStore.getSection('careers');
        if (!isCareerSectionEnabled(data, 'currentOpenings')) {
            return res.status(404).render('404', {
                page: 'careers',
                pageTitle: 'Section Unavailable | RID Tech',
                site: siteModel,
                path: req.originalUrl
            });
        }
        res.render('career-list', {
            page: 'careers',
            pageTitle: 'Current Job Openings | Careers at RID Tech Pvt Ltd',
            site: siteModel,
            kind: 'opening',
            heroTitle: 'Current Openings',
            heroSubtitle: 'Explore active engineering, design, AI, and digital growth roles across our Indrapuri, Bhopal studio and hybrid teams.',
            overviewEyebrow: 'WE ARE HIRING • RID TECH PVT. LTD.',
            overviewHeadline: 'Open Engineering & Digital Roles Built for Ownership & Growth',
            overviewLead: 'Click any open position below to inspect the exact required technical skills, daily responsibilities, and submit your application directly.',
            overviewSublead: 'Our team works on high-impact web, mobile, SaaS, and enterprise client systems with transparent 2-week agile delivery sprints.',
            overviewStats: data.overviewStats,
            items: data.openings,
            baseHref: '/careers/current-openings',
            ctaLabel: 'View Skills & Apply'
        });
    },

    renderOpeningDetail: async (req, res) => {
        const data = await cmsStore.getSection('careers');
        const clean = String(req.params.slug || '').toLowerCase().trim();
        const item = (data.openings || []).find((i) => i.slug === clean) || null;
        if (!item) {
            return res.redirect('/careers/current-openings');
        }
        res.render('career-detail', {
            page: 'careers',
            pageTitle: `${item.title} | Current Openings at RID Tech`,
            site: siteModel,
            kind: 'opening',
            item: item,
            backHref: '/careers/current-openings',
            backLabel: 'Back to Current Openings'
        });
    },

    renderInternshipsList: async (req, res) => {
        const data = await cmsStore.getSection('careers');
        if (!isCareerSectionEnabled(data, 'internships')) {
            return res.status(404).render('404', {
                page: 'careers',
                pageTitle: 'Section Unavailable | RID Tech',
                site: siteModel,
                path: req.originalUrl
            });
        }
        res.render('career-list', {
            page: 'careers',
            pageTitle: 'Internship Programs | Careers at RID Tech Pvt Ltd',
            site: siteModel,
            kind: 'internship',
            heroTitle: 'Internship Programs',
            heroSubtitle: 'Hands-on training and live project mentorship in web, mobile, backend, UI/UX design, Python/AI, and digital marketing.',
            overviewEyebrow: 'STUDENT & FRESHER MENTORSHIP • RID TECH PVT. LTD.',
            overviewHeadline: 'Practical Software Internships Guided Directly by Architects',
            overviewLead: 'No prior industry work experience is required—bring solid fundamentals and eagerness to learn while shipping real production tasks.',
            overviewSublead: 'Select an internship track below to read required foundation skills, learning outcomes, and submit your application without experience fields.',
            overviewStats: data.overviewStats,
            items: data.internships,
            baseHref: '/careers/internship-programs',
            ctaLabel: 'View Skills & Apply'
        });
    },

    renderInternshipDetail: async (req, res) => {
        const data = await cmsStore.getSection('careers');
        const clean = String(req.params.slug || '').toLowerCase().trim();
        const item = (data.internships || []).find((i) => i.slug === clean) || null;
        if (!item) {
            return res.redirect('/careers/internship-programs');
        }
        res.render('career-detail', {
            page: 'careers',
            pageTitle: `${item.title} | Internship Programs at RID Tech`,
            site: siteModel,
            kind: 'internship',
            item: item,
            backHref: '/careers/internship-programs',
            backLabel: 'Back to Internship Programs'
        });
    },

    submitApplicationApi: async (req, res) => {
        try {
            const result = await careerModel.saveApplication(req.body);
            return res.status(result.success ? 200 : 400).json(result);
        } catch (err) {
            console.error('Error submitting career application:', err);
            return res.status(500).json({ success: false, message: 'Server error saving your application. Please try again.' });
        }
    },

    renderHackInnovates: async (req, res) => {
        const data = await cmsStore.getSection('careers');
        res.render('career-hackinnovates', {
            page: 'careers',
            pageTitle: 'HackInnovate | Team Registration & Problem Statements - RID Tech',
            site: siteModel,
            hackData: data.hackInnovates,
            overviewStats: data.overviewStats
        });
    },

    submitHackInnovatesApi: async (req, res) => {
        try {
            const result = await careerModel.saveHackInnovates(req.body);
            if (result.success) {
                const b = req.body || {};
                const mailResult = await sendHackInnovateConfirmationEmail({
                    teamId: result.registrationId,
                    teamName: b.teamName,
                    leaderName: b.leaderName,
                    leaderEmail: b.leaderEmail,
                    leaderMobile: b.leaderPhone,
                    leaderRollNo: b.leaderRollNo,
                    institute: b.college || '-',
                    selectedIdea: b.selectedIdea || '',
                    teamSize: 3,
                    members: [
                        { name: b.member2Name, rollNo: b.member2RollNo },
                        { name: b.member3Name, rollNo: b.member3RollNo }
                    ].filter((m) => m.name)
                });
                if (mailResult.sent) {
                    result.emailSent = true;
                    result.message += ' Confirmation email sent to ' + String(b.leaderEmail || '').trim() + '.';
                }
            }
            return res.status(result.success ? 200 : 400).json(result);
        } catch (err) {
            console.error('Error submitting HackInnovates registration:', err);
            return res.status(500).json({ success: false, message: 'Server error processing HackInnovates registration.' });
        }
    }
};

module.exports = careerController;
