/**
 * insightsModel.js
 * Structured data for Insights -> Event & Gallery and Technology & Blog pages.
 */

const insightsModel = {
    overviewStats: [
        { number: '150+', label: 'Software Projects Shipped' },
        { number: '99.8%', label: 'Client Satisfaction SLA' },
        { number: '50+', label: 'Dedicated Tech Architects' },
        { number: '24/7', label: 'Continuous Enterprise Support' }
    ],

    eventGallery: {
        heroTitle: 'Event & Gallery',
        heroSubtitle: 'Studio moments, product launch highlights, engineering sprint sessions, and milestone captures from RID Tech Pvt. Ltd.',
        videoSrc: '/assets/videos/eventGallery.mp4',
        overview: {
            eyebrow: 'STUDIO CULTURE & MILESTONES • RID TECH PVT. LTD.',
            headline: 'Inside Our Bhopal Engineering Studio, Launches & Collaborative Culture',
            lead: 'As a specialized software engineering studio, RID TECH PVT LTD pairs transparent agile execution with strong client partnerships across India and globally.',
            sublead: 'Explore real moments from our development center in Indrapuri, Bhopal, MP—spanning sprint architecture sessions, portal launches, device testing, and engineering leadership.'
        },
        items: [
            {
                slug: 'bhopal-engineering-studio-showcase',
                tag: 'Studio Life',
                date: 'Bhopal Studio',
                title: 'Indrapuri Studio & Engineering Workspace',
                shortDesc: 'Highlights from our Bhopal development center where designers, architects, and full-stack engineers collaborate daily.',
                coverImage: '/assets/images/about-hero-engineers.jpg',
                lead: 'Operating from Indrapuri, Bhopal, RID Tech Pvt. Ltd. brings product architects, full-stack developers, UI/UX designers, and QA engineers together under one collaborative studio roof.',
                story: [
                    'Our daily studio workflow centers on transparent problem-solving—whiteboarding database schemas, reviewing responsive prototypes side by side, and shipping tested builds every two-week sprint.',
                    'Below are real photographs from inside our Bhopal development hub, workspace zones, and engineering team.'
                ],
                highlights: [
                    'Dedicated full-stack & mobile collaboration pods',
                    'Live client demo stations for staging reviews',
                    'Structured 2-week agile delivery workflow'
                ],
                galleryImages: [
                    { src: '/assets/images/about-hero-engineers.jpg', caption: 'Lead Engineers Reviewing Code & Architecture' },
                    { src: '/assets/images/image-2.jpg', caption: 'Collaborative Development & Planning Desk' },
                    { src: '/assets/images/projects-hero-user.jpg', caption: 'Bhopal Studio Product Review Session' },
                    { src: '/assets/images/user_devices.jpg', caption: 'Cross-Device Testing & Staging Lab' },
                    { src: '/assets/images/project-ridtech.png', caption: 'RID Tech Pvt. Ltd. Digital Studio Showcase' }
                ]
            },
            {
                slug: 'sprint-planning-and-architecture-reviews',
                tag: 'Team Sprints',
                date: 'Engineering Meet',
                title: 'Sprint Planning & Architecture Workshop',
                shortDesc: 'Cross-functional architecture sessions mapping workflows, API contracts, and clean release milestones.',
                coverImage: '/assets/images/image-2.jpg',
                lead: 'Before writing production code, our engineering leads map core user journeys, security boundaries, and database structures cleanly across teams.',
                story: [
                    'Each sprint workshop brings frontend, backend, mobile, and QA specialists into one briefing room to align on deliverables, edge cases, and performance targets.',
                    'Explore moments from our Bhopal planning sessions and collaborative engineering reviews below.'
                ],
                highlights: [
                    'Schema & API contract reviews prior to sprint execution',
                    'Shared UI component guidelines across web and mobile',
                    'Clear stakeholder milestone checklists'
                ],
                galleryImages: [
                    { src: '/assets/images/image-2.jpg', caption: 'Software Engineering Team Pairing & Planning' },
                    { src: '/assets/images/about-hero-engineers.jpg', caption: 'Architecture Briefing & Code Walkthrough' },
                    { src: '/assets/images/projects-hero-devices.png', caption: 'UI Component & Device Matrix Alignment' },
                    { src: '/assets/images/team-deepak-kumar.jpg', caption: 'Technical Strategy & Delivery Leadership' }
                ]
            },
            {
                slug: 'enterprise-portal-launch-milestones',
                tag: 'Product Launch',
                date: 'Shipped Work',
                title: 'Enterprise & Public Portal Launches',
                shortDesc: 'Snapshots celebrating completed corporate portals, media platforms, and high-availability web deployments.',
                coverImage: '/assets/images/PanMyVisas.png',
                lead: 'From travel advisory portals and B2B service platforms to national media websites, our teams build clean web interfaces engineered for real traffic.',
                story: [
                    'Every launched platform undergoes cross-browser responsive verification, SSL hardening, and search-ready structure before production sign-off.',
                    'Browse visual showcases from featured client portal launches below.'
                ],
                highlights: [
                    'Responsive multi-device desktop & mobile layouts',
                    'Role-based admin dashboards & structured data backends',
                    'Fast first-paint rendering across modern browsers'
                ],
                galleryImages: [
                    { src: '/assets/images/PanMyVisas.png', caption: 'Plan My Visas Multi-Device Portal' },
                    { src: '/assets/images/Business-Website.png', caption: 'Corporate Service Portal Showcase' },
                    { src: '/assets/images/National-Media.png', caption: 'Digital Media & Publishing Platform' },
                    { src: '/assets/images/project-ridtech.png', caption: 'RID Tech Studio Web Platform' },
                    { src: '/assets/images/project-danamil-web.png', caption: 'Danamil B2B Web Interface' }
                ]
            },
            {
                slug: 'mobile-app-and-device-testing-lab',
                tag: 'Mobile Showcase',
                date: 'QA & Releases',
                title: 'Mobile App Releases & Device Testing',
                shortDesc: 'Native and cross-platform Android and iOS launches verified across real handsets and screen densities.',
                coverImage: '/assets/images/project-vipparty-app.png',
                lead: 'Our mobile engineering group builds smooth Android and iOS experiences paired with dedicated real-device compatibility checks.',
                story: [
                    'From membership and field apps to campaign companion experiences, each build is verified across screen sizes, push alerts, and low-bandwidth scenarios.',
                    'See screenshots and device highlights from our mobile application releases below.'
                ],
                highlights: [
                    'Flutter & React Native shared code architecture',
                    'Biometric, OTP & encrypted session workflows',
                    'Verified layout alignment across phones and tablets'
                ],
                galleryImages: [
                    { src: '/assets/images/project-vipparty-app.png', caption: 'VIP Party Mobile App Experience' },
                    { src: '/assets/images/project-vks-app.png', caption: 'VKS Native Android & iOS Interface' },
                    { src: '/assets/images/projects-devices-clean.png', caption: 'Cross-Device Responsive Suite' },
                    { src: '/assets/images/projects-hero-devices.png', caption: 'Desktop & Mobile Engineering Showcase' }
                ]
            },
            {
                slug: 'd2c-and-ecommerce-brand-showcases',
                tag: 'Retail Launches',
                date: 'Brand Builds',
                title: 'D2C Storefronts & Retail Brand Launches',
                shortDesc: 'Custom online stores crafted for fast product discovery, curated brand storytelling, and reliable checkouts.',
                coverImage: '/assets/images/Resharugs.png',
                lead: 'We design conversion-focused digital storefronts that reflect each brand’s tactile craftsmanship while keeping navigation effortless on mobile.',
                story: [
                    'Our retail builds combine clean attribute filtering, crisp photography frames, GST-ready billing, and automated order status workflows.',
                    'Explore highlights from our ecommerce and digital catalog deployments.'
                ],
                highlights: [
                    'Custom product catalog & collection UX',
                    'Trusted gateway checkout & shipment sync',
                    'Mobile-first speed optimization'
                ],
                galleryImages: [
                    { src: '/assets/images/Resharugs.png', caption: 'Resha Rugs Storefront Showcase' },
                    { src: '/assets/images/Treeco.png', caption: 'Treeco Digital Platform Launch' },
                    { src: '/assets/images/Coppercrafts.png', caption: 'Coppercrafts E-Commerce Build' },
                    { src: '/assets/images/Freshofresh.webp', caption: 'Freshofresh Retail Web Store' },
                    { src: '/assets/images/Studyfi.webp', caption: 'Studyfi Digital Learning Platform' }
                ]
            },
            {
                slug: 'leadership-and-engineering-team-moments',
                tag: 'Our People',
                date: 'Studio Team',
                title: 'Leadership, Architects & Studio Moments',
                shortDesc: 'Meet the engineering leaders and product builders driving RID Tech’s client deliveries and technical excellence.',
                coverImage: '/assets/images/projects-hero-user.jpg',
                lead: 'Great software is built by focused, accountable engineers who communicate openly with founders and business stakeholders.',
                story: [
                    'Our Bhopal studio leadership mentors multidisciplinary builders across UI/UX, React, Node.js, Python, Flutter, and cloud operations.',
                    'Explore portraits and workspace moments of the people behind RID Tech Pvt. Ltd.'
                ],
                highlights: [
                    'Hands-on architectural leadership from Bhopal HQ',
                    'Mentorship-driven engineering culture',
                    'Direct communication with client stakeholders'
                ],
                galleryImages: [
                    { src: '/assets/images/team-anil-sangam.jpg', caption: 'Engineering Leadership — RID Tech' },
                    { src: '/assets/images/team-deepak-kumar.jpg', caption: 'Technical Strategy & Delivery' },
                    { src: '/assets/images/team-pooja-dhakad.jpg', caption: 'Product & Engineering Operations' },
                    { src: '/assets/images/projects-hero-user.jpg', caption: 'Client & Studio Experience' },
                    { src: '/assets/images/user_devices.jpg', caption: 'Multi-Device Workspace Testing' }
                ]
            }
        ]
    },

    technologyBlog: {
        heroTitle: 'Technology & Blog',
        heroSubtitle: 'Architecture walkthroughs, engineering deep dives, AI workflow demos, and technical video briefings from RID Tech Pvt. Ltd.',
        videoSrc: '/assets/videos/technologyvideo.mp4',
        overview: {
            eyebrow: 'ENGINEERING BLOG & VIDEO BRIEFINGS • RID TECH PVT. LTD.',
            headline: 'Architecture Notes, AI Demos & Real Production Engineering Insights',
            lead: 'Every platform we build relies on clean codebases, thoughtful database design, and verifiable quality assurance across real user workflows.',
            sublead: 'Watch step-by-step video walkthroughs and engineering notes from our Bhopal architects covering full-stack web, mobile, cloud, AI automation, and QA.'
        },
        items: [
            {
                slug: 'scalable-full-stack-web-architecture',
                tag: 'Web Architecture',
                duration: 'Tech Walkthrough',
                title: 'Architecting High-Performance Full-Stack Web Platforms',
                shortDesc: 'How we structure Express, Node.js, React, and PostgreSQL/MongoDB layers for sub-second load speed and maintainability.',
                coverImage: '/assets/images/blog-fullstack-arch.svg',
                videoSrc: '/assets/videos/technologyvideo.mp4',
                lead: 'Building resilient business portals requires clean separation between routing, domain models, caching, and UI components from day one.',
                keyTakeaways: [
                    'Clean MVC separation with modular Express controllers and reusable views',
                    'Non-blocking asset optimization and lean JavaScript hydration',
                    'Zero-downtime deployment patterns and structured error handling'
                ]
            },
            {
                slug: 'inside-rid-tech-engineering-studio',
                tag: 'Studio Engineering',
                duration: 'Studio Feature',
                title: 'Inside Our 2-Week Agile Delivery & Code Quality Loop',
                shortDesc: 'A look at how our Bhopal architects move projects from requirement blueprinting and Figma previews to production launches.',
                coverImage: '/assets/images/blog-agile-delivery.jpg',
                videoSrc: '/assets/videos/engineers-studio.mp4',
                lead: 'Predictable software delivery relies on short feedback loops, interactive staging previews, and peer-reviewed pull requests before every release.',
                keyTakeaways: [
                    'Interactive prototypes validated with stakeholders before heavy build cycles',
                    'Staging links shared every sprint for real-device testing',
                    'Clean repository ownership and handover runbooks included'
                ]
            },
            {
                slug: 'enterprise-software-and-ai-workflows',
                tag: 'AI & Automation',
                duration: 'Solution Briefing',
                title: 'Practical AI Assistants & Workflow Automation for Businesses',
                shortDesc: 'Integrating smart intake bots, automated notifications, and structured backend pipelines into real business operations.',
                coverImage: '/assets/images/blog-ai-automation.jpg',
                videoSrc: '/assets/videos/servicevideo.mp4',
                lead: 'Rather than standalone chatbots, practical business automation connects LLM intelligence directly to your CRM, support desk, and approval flows.',
                keyTakeaways: [
                    'Guardrailed prompt schemas preventing malformed downstream records',
                    'Event-driven alerts across email, dashboards, and messaging APIs',
                    'Human-in-the-loop audit trails for reliable operational oversight'
                ]
            },
            {
                slug: 'sector-specific-digital-platforms',
                tag: 'Industry Tech',
                duration: 'Domain Deep Dive',
                title: 'Designing Industry-Specific Software vs Generic Templates',
                shortDesc: 'Why healthcare clinics, ed-tech academies, retail brands, and agri operations need custom domain data models.',
                coverImage: '/assets/images/blog-industry-software.jpg',
                videoSrc: '/assets/videos/industryvideo.mp4',
                lead: 'Off-the-shelf templates break down when your staff needs custom roles, multi-branch permissions, regional UX clarity, or GST billing rules.',
                keyTakeaways: [
                    'Tailored RBAC permissions for distinct staff and customer roles',
                    'Offline-resilient sync flows for field teams and campus portals',
                    'Domain-aligned reporting dashboards built for non-technical leaders'
                ]
            },
            {
                slug: 'product-engineering-zero-to-production',
                tag: 'Product Engineering',
                duration: 'Architecture Film',
                title: 'From Vision to Scalable Multi-Tenant SaaS & Mobile Apps',
                shortDesc: 'Patterns we use for multi-tenant isolation, Flutter cross-platform fluidity, and reliable cloud APIs.',
                coverImage: '/assets/images/blog-saas-mobile.svg',
                videoSrc: '/assets/videos/video.mp4',
                lead: 'Launching a scalable SaaS or mobile product requires clean multi-tenant boundaries, token security, and battery-friendly API contracts.',
                keyTakeaways: [
                    'Shared Flutter & React Native components preserving 60fps gestures',
                    'JWT & biometric authentication with safe session refresh mechanics',
                    'Modular APIs engineered to support future mobile and web clients alike'
                ]
            },
            {
                slug: 'release-qa-and-client-launch-highlights',
                tag: 'QA & Releases',
                duration: 'Studio Reel',
                title: 'Cross-Browser QA, Security Hardening & Launch Readiness',
                shortDesc: 'Our pre-release verification checklist covering viewport alignment, input sanitization, database indexing, and uptime.',
                coverImage: '/assets/images/blog-qa-security.svg',
                videoSrc: '/assets/videos/eventGallery.mp4',
                lead: 'Shipping fast only works when backed by strict QA across desktop, tablet, and smartphone viewports alongside database query tuning.',
                keyTakeaways: [
                    'Parameterized queries and strict validation across every API endpoint',
                    'Automated viewport and horizontal-overflow checks prior to launch',
                    'Monitored health checks and 24/7 post-launch SLA coverage'
                ]
            }
        ]
    }
};

insightsModel.findEventBySlug = function (slug) {
    var clean = String(slug || '').toLowerCase().trim();
    return insightsModel.eventGallery.items.find(function (it) { return it.slug === clean; }) || null;
};

insightsModel.findBlogBySlug = function (slug) {
    var clean = String(slug || '').toLowerCase().trim();
    return insightsModel.technologyBlog.items.find(function (it) { return it.slug === clean; }) || null;
};

module.exports = insightsModel;
