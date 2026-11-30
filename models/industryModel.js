/**
 * industryModel.js
 * Structured industry catalog and 9-card detail modules for /industries and /industries/:slug.
 */

function makeCards(list) {
    return list.map(function (c, i) {
        return {
            num: (i + 1 < 10 ? '0' : '') + (i + 1),
            icon: c[0],
            title: c[1],
            desc: c[2],
            spec: c[3],
            tag: c[4]
        };
    });
}

const industryModel = {
    hero: {
        title: 'Industry-Focused Software Engineering & Digital Platforms',
        subtitle: 'Custom web portals, mobile apps, workflow automation, and resilient cloud backends tailored around your sector’s exact operational needs.'
    },

    overview: {
        eyebrow: 'SECTOR ENGINEERING PRACTICE • RID TECH PVT. LTD.',
        headline: 'Purpose-Built Digital Systems Aligned With Your Industry',
        lead: 'Every industry operates on distinct workflows, user expectations, and operational constraints. RID TECH PVT LTD architects bespoke software tailored cleanly around your sector rather than forcing generic templates.',
        sublead: 'Operating from our development center in Indrapuri, Bhopal, MP, our engineers partner with healthcare clinics, educators, retail brands, finance teams, agri-businesses, and growing enterprises.'
    },

    overviewStats: [
        { number: '150+', label: 'Software Projects Shipped' },
        { number: '99.8%', label: 'Client Satisfaction SLA' },
        { number: '50+', label: 'Dedicated Tech Architects' },
        { number: '24/7', label: 'Continuous Enterprise Support' }
    ],

    categories: [
        {
            id: 'core-sectors',
            index: '01',
            eyebrow: '01 / CORE SECTORS',
            title: 'Core Sectors',
            subtitle: 'Digital care coordination, modern learning platforms, and conversion-focused retail commerce engineered for everyday reliability.',
            theme: 'light',
            columnsDesktop: 3,
            items: [
                {
                    slug: 'healthcare',
                    icon: 'heartPulse',
                    title: 'Healthcare',
                    desc: 'Compliant digital portals, patient scheduling, digital records workflows, and care coordination applications.',
                    tags: ['Patient Portals', 'Appointment Flows', 'Role-Based Access'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/industries/healthcare',
                    contactHref: '/contact?service=Healthcare%20Software%20%26%20Portals#query-form',
                    cards: makeCards([
                        ['heartPulse', 'Patient Registration & Intake Portals', 'Clean web and mobile onboarding capturing patient history, consent forms, and visit preferences smoothly.', 'Digital Intake', 'Access'],
                        ['smartphone', 'Appointment & Doctor Slot Booking', 'Real-time calendar scheduling across doctors, clinics, and time slots with automated confirmation alerts.', 'Live Scheduling', 'Booking'],
                        ['layers', 'Doctor & Clinic Admin Dashboards', 'Unified staff panels displaying daily OPD queues, patient visits, and follow-up schedules in one view.', 'Clinical Console', 'Operations'],
                        ['database', 'Structured Patient Record Management', 'Organized digital visit summaries, prescriptions, and lab upload repositories with fast patient lookup.', 'Record Vault', 'Data'],
                        ['shield', 'Role-Based Access & Data Privacy', 'Strict permission separation between receptionists, practitioners, lab teams, and clinic administrators.', 'RBAC Security', 'Privacy'],
                        ['bot', 'Automated Appointment & Follow-Up Reminders', 'Scheduled WhatsApp, SMS, and email notifications reducing missed visits and improving continuity of care.', 'Patient Alerts', 'Automation'],
                        ['globe', 'Teleconsultation & Video Visit Support', 'Integrated virtual consultation workflows with pre-visit intake notes and post-visit summary sharing.', 'Remote Visits', 'Telehealth'],
                        ['server', 'Clinic Billing & Invoice Tracking', 'Transparent consultation invoicing, service line items, and downloadable digital payment receipts.', 'Billing Engine', 'Finance'],
                        ['checkSquare', 'Cross-Device & Uptime Verification', 'Tested across clinic desktops, tablets, and patient phones with monitored cloud hosting SLAs.', 'Verified Reliability', 'Quality']
                    ])
                },
                {
                    slug: 'education',
                    icon: 'graduationCap',
                    title: 'Education',
                    desc: 'E-learning portals, all-India test series engines, LMS workflows, and campus management platforms.',
                    tags: ['LMS & Courses', 'Test Series', 'Student Dashboards'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/industries/education',
                    contactHref: '/contact?service=Education%20%26%20LMS%20Platform%20Development#query-form',
                    cards: makeCards([
                        ['graduationCap', 'Structured Course & LMS Portals', 'Organize video lessons, study notes, and batch modules inside an intuitive student learning portal.', 'Modular LMS', 'Learning'],
                        ['checkSquare', 'Online Exam & Test Series Engine', 'Timed assessments, question banks, instant scorecards, and detailed rank analytics for competitive exams.', 'Timed Exams', 'Assessment'],
                        ['smartphone', 'Student & Parent Mobile Companion Apps', 'Dedicated Android and iOS learning apps supporting notifications, schedules, and offline study downloads.', 'Mobile Study', 'Mobile'],
                        ['users', 'Faculty & Batch Management Panels', 'Manage cohorts, attendance tracking, syllabus progress, and faculty schedules cleanly across institutes.', 'Campus Ops', 'Admin UI'],
                        ['trendingUp', 'Student Progress & Score Analytics', 'Visual performance charts tracking topic accuracy, completion rates, and cohort benchmarks.', 'Insight Dashboards', 'Analytics'],
                        ['shoppingBag', 'Course Enrollment & Fee Checkout', 'Integrated online admissions, batch fees, coupon rules, and automated enrollment activation.', 'Fee Collection', 'Commerce'],
                        ['bot', 'Automated Doubt & Query Routing', 'Structured ticket and Q&A flows connecting learners quickly with mentors and academic coordinators.', 'Mentor Desk', 'Support'],
                        ['shield', 'Protected Content & Session Security', 'Controlled account access preventing concurrent unauthorized logins and safeguarding paid course materials.', 'Access Guard', 'Security'],
                        ['cloud', 'High-Concurrency Exam Scaling', 'Load-tested infrastructure handling simultaneous test submissions cleanly during peak exam windows.', 'Peak Readiness', 'Cloud']
                    ])
                },
                {
                    slug: 'ecommerce-retail',
                    icon: 'shoppingBag',
                    title: 'E-commerce & Retail',
                    desc: 'High-conversion online storefronts, catalog engines, seamless checkout flows, and inventory automation.',
                    tags: ['D2C Storefronts', 'Cart & Payments', 'Order Tracking'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/industries/ecommerce-retail',
                    contactHref: '/contact?service=E-Commerce%20%26%20Retail%20Storefront#query-form',
                    cards: makeCards([
                        ['shoppingBag', 'Conversion-Focused Storefront UI', 'Fast product browsing, variant selectors, lookbooks, and sticky add-to-cart flows built to convert.', 'High Conversion', 'Storefront'],
                        ['code', 'Fast Category & Attribute Filtering', 'Instant search and multi-facet filtering by price, size, collection, and stock availability.', 'Smart Catalog', 'Discovery'],
                        ['shield', 'Trusted Payment Gateway Checkouts', 'Integrated UPI, cards, netbanking, and COD flows with verified webhook order confirmation.', 'Verified Checkout', 'Payments'],
                        ['layers', 'Inventory & Multi-Variant Control', 'Real-time SKU stock tracking across warehouses, colorways, sizes, and low-stock alert thresholds.', 'SKU Inventory', 'Stock Ops'],
                        ['megaphone', 'Coupons, Bundles & Flash Promotions', 'Flexible promotional rule engines supporting cart discounts, festival campaigns, and referral codes.', 'Promo Rules', 'Growth'],
                        ['smartphone', 'Shopper Account & Live Order Tracking', 'Self-serve customer dashboards displaying order timelines, downloadable GST invoices, and return requests.', 'Order Portal', 'CX'],
                        ['plug', 'Logistics & Shipping Partner Sync', 'Automated airway bill generation, courier rate lookups, and real-time shipment status updates.', 'Courier Sync', 'Logistics'],
                        ['trendingUp', 'Mobile Shopping Speed & Core Vitals', 'Image compression and streamlined asset delivery built for smooth 4G mobile shopping experiences.', 'Sub-Second UI', 'Performance'],
                        ['database', 'Sales & Repeat Buyer Analytics', 'Merchandising reports showing top SKUs, average order value trends, and category revenue splits.', 'Retail Insights', 'Analytics']
                    ])
                }
            ]
        },
        {
            id: 'commercial-enterprise',
            index: '02',
            eyebrow: '02 / COMMERCIAL & ENTERPRISE',
            title: 'Commercial & Enterprise',
            subtitle: 'Secure finance dashboards, practical agricultural field technology, and scalable multi-team enterprise automation.',
            theme: 'slate',
            columnsDesktop: 3,
            items: [
                {
                    slug: 'finance-business',
                    icon: 'landmark',
                    title: 'Finance & Business',
                    desc: 'Automated billing systems, financial reporting dashboards, client portals, and secure operational suites.',
                    tags: ['Invoicing & Billing', 'Executive Reports', 'Audit Trails'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/industries/finance-business',
                    contactHref: '/contact?service=Finance%20%26%20Business%20Software#query-form',
                    cards: makeCards([
                        ['landmark', 'Automated Invoicing & Tax Billing', 'Generate compliant bills, recurring retainers, and payment reminders with zero spreadsheet errors.', 'Auto Billing', 'Accounting'],
                        ['trendingUp', 'Real-Time P&L & Cashflow Dashboards', 'Track collections, pending receivables, department expenses, and revenue trends clearly.', 'Executive KPIs', 'Analytics'],
                        ['shield', 'Multi-Tier Approval & Access Controls', 'Maker-checker approval workflows protecting sensitive ledger updates, payouts, and vendor changes.', 'Approval Matrix', 'Security'],
                        ['database', 'Immutable Financial Audit Logs', 'Record who edited or approved every transaction with searchable timestamps and exportable trails.', 'Audit History', 'Governance'],
                        ['users', 'Client Onboarding & KYC Workbenches', 'Structured document collection, status tracking, and verification checklists for corporate clients.', 'Client KYC', 'Onboarding'],
                        ['plug', 'Payment & Accounting Export APIs', 'Clean CSV, Tally/ERP exports, and payment gateway reconciliation syncing daily settlements.', 'Ledger Sync', 'Integration'],
                        ['bot', 'Automated Payment Due Reminders', 'Scheduled invoice follow-ups across email and messaging channels reducing payment turnaround time.', 'Collections Bot', 'Automation'],
                        ['layers', 'Contract & Renewal Management', 'Track service agreements, renewal dates, and milestone billing stages across active accounts.', 'Contract Desk', 'Operations'],
                        ['server', 'Encrypted Cloud Backups & Uptime', 'Daily automated database snapshots and monitored infrastructure protecting business continuity.', 'Data Safety', 'Reliability']
                    ])
                },
                {
                    slug: 'agriculture',
                    icon: 'sprout',
                    title: 'Agriculture',
                    desc: 'Field mobility apps, farmer onboarding portals, supply chain tracking, and mandi/trade digital tools.',
                    tags: ['Field Apps', 'Supply Tracking', 'Rural Mobile UX'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/industries/agriculture',
                    contactHref: '/contact?service=Agriculture%20Digital%20Platform#query-form',
                    cards: makeCards([
                        ['sprout', 'Farmer & Producer Directory Portals', 'Digital profiles capturing farm acreage, crop cycles, regional clusters, and verified contact records.', 'Grower Registry', 'Registry'],
                        ['smartphone', 'Offline-Capable Field Agent Apps', 'Lightweight mobile apps letting field coordinators log inspections and data even on low networks.', 'Offline Field UX', 'Mobility'],
                        ['globe', 'Multilingual Regional Accessibility', 'Simple, icon-led interfaces supporting Hindi and regional clarity for easy everyday adoption.', 'Regional UX', 'Inclusion'],
                        ['layers', 'Procurement & Batch Lot Tracking', 'Track harvest intake, weighing slips, quality grades, and dispatch batches from collection to warehouse.', 'Lot Traceability', 'Supply Chain'],
                        ['shoppingBag', 'Agri-Input & Produce Order Portals', 'Connect dealers, FPOs, and buyers with structured catalog pricing and seasonal stock visibility.', 'Agri Commerce', 'Trade'],
                        ['megaphone', 'Crop Advisory & Weather Alerts', 'Timely broadcast notifications sharing sowing schedules, market rates, and pest advisories.', 'Farmer Alerts', 'Engagement'],
                        ['landmark', 'Procurement Payout & Ledger Slips', 'Transparent settlement summaries and digital receipts for produce deliveries and input credits.', 'Payout Slips', 'Settlements'],
                        ['trendingUp', 'Regional Procurement & Yield Dashboards', 'Area-wise harvest volumes, center performance, and seasonal supply charts for agri managers.', 'Supply Analytics', 'Insights'],
                        ['cloud', 'Scalable Backend Sync & Cloud Storage', 'Reliable API architecture keeping field tablet syncs and central dashboards aligned accurately.', 'Field Sync API', 'Cloud']
                    ])
                },
                {
                    slug: 'enterprise-solutions',
                    icon: 'layers',
                    title: 'Enterprise Solutions',
                    desc: 'Cross-department workflow automation, legacy modernization, unified APIs, and resilient cloud architecture.',
                    tags: ['ERP Workflows', 'System Integration', 'Scale & Security'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/industries/enterprise-solutions',
                    contactHref: '/contact?service=Enterprise%20Custom%20Software%20Development#query-form',
                    cards: makeCards([
                        ['building', 'Cross-Department Unified Workspaces', 'Replace fragmented spreadsheets with cohesive platforms spanning sales, operations, inventory, and HR.', 'Unified ERP', 'Enterprise'],
                        ['plug', 'Legacy System & Third-Party API Bridges', 'Connect existing internal software cleanly to modern dashboards, CRM tools, and cloud services.', 'API Middleware', 'Integration'],
                        ['layers', 'Multi-Branch Hierarchy & Permissions', 'Configure regional branches, franchise units, and department managers under fine-grained RBAC rules.', 'Multi-Branch', 'Governance'],
                        ['bot', 'End-to-End Business Process Automation', 'Automate repetitive approvals, document generation, task handoffs, and daily SLA escalations.', 'Workflow Engine', 'Automation'],
                        ['cpu', 'Custom Analytics & Executive BI', 'Consolidate live operational KPIs into clean leadership scorecards with drill-down exports.', 'BI Reporting', 'Intelligence'],
                        ['cloud', 'High-Availability Cloud Architecture', 'Containerized services, load balancing, and environment isolation built for continuous uptime.', 'HA Infrastructure', 'Cloud'],
                        ['shield', 'Enterprise Security & Access Hardening', 'Token authentication, encrypted data channels, input validation, and structured security reviews.', 'Defense Layers', 'Security'],
                        ['code', 'Full Codebase & Technical Documentation', 'Maintainable TypeScript/Node/React engineering backed by runbooks and clean Git ownership.', 'Clean Handover', 'Engineering'],
                        ['headphones', 'Dedicated Architecture & SLA Support', 'Long-term maintenance, performance tuning, and priority engineering assistance as teams scale.', 'Enterprise SLA', 'Support']
                    ])
                }
            ]
        }
    ]
};

// Enrich every industry and its 9 cards with Overview copy, verified preview mockups, and interactive filter groups.
(function enrichIndustriesAndCards() {
    var categoryImagePools = {
        'core-sectors': [
            '/assets/images/PanMyVisas.png',
            '/assets/images/Studyfi.webp',
            '/assets/images/Resharugs.png',
            '/assets/images/Business-Website.png',
            '/assets/images/Freshofresh.webp',
            '/assets/images/project-vipparty-app.png',
            '/assets/images/Colorwhale.png',
            '/assets/images/Coppercrafts.png',
            '/assets/images/projects-devices-clean.png'
        ],
        'commercial-enterprise': [
            '/assets/images/National-Media.png',
            '/assets/images/Treeco.png',
            '/assets/images/Nature.webp',
            '/assets/images/Selection-India.png',
            '/assets/images/about-hero-engineers.jpg',
            '/assets/images/projects-hero-devices.png',
            '/assets/images/project-ridtech.png',
            '/assets/images/project-danamil-web.png',
            '/assets/images/Vijaya-Packaging.webp'
        ]
    };

    var industryPreviewImages = {
        'healthcare': '/assets/images/projects-devices-clean.png',
        'education': '/assets/images/Studyfi.webp',
        'ecommerce-retail': '/assets/images/Resharugs.png',
        'finance-business': '/assets/images/Business-Website.png',
        'agriculture': '/assets/images/Nature.webp',
        'enterprise-solutions': '/assets/images/National-Media.png'
    };

    var filterLabels = ['Sector Experience & UX', 'Core Workflows & Data', 'Security, Scale & Ops'];

    industryModel.categories.forEach(function (cat) {
        var pool = categoryImagePools[cat.id] || categoryImagePools['core-sectors'];

        cat.items.forEach(function (item, iIdx) {
            item.previewImage = industryPreviewImages[item.slug] || pool[iIdx % pool.length];
            item.filterGroups = filterLabels;

            item.overview = {
                eyebrow: (cat.title + ' • RID TECH PVT. LTD.').toUpperCase(),
                headline: item.title + ' Digital Systems Built Around Real Operations',
                lead: 'As a specialized engineering studio, RID TECH PVT LTD builds ' + item.title + ' software tailored around how your teams, customers, and stakeholders work every day.',
                sublead: 'Operating from our development hub in Indrapuri, Bhopal, MP, our architects deliver dependable 2-week sprints, documented IP ownership, and long-term operational support.'
            };

            item.cards.forEach(function (card, cIdx) {
                if (!card.image) {
                    card.image = pool[(cIdx + iIdx * 2) % pool.length];
                }
                if (!card.filterGroup) {
                    card.filterGroup = filterLabels[Math.min(2, Math.floor(cIdx / 3))];
                }
            });
        });
    });
})();

industryModel.findBySlug = function (slug) {
    var clean = String(slug || '').toLowerCase().trim();
    for (var i = 0; i < industryModel.categories.length; i++) {
        var cat = industryModel.categories[i];
        for (var j = 0; j < cat.items.length; j++) {
            if (cat.items[j].slug === clean) {
                return { category: cat, industry: cat.items[j] };
            }
        }
    }
    return null;
};

module.exports = industryModel;
