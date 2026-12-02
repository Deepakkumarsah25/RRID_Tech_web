/**
 * careerModel.js
 * Structured Careers data (Join Team, Current Openings, Internship Programs)
 * and persistent application handler (MongoDB Inquiry + local career_applications.json backup).
 */

const fs = require('fs');
const path = require('path');
const Inquiry = require('./Inquiry');

const applicationsFilePath = path.join(__dirname, '..', 'career_applications.json');
const resumesDir = path.join(__dirname, '..', 'uploads', 'resumes');
const MAX_RESUME_BYTES = 5 * 1024 * 1024;
let cachedApplications = [];

try {
    if (fs.existsSync(applicationsFilePath)) {
        cachedApplications = JSON.parse(fs.readFileSync(applicationsFilePath, 'utf8'));
    }
} catch (err) {
    console.error('Error loading career_applications.json:', err.message);
    cachedApplications = [];
}

const careerModel = {
    visibility: {
        joinTeam: true,
        currentOpenings: true,
        internships: true,
        hackInnovates: true
    },

    overviewStats: [
        { number: '150+', label: 'Software Projects Shipped' },
        { number: '99.8%', label: 'Client Satisfaction SLA' },
        { number: '50+', label: 'Dedicated Tech Architects' },
        { number: '24/7', label: 'Continuous Enterprise Support' }
    ],

    joinTeam: {
        eyebrow: 'CAREERS AT RID TECH • JOIN OUR TEAM',
        headline: 'Build Production Software With Our Indrapuri, Bhopal Engineering Team',
        lead: 'Whether you specialize in full-stack JavaScript, mobile apps, UI/UX design, AI workflows, or cloud operations, submit your profile to collaborate directly with senior architects.',
        tracks: [
            'Full-Stack Web Engineering (React / Next.js / Node.js)',
            'Mobile App Development (Flutter / React Native)',
            'UI/UX Design & Prototyping (Figma)',
            'Python, AI & Business Automation',
            'Cloud Architecture, APIs & DevOps',
            'Digital Marketing & SEO Strategy'
        ],
        experienceLevels: [
            'Fresher (0 - 1 Year)',
            'Junior (1 - 2 Years)',
            'Mid-Level (2 - 4 Years)',
            'Senior / Lead (4+ Years)'
        ]
    },

    openings: [
        {
            slug: 'full-stack-nodejs-react-developer',
            badge: 'Full-Time',
            department: 'Product Engineering',
            location: 'Bhopal / Hybrid',
            experience: '1 - 3 Years',
            icon: 'code',
            previewImage: '/assets/images/PanMyVisas.png',
            title: 'Full-Stack Node.js & React Developer',
            shortDesc: 'Build scalable web portals, role-based dashboards, REST APIs, and responsive frontend experiences.',
            about: 'You will architect and deliver end-to-end production web applications using Node.js, Express, MongoDB/PostgreSQL, and modern React/Next.js interfaces alongside our core engineering leads.',
            requiredSkills: [
                'Strong proficiency in JavaScript (ES6+), HTML5, and modern CSS3',
                'Hands-on experience building REST APIs with Node.js and Express.js',
                'Component architecture experience with React or Next.js',
                'Working knowledge of MongoDB or PostgreSQL schemas and indexing',
                'Git version control, clean debugging, and responsive cross-browser QA'
            ],
            responsibilities: [
                'Develop responsive client portals, admin panels, and API endpoints',
                'Collaborate with UI/UX designers to implement pixel-accurate interfaces',
                'Write modular, maintainable code during 2-week agile sprints',
                'Participate in staging reviews and production deployment checks'
            ],
            tags: ['React & Next.js', 'Node.js & Express', 'MongoDB / SQL']
        },
        {
            slug: 'mobile-app-developer-flutter-react-native',
            badge: 'Full-Time',
            department: 'Mobile Engineering',
            location: 'Bhopal / Remote',
            experience: '1 - 3 Years',
            icon: 'smartphone',
            previewImage: '/assets/images/project-vipparty-app.png',
            title: 'Mobile App Developer (Flutter / React Native)',
            shortDesc: 'Ship smooth 60fps Android & iOS applications with offline caching, push notifications, and secure REST APIs.',
            about: 'Join our mobile pod to craft consumer, enterprise, and field-force apps for Android and iOS using unified cross-platform architectures.',
            requiredSkills: [
                'Proven experience in Flutter (Dart) or React Native',
                'State management mastery (Provider, Bloc, Riverpod, or Redux)',
                'Integration of REST APIs, push notifications (FCM), and local storage',
                'Understanding of responsive mobile layouts across screen sizes',
                'Experience preparing builds for Google Play Store and Apple App Store'
            ],
            responsibilities: [
                'Build fluid thumb-friendly mobile UI screens and navigation flows',
                'Integrate OTP/token authentication and encrypted local persistence',
                'Optimize app rendering speed, memory usage, and battery efficiency',
                'Coordinate with backend teams on low-latency JSON API payloads'
            ],
            tags: ['Flutter / Dart', 'Android & iOS', 'REST APIs']
        },
        {
            slug: 'ui-ux-designer-web-mobile',
            badge: 'Full-Time',
            department: 'Design & Experience',
            location: 'Bhopal Studio',
            experience: '1 - 2 Years',
            icon: 'palette',
            previewImage: '/assets/images/Colorwhale.png',
            title: 'UI/UX Designer (Figma & Design Systems)',
            shortDesc: 'Design crisp high-conversion web portals, interactive Figma prototypes, and scalable UI component libraries.',
            about: 'Shape the visual clarity and usability of RID Tech client products from discovery wireframes to developer-ready component systems.',
            requiredSkills: [
                'Strong portfolio demonstrating web, SaaS dashboard, or mobile app UI/UX',
                'Expert-level proficiency in Figma (Auto Layout, Variants, Interactive Prototypes)',
                'Solid grasp of visual hierarchy, typography, contrast, and spacing grids',
                'Understanding of responsive design breakpoints and accessibility basics',
                'Ability to communicate design rationale cleanly with engineers and clients'
            ],
            responsibilities: [
                'Create user flows, wireframes, and interactive clickable Figma mockups',
                'Maintain reusable design tokens, icons, and style guides',
                'Conduct visual QA reviews on staging builds alongside developers',
                'Refine UX journeys based on client and usability feedback'
            ],
            tags: ['Figma', 'Design Systems', 'Prototyping']
        },
        {
            slug: 'python-ai-automation-engineer',
            badge: 'Full-Time',
            department: 'AI & Intelligence',
            location: 'Bhopal / Hybrid',
            experience: '1 - 4 Years',
            icon: 'bot',
            previewImage: '/assets/images/National-Media.png',
            title: 'Python & AI Business Automation Engineer',
            shortDesc: 'Engineer LLM-powered workflows, intelligent intake assistants, and automated API data pipelines.',
            about: 'Build practical AI features and automation workflows that help client businesses streamline customer support, document extraction, and internal operations.',
            requiredSkills: [
                'Strong Python programming skills with FastAPI or Flask backend experience',
                'Hands-on work integrating LLM APIs, prompt schemas, and structured JSON outputs',
                'Experience with webhook automation, task queues, and third-party APIs',
                'Understanding of vector/keyword retrieval and relational/NoSQL databases',
                'Ability to build reliable fallbacks and validation guardrails'
            ],
            responsibilities: [
                'Build automated workflow engines and smart conversational assistants',
                'Connect AI processing endpoints cleanly with Node.js/web backends',
                'Implement accuracy checks, latency monitoring, and audit logging',
                'Document prompt templates and deployment runbooks'
            ],
            tags: ['Python & FastAPI', 'LLM Pipelines', 'Workflow Automation']
        },
        {
            slug: 'backend-api-cloud-devops-engineer',
            badge: 'Full-Time',
            department: 'Cloud & Infrastructure',
            location: 'Bhopal / Remote',
            experience: '2 - 4 Years',
            icon: 'cloud',
            previewImage: '/assets/images/Business-Website.png',
            title: 'Backend API & Cloud DevOps Engineer',
            shortDesc: 'Design high-throughput APIs, Dockerized deployments, CI/CD automation, and monitored Linux cloud servers.',
            about: 'Own server reliability, API throughput, security hardening, and zero-downtime deployment pipelines for multi-client production platforms.',
            requiredSkills: [
                'Production experience with Node.js/Express or Python backend services',
                'Linux server administration, Nginx reverse proxies, and SSL/DNS management',
                'Docker containerization and CI/CD pipelines (GitHub Actions)',
                'Database optimization across MongoDB / PostgreSQL and Redis caching',
                'Application security best practices (JWT, rate limiting, input sanitization)'
            ],
            responsibilities: [
                'Architect resilient microservices and database backup workflows',
                'Automate staging and production release pipelines cleanly',
                'Monitor uptime, response latency, and server resource utilization',
                'Enforce strict security checks prior to production rollouts'
            ],
            tags: ['Docker & CI/CD', 'Nginx & Linux', 'Security & DB']
        },
        {
            slug: 'digital-marketing-seo-specialist',
            badge: 'Full-Time',
            department: 'Digital Growth',
            location: 'Bhopal Studio',
            experience: '1 - 3 Years',
            icon: 'trendingUp',
            previewImage: '/assets/images/Sharp.webp',
            title: 'Digital Marketing & SEO Specialist',
            shortDesc: 'Drive organic rankings, technical SEO audits, campaign funnels, and measurable lead generation.',
            about: 'Lead search visibility and growth strategy for RID Tech and client brands through structured technical SEO, content optimization, and analytics.',
            requiredSkills: [
                'Hands-on expertise in On-Page, Off-Page, and Technical SEO audits',
                'Proficiency with Google Search Console, GA4, and keyword research suites',
                'Experience planning lead-generation campaigns across Meta & Google Ads',
                'Clear copywriting coordination with design and web development teams',
                'Monthly KPI reporting focused on organic traffic and conversions'
            ],
            responsibilities: [
                'Audit web portals for crawlability, schema markup, and speed vitals',
                'Execute keyword strategies driving qualified inbound leads',
                'Manage ad creatives, landing page A/B tests, and funnel tracking',
                'Present transparent performance insights directly to stakeholders'
            ],
            tags: ['Technical SEO', 'GA4 & Analytics', 'Growth Campaigns']
        }
    ],

    internships: [
        {
            slug: 'web-development-intern',
            badge: 'Internship',
            department: 'Frontend & Web',
            location: 'Indrapuri, Bhopal / Hybrid',
            duration: '3 - 6 Months',
            icon: 'globe',
            previewImage: '/assets/images/PanMyVisas.png',
            title: 'Web Development Intern (HTML, CSS, JS & React)',
            shortDesc: 'Learn real-world responsive layouts, modern JavaScript, and React components alongside senior engineers.',
            about: 'Designed for students and recent graduates eager to move beyond classroom exercises and build real responsive websites and web portals under direct mentorship.',
            requiredSkills: [
                'Solid understanding of HTML5 semantic tags and CSS3 Flexbox / Grid',
                'Foundational JavaScript (DOM manipulation, fetch API, ES6 basics)',
                'Basic familiarity with React components or template-based web pages',
                'Willingness to learn Git workflows and clean code formatting',
                'Strong curiosity and commitment to completing weekly coding tasks'
            ],
            learningOutcomes: [
                'Convert real Figma UI designs into clean, mobile-first layouts',
                'Build interactive navigation, forms, and API-connected components',
                'Learn cross-device testing, debugging, and Git pull request reviews',
                'Internship completion certificate & pre-placement evaluation opportunity'
            ],
            tags: ['HTML / CSS / JS', 'React Basics', 'Live Mentorship']
        },
        {
            slug: 'backend-nodejs-intern',
            badge: 'Internship',
            department: 'Backend Engineering',
            location: 'Indrapuri, Bhopal / Hybrid',
            duration: '3 - 6 Months',
            icon: 'server',
            previewImage: '/assets/images/project-ridtech.png',
            title: 'Backend & Node.js / Express Intern',
            shortDesc: 'Master server routing, REST API design, MongoDB schemas, and form/auth handling on production apps.',
            about: 'Work directly with our backend architects to learn how real Express servers, database models, and JSON endpoints power modern platforms.',
            requiredSkills: [
                'Comfort writing basic JavaScript functions, loops, and async/await',
                'Basic awareness of HTTP methods (GET, POST), JSON, and APIs',
                'Introductory knowledge of Node.js or any server/database concepts',
                'Problem-solving mindset and readiness to read documentation',
                'Laptop with local Node/Git setup ready for hands-on sessions'
            ],
            learningOutcomes: [
                'Build clean Express routes, controllers, and MVC data models',
                'Connect MongoDB collections with validation and safe error handling',
                'Test endpoints cleanly and deploy Node applications',
                'Certificate & consideration for full-time junior developer roles'
            ],
            tags: ['Node.js', 'Express & APIs', 'MongoDB']
        },
        {
            slug: 'mobile-flutter-intern',
            badge: 'Internship',
            department: 'Mobile Development',
            location: 'Indrapuri, Bhopal / Hybrid',
            duration: '3 - 6 Months',
            icon: 'smartphone',
            previewImage: '/assets/images/project-vks-app.png',
            title: 'Mobile App Development Intern (Flutter)',
            shortDesc: 'Create responsive Android & iOS screens, connect REST APIs, and test builds on real devices.',
            about: 'Gain hands-on mobile engineering training building clean multi-screen Flutter interfaces and real API integrations.',
            requiredSkills: [
                'Basic programming fundamentals in Dart, Java, JavaScript, or C++',
                'Introductory knowledge of Flutter widgets or mobile UI layouts',
                'Interest in Android/iOS ergonomics and smooth navigation patterns',
                'Ability to test and debug layouts on emulators or physical phones'
            ],
            learningOutcomes: [
                'Structure reusable Flutter UI widgets and multi-screen navigation',
                'Connect login, list, and form views cleanly to live backend APIs',
                'Understand app state management and release APK generation',
                'Mentored project showcase suitable for your developer portfolio'
            ],
            tags: ['Flutter', 'Mobile UI', 'API Sync']
        },
        {
            slug: 'ui-ux-design-intern',
            badge: 'Internship',
            department: 'UI/UX Design',
            location: 'Indrapuri, Bhopal Studio',
            duration: '2 - 4 Months',
            icon: 'palette',
            previewImage: '/assets/images/Colorwhale.png',
            title: 'UI/UX Design & Prototyping Intern',
            shortDesc: 'Practice wireframing, typography systems, and responsive Figma prototypes for real IT products.',
            about: 'Collaborate with our design & frontend team to turn product briefs into clear, modern Figma screens and design handoffs.',
            requiredSkills: [
                'Basic familiarity with Figma frames, components, and text styles',
                'Good eye for clean color contrast, spacing, and visual alignment',
                'Enthusiasm to learn web and mobile UX patterns',
                'A few academic, personal, or practice UI screens to show your style'
            ],
            learningOutcomes: [
                'Design end-to-end landing pages, SaaS cards, and mobile app screens',
                'Learn developer-ready Figma Auto Layout and asset exports',
                'Collaborate in live sprint design reviews with engineers',
                'Portfolio-grade case studies plus completion certification'
            ],
            tags: ['Figma', 'Wireframes', 'Visual Craft']
        },
        {
            slug: 'python-ai-automation-intern',
            badge: 'Internship',
            department: 'AI & Automation',
            location: 'Indrapuri, Bhopal / Hybrid',
            duration: '3 - 6 Months',
            icon: 'bot',
            previewImage: '/assets/images/Studyfi.webp',
            title: 'Python, AI & Automation Intern',
            shortDesc: 'Explore Python scripting, API automation workflows, and practical AI assistant prototypes.',
            about: 'Ideal for CS/IT students excited about Python backend scripting, automated workflows, and modern AI integration techniques.',
            requiredSkills: [
                'Foundational Python syntax (functions, dictionaries, file & JSON handling)',
                'Curiosity about APIs, automation scripts, and modern AI tools',
                'Logical problem-solving and analytical debugging ability',
                'Commitment to documented weekly sprint exercises'
            ],
            learningOutcomes: [
                'Build automated Python scripts and lightweight API microservices',
                'Experiment safely with structured prompt engineering workflows',
                'Integrate backend webhooks cleanly with real web dashboards',
                'Mentorship certificate & full-time track assessment'
            ],
            tags: ['Python', 'API Scripting', 'AI Workflows']
        },
        {
            slug: 'digital-marketing-seo-intern',
            badge: 'Internship',
            department: 'Digital Growth',
            location: 'Indrapuri, Bhopal Studio',
            duration: '2 - 4 Months',
            icon: 'megaphone',
            previewImage: '/assets/images/Freshofresh.webp',
            title: 'Digital Marketing & SEO Intern',
            shortDesc: 'Learn keyword research, technical on-page SEO, social calendars, and analytics reporting.',
            about: 'Train alongside our digital growth team running real SEO audits, content briefs, and brand outreach campaigns.',
            requiredSkills: [
                'Clear written English communication skills',
                'Basic awareness of social platforms, Google Search, and digital trends',
                'Organized spreadsheet and research mindset',
                'Interest in learning SEO tools, Google Analytics, and campaign tracking'
            ],
            learningOutcomes: [
                'Execute keyword research and on-page metadata optimization',
                'Prepare structured monthly traffic and SEO audit reports',
                'Support social media content planning for tech & retail clients',
                'Hands-on campaign exposure and completion certificate'
            ],
            tags: ['SEO Basics', 'Content & Social', 'Analytics']
        }
    ],

    findOpeningBySlug: function (slug) {
        var clean = String(slug || '').toLowerCase().trim();
        return careerModel.openings.find(function (o) { return o.slug === clean; }) || null;
    },

    findInternshipBySlug: function (slug) {
        var clean = String(slug || '').toLowerCase().trim();
        return careerModel.internships.find(function (i) { return i.slug === clean; }) || null;
    },

    saveApplication: async function (data) {
        var name = (data.name || '').trim();
        var email = (data.email || '').trim().toLowerCase();
        var phone = (data.phone || '').trim();
        var applicationType = (data.applicationType || 'join_team').trim();
        var roleTitle = (data.roleTitle || 'General Engineering Team').trim();

        if (!name || !email || !phone) {
            return {
                success: false,
                message: 'Please fill in your full name, valid email address, and phone number.'
            };
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return {
                success: false,
                message: 'Please enter a valid email address.'
            };
        }

        var detailsLines = [
            'Application Type: ' + applicationType,
            'Role / Track: ' + roleTitle
        ];
        if (applicationType !== 'internship' && data.experience) {
            detailsLines.push('Experience: ' + String(data.experience).trim());
        }
        if (data.currentCompany) {
            detailsLines.push('Current / Previous Organization: ' + String(data.currentCompany).trim());
        }
        if (data.college) {
            detailsLines.push('College / Degree: ' + String(data.college).trim());
        }
        if (data.duration) {
            detailsLines.push('Preferred Duration: ' + String(data.duration).trim());
        }
        if (data.city) {
            detailsLines.push('City: ' + String(data.city).trim());
        }
        if (data.portfolioUrl) {
            detailsLines.push('Portfolio / GitHub / LinkedIn: ' + String(data.portfolioUrl).trim());
        }

        // Enforce mandatory Resume Upload (.pdf, .doc, .docx up to 5 MB)
        var rawResumeName = String(data.resumeName || '').trim();
        var rawResumeData = String(data.resumeData || '').trim();
        if (!rawResumeName || !rawResumeData) {
            return {
                success: false,
                message: 'Resume upload is mandatory. Please attach your resume in PDF, DOC, or DOCX format.'
            };
        }
        var safeBaseName = path.basename(rawResumeName).replace(/[^a-zA-Z0-9._-]/g, '_');
        if (!/\.(pdf|doc|docx)$/i.test(safeBaseName)) {
            return {
                success: false,
                message: 'Invalid resume file format. Only PDF, DOC, and DOCX files are allowed.'
            };
        }
        var base64Payload = rawResumeData.indexOf(',') !== -1 ? rawResumeData.split(',').pop() : rawResumeData;
        var resumeBuffer = Buffer.from(base64Payload, 'base64');
        if (!resumeBuffer.length || resumeBuffer.length > MAX_RESUME_BYTES) {
            return {
                success: false,
                message: 'Resume file must be non-empty and under 5 MB.'
            };
        }

        var appId = 'APP-' + Date.now();
        var storedResumeFilename = appId + '_' + safeBaseName;
        try {
            fs.mkdirSync(resumesDir, { recursive: true });
            fs.writeFileSync(path.join(resumesDir, storedResumeFilename), resumeBuffer);
        } catch (fsErr) {
            console.error('Failed saving uploaded resume:', fsErr.message);
            return {
                success: false,
                message: 'Could not save uploaded resume on server. Please try again.'
            };
        }

        detailsLines.push('Resume Uploaded: ' + storedResumeFilename + ' (' + (resumeBuffer.length / 1024).toFixed(1) + ' KB)');
        if (data.message) {
            detailsLines.push('Candidate Note: ' + String(data.message).trim());
        }

        var appRecord = {
            id: appId,
            name: name,
            email: email,
            phone: phone,
            service: roleTitle + ' (' + applicationType + ')',
            message: detailsLines.join('\n'),
            source: 'careers_' + applicationType,
            createdAt: new Date()
        };

        var dbSaved = false;
        try {
            var doc = await Inquiry.create(appRecord);
            if (doc) dbSaved = true;
        } catch (dbErr) {
            console.warn('MongoDB career save fallback:', dbErr.message);
        }

        try {
            cachedApplications.unshift({
                ...appRecord,
                roleTitle: roleTitle,
                applicationType: applicationType,
                experience: applicationType !== 'internship' ? (data.experience || '') : undefined,
                college: data.college || undefined,
                duration: data.duration || undefined,
                city: data.city || undefined,
                portfolioUrl: data.portfolioUrl || undefined,
                resumeFile: storedResumeFilename,
                createdAt: appRecord.createdAt.toISOString()
            });
            fs.writeFileSync(applicationsFilePath, JSON.stringify(cachedApplications, null, 2), 'utf8');
        } catch (fileErr) {
            console.error('Failed to write career_applications.json:', fileErr.message);
        }

        var successMsg = applicationType === 'internship'
            ? 'Thank you, ' + name + '! Your internship application for "' + roleTitle + '" (Ref: ' + appRecord.id + ') has been submitted. Our Bhopal studio team will review and reach out shortly.'
            : 'Thank you, ' + name + '! Your application for "' + roleTitle + '" (Ref: ' + appRecord.id + ') has been received. Our hiring team will contact you soon.';

        return {
            success: true,
            applicationId: appRecord.id,
            message: successMsg,
            storage: dbSaved ? 'mongodb_atlas' : 'local_backup'
        };
    },

    hackInnovates: {
        eyebrow: 'CAREERS & INNOVATION • RID TECH HACKINNOVATE',
        headline: 'HackInnovate: Register Your 3-Member Squad & Pick Your Challenge',
        lead: 'Form a team of 1 Team Leader and 2 Team Members, choose from 20 real-world engineering & AI problem statements, review the Terms & Conditions, and submit your entry.',
        ideas: [
            { num: '01', domain: 'EdTech', title: 'Smart Campus Attendance & QR/Face Check-In', desc: 'Real-time classroom attendance tracker with instant absentee alerts and faculty reports.' },
            { num: '02', domain: 'AI & Careers', title: 'AI Career Roadmap & Skill-Gap Analyzer', desc: 'Analyze student resumes against industry job roles and generate weekly learning plans.' },
            { num: '03', domain: 'Healthcare', title: 'Multilingual Clinic Queue & Telemedicine Portal', desc: 'Doctor slot booking, live OPD token queue tracking, and digital prescription sharing.' },
            { num: '04', domain: 'AgriTech', title: 'Mandi Price Intelligence & Farmer Direct Connect', desc: 'Daily crop price insights, weather alerts, and direct buyer-farmer produce listings.' },
            { num: '05', domain: 'Smart Mobility', title: 'Real-Time Campus & City Shuttle Tracker', desc: 'Live route ETAs, crowdedness indicators, and optimal commuter stop recommendations.' },
            { num: '06', domain: 'EdTech', title: 'Adaptive AI Quiz & Competitive Exam Simulator', desc: 'Generate timed practice tests with topic accuracy analytics and instant explanations.' },
            { num: '07', domain: 'E-Commerce', title: 'Local Artisan & Regional Craft Marketplace', desc: 'Storefront connecting local creators to global buyers with transparent order tracking.' },
            { num: '08', domain: 'FinTech', title: 'Automated SME Invoice & GST Expense Assistant', desc: 'Scan receipts, track client receivables, and generate ready-to-file GST summaries.' },
            { num: '09', domain: 'Healthcare', title: 'Emergency Blood Donor & Hospital Bed Finder', desc: 'Geo-filtered urgent blood group matching and real-time ICU/bed availability lookup.' },
            { num: '10', domain: 'Civic Tech', title: 'Smart Waste Collection & Citizen Issue Reporter', desc: 'Geo-tagged civic issue ticketing, smart bin routing, and resolution SLA dashboards.' },
            { num: '11', domain: 'DevTools', title: 'Automated PR Code Reviewer & Doc Generator', desc: 'Spot code smells, security issues, and auto-generate clean markdown documentation.' },
            { num: '12', domain: 'Public Safety', title: 'Disaster SOS Geo-Beacon & Rescue Coordinator', desc: 'One-tap distress signal routing connecting affected citizens with relief volunteers.' },
            { num: '13', domain: 'Campus Ops', title: 'Hostel Maintenance & Digital Mess Feedback Hub', desc: 'Daily meal polls, food-waste analytics, and trackable hostel repair tickets.' },
            { num: '14', domain: 'Rural Tech', title: 'Offline-First Low-Bandwidth Micro-Learning App', desc: 'Compressed regional study modules syncing cleanly whenever mobile internet returns.' },
            { num: '15', domain: 'Cybersecurity', title: 'Phishing Link Scanner & Cyber Hygiene Companion', desc: 'Detect suspicious URLs, scam SMS patterns, and educate users with interactive drills.' },
            { num: '16', domain: 'Green Tech', title: 'Smart Solar & Home Energy Usage Optimizer', desc: 'Monitor daily kWh consumption peaks, solar ROI estimates, and carbon savings.' },
            { num: '17', domain: 'Business SaaS', title: 'WhatsApp Appointment & Follow-Up Automation Desk', desc: 'Automated customer reminders, feedback collection, and CRM lead status updates.' },
            { num: '18', domain: 'Campus Ops', title: 'Digital Library Seat Booking & Book Swap Portal', desc: 'Live reading room occupancy map and peer-to-peer semester textbook exchange.' },
            { num: '19', domain: 'AI & Media', title: 'Citation Verifier & Misinformation Fact Checker', desc: 'Cross-verify viral claims against trusted public references with confidence scores.' },
            { num: '20', domain: 'Community', title: 'Peer Skill-Swap & Hackathon Mentor Matcher', desc: 'Pair students across design, backend, and ML skills to form balanced build teams.' }
        ],
        terms: [
            'Team Composition: Each entry requires 1 Team Leader and 2 additional Team Members with accurate full names and valid academic or institutional Roll Numbers.',
            'Single Active Team: Any individual participant or Roll Number may register in only one team per HackInnovates track.',
            'Idea Selection: Teams must pick 1 of the 20 listed HackInnovates Ideas and build a working prototype/concept aligned with that problem statement.',
            'Originality & Open Source: Submitted code and designs must be created legitimately by your team; open-source libraries are allowed with proper credit.',
            'Evaluation Criteria: Projects are evaluated on problem clarity, working technical demo, UI/UX usability, scalability, and team presentation.',
            'Consent & Communication: Submitted contact details are used solely by RID Tech Pvt. Ltd. for HackInnovates shortlisting, scheduling, and certificates.'
        ]
    },

    saveHackInnovates: async function (data) {
        var teamName = String(data.teamName || '').trim();
        var leaderName = String(data.leaderName || '').trim();
        var leaderRollNo = String(data.leaderRollNo || '').trim();
        var member2Name = String(data.member2Name || '').trim();
        var member2RollNo = String(data.member2RollNo || '').trim();
        var member3Name = String(data.member3Name || '').trim();
        var member3RollNo = String(data.member3RollNo || '').trim();
        var leaderEmail = String(data.leaderEmail || '').trim().toLowerCase();
        var leaderPhone = String(data.leaderPhone || '').trim();
        var selectedIdea = String(data.selectedIdea || '').trim();
        var college = String(data.college || '').trim();
        var approachNote = String(data.approachNote || '').trim();
        var termsAccepted = data.termsAccepted === true || data.termsAccepted === 'true' || data.termsAccepted === 'on';

        if (!teamName || !leaderName || !leaderRollNo || !member2Name || !member2RollNo || !member3Name || !member3RollNo || !leaderEmail || !leaderPhone || !selectedIdea) {
            return {
                success: false,
                message: 'Please complete Team Name, Team Leader + both Members (Names & Roll Numbers), Contact details, and select 1 of the 20 Ideas.'
            };
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leaderEmail)) {
            return {
                success: false,
                message: 'Please provide a valid Team Leader email address.'
            };
        }

        if (!termsAccepted) {
            return {
                success: false,
                message: 'You must read and accept the HackInnovates Terms & Conditions before submitting.'
            };
        }

        var regId = 'HACK-' + Date.now();
        var summaryLines = [
            'Team Name: ' + teamName,
            'Team Leader: ' + leaderName + ' (Roll No: ' + leaderRollNo + ')',
            'Member 2: ' + member2Name + ' (Roll No: ' + member2RollNo + ')',
            'Member 3: ' + member3Name + ' (Roll No: ' + member3RollNo + ')',
            'Selected Idea: ' + selectedIdea
        ];
        if (college) summaryLines.push('College / Institute: ' + college);
        if (approachNote) summaryLines.push('Solution Approach: ' + approachNote);
        summaryLines.push('Terms & Conditions Accepted: Yes');

        var regDoc = {
            id: regId,
            name: teamName + ' (' + leaderName + ')',
            email: leaderEmail,
            phone: leaderPhone,
            service: 'HackInnovates - ' + selectedIdea,
            message: summaryLines.join('\n'),
            source: 'careers_hackinnovates',
            createdAt: new Date()
        };

        var dbSaved = false;
        try {
            var doc = await Inquiry.create(regDoc);
            if (doc) dbSaved = true;
        } catch (dbErr) {
            console.warn('MongoDB HackInnovates fallback:', dbErr.message);
        }

        var hackFilePath = path.join(__dirname, '..', 'hackinnovates_registrations.json');
        try {
            var existing = [];
            if (fs.existsSync(hackFilePath)) {
                existing = JSON.parse(fs.readFileSync(hackFilePath, 'utf8'));
            }
            existing.unshift({
                id: regId,
                teamName: teamName,
                leader: { name: leaderName, rollNo: leaderRollNo, email: leaderEmail, phone: leaderPhone },
                members: [
                    { name: member2Name, rollNo: member2RollNo },
                    { name: member3Name, rollNo: member3RollNo }
                ],
                selectedIdea: selectedIdea,
                college: college,
                approachNote: approachNote,
                termsAccepted: true,
                createdAt: regDoc.createdAt.toISOString()
            });
            fs.writeFileSync(hackFilePath, JSON.stringify(existing, null, 2), 'utf8');
        } catch (fsErr) {
            console.error('Failed to write hackinnovates_registrations.json:', fsErr.message);
        }

        return {
            success: true,
            registrationId: regId,
            message: 'Congratulations! Team "' + teamName + '" is registered for HackInnovates (Ref: ' + regId + ') on "' + selectedIdea + '".',
            storage: dbSaved ? 'mongodb_atlas' : 'local_backup'
        };
    }
};

module.exports = careerModel;
