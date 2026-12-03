/**
 * aboutModel.js
 * Comprehensive Dynamic Data Model for RID TECH PVT LTD About Us Page.
 * Everything is data-driven, modular, and customizable.
 */

const aboutModel = {
    // 1. Hero Section
    hero: {
        badge: '',
        title: 'Architecting Scalable Software & Transformative Products',
        subtitle: '',
        stats: [
            { number: '150+', label: 'Software Projects Shipped', icon: '🚀' },
            { number: '99.8%', label: 'Client Satisfaction SLA', icon: '⭐' },
            { number: '50+', label: 'Dedicated Tech Architects', icon: '👨‍💻' },
            { number: '24/7', label: 'Continuous Enterprise Support', icon: '⚡' }
        ],
        codeSnippet: [
            { cmd: '$ rid-cloud deploy --env=production --client=bespoke' },
            { line: '✓ Initializing enterprise microservices & DB clusters...' },
            { line: '✓ Zero-downtime CI/CD pipeline active' },
            { line: '✓ Bank-grade 256-bit encryption verified' },
            { line: '✓ Status: Live & delivering ROI worldwide (99.9% uptime)' }
        ]
    },

    // 2. Company Story & Culture
    story: {
        badge: 'OUR PURPOSE & MISSION',
        heading: 'Tailored Software Engineering Built Around Your Exact Business Vision',
        tagline: 'You Envision. We Engineer.',
        paragraphs: [
            'Founded as a specialized product-based IT software company, RID TECH PVT LTD bridges the gap between ambitious business vision and flawless production-grade execution.',
            'We don’t believe in one-size-fits-all templates. Every business is unique, and so is our software engineering approach. Whether you require a high-throughput web application, a seamless mobile app for iOS and Android, an automated ERP management portal, or cloud-native microservices, our multidisciplinary team custom-develops everything according to your exact specifications.',
            'Operating from our development studio in Indrapuri, Bhopal, MP, we serve startups, SMEs, and modern enterprises worldwide—delivering software architectures built for longevity, bank-grade security, and exponential scalability.'
        ],
        highlights: [
            {
                icon: '🎯',
                title: '100% Bespoke Development',
                desc: 'Tailored precisely to your workflows, business rules, and technical requirements.'
            },
            {
                icon: '🔒',
                title: 'Full IP & Source Code Ownership',
                desc: 'You retain 100% ownership of your proprietary code, repositories, and architecture.'
            },
            {
                icon: '⚡',
                title: 'Sprint-Based Agile Velocity',
                desc: 'Iterative 2-week delivery cycles with live staging previews and complete visibility.'
            },
            {
                icon: '📍',
                title: 'Studio Headquarters',
                desc: 'Indrapuri, Bhopal, MP — Central India’s premier software engineering hub.'
            }
        ]
    },

    // 3. Modern Interactive Video & Studio Showcase
    videoShowcase: {
        badge: 'ENGINEERING STUDIO & CULTURE',
        heading: 'Crafting High-Performance Code & Intuitive Digital Experiences',
        subtitle: 'Inside our Indrapuri, Bhopal development studio, multidisciplinary engineering teams ideate, architect, write clean modular code, and continuously deploy robust digital solutions.',
        videoUrl: '/assets/videos/engineers-studio.mp4',
        poster: '/assets/images/image-2.jpg',
        features: [
            { 
                title: 'Test-Driven Clean Code', 
                desc: 'Modular TypeScript and full-stack architectures with automated test coverage for zero-regression deployments.' 
            },
            { 
                title: 'Human-Centered UI/UX Systems', 
                desc: 'Interactive Figma design prototypes tested for real user ergonomics before writing production frontend code.' 
            },
            { 
                title: 'Real-Time Observability & Uptime', 
                desc: 'Continuous microservice monitoring, low-latency API caching, and enterprise-grade 99.9% availability SLAs.' 
            }
        ]
    },

    // 4. Mission & Vision
    missionVision: {
        mission: {
            title: 'Our Mission',
            icon: '🎯',
            desc: 'To empower modern businesses globally with robust, tailor-made, and cost-effective software products that automate operations, elevate user experiences, and accelerate revenue growth.'
        },
        vision: {
            title: 'Our Vision',
            icon: '🚀',
            desc: 'To stand as India’s premier software engineering powerhouse, globally celebrated for architectural excellence, transformative digital products, and client-first engineering partnerships.'
        }
    },

    // 5. Specialized Capabilities
    capabilities: [
        {
            badge: 'Web Engineering',
            icon: '💻',
            title: 'Enterprise Web Applications',
            tech: 'React, Next.js, Node.js, Express, TypeScript, REST/GraphQL',
            desc: 'Ultra-fast, responsive web portals, multi-tenant SaaS platforms, and secure administrative dashboards built to scale.',
            image: '/assets/images/PanMyVisas.png'
        },
        {
            badge: 'Mobile Systems',
            icon: '📱',
            title: 'Cross-Platform & Native Mobile Apps',
            tech: 'Flutter, React Native, Swift (iOS), Kotlin (Android), Firebase',
            desc: 'Fluid, 60fps mobile applications engineered for iOS & Android with offline-first capabilities and native device integrations.',
            image: '/assets/images/project-vipparty-app.png'
        },
        {
            badge: 'Cloud & DevOps',
            icon: '☁️',
            title: 'Cloud Infrastructure & DevOps CI/CD',
            tech: 'AWS, Google Cloud, Docker, Kubernetes, GitHub Actions, Terraform',
            desc: 'Automated deployment pipelines, serverless architectures, containerization, and 99.9% uptime infrastructure monitoring.',
            image: '/assets/images/image-2.jpg'
        },
        {
            badge: 'Enterprise Systems',
            icon: '🏢',
            title: 'Custom ERP, CRM & Business Portals',
            tech: 'Role-Based Access (RBAC), Automated Billing, Reporting Engines',
            desc: 'Custom enterprise software replacing fragmented spreadsheets with centralized, automated operational control centers.',
            image: '/assets/images/Business-Website.png'
        },
        {
            badge: 'Intelligent Tech',
            icon: '🤖',
            title: 'AI Solutions & Automated Workflows',
            tech: 'Python, LLM Integrations, Custom Chatbots, Webhook Data Pipelines',
            desc: 'Smart conversational assistants, document parsing, automated lead qualification, and real-time system synchronization.',
            image: '/assets/images/about-hero-engineers.jpg'
        },
        {
            badge: 'Product Strategy',
            icon: '🎨',
            title: 'UI/UX Design & Rapid Prototyping',
            tech: 'Figma, Design Systems, Interactive Clickable Prototypes, User Testing',
            desc: 'Human-centered design turning complex user journeys into visually stunning, conversion-focused software experiences.',
            image: '/assets/images/Colorwhale.png'
        }
    ],

    // 6. 6-Step Software Development Process Flow
    process: [
        {
            step: '01',
            icon: '🔍',
            title: 'Requirements & Architecture Discovery',
            desc: 'In-depth scoping sessions analyzing your business workflows, user journeys, performance KPIs, and milestone deadlines.'
        },
        {
            step: '02',
            icon: '✏️',
            title: 'UI/UX Wireframing & Prototyping',
            desc: 'Interactive, high-fidelity Figma prototypes so you can click through and refine the experience before coding.'
        },
        {
            step: '03',
            icon: '⚡',
            title: 'Agile Sprint Engineering',
            desc: 'Clean, modular, and documented code in 2-week sprints, deployed to live staging environments for continuous review.'
        },
        {
            step: '04',
            icon: '🧪',
            title: 'Rigorous QA & Security Audits',
            desc: 'Automated test suites, edge-case testing, cross-browser validation, and security compliance scans ensure zero defects.'
        },
        {
            step: '05',
            icon: '🚀',
            title: 'Production Launch & CI/CD Setup',
            desc: 'Seamless deployment to production cloud clusters with automated CI/CD pipelines, SSL certificates, and CDN caching.'
        },
        {
            step: '06',
            icon: '🛡️',
            title: '24/7 SLA Support & Scaling',
            desc: 'Dedicated technical SLA hotline, continuous server monitoring, periodic updates, and ongoing infrastructure scaling.'
        }
    ],

    // 7. Leadership & Engineering Team (Only Image + Name + Role as requested!)
    team: [
        {
            name: 'Er. Rajeshwar I. Dubey',
            role: 'Founder & Chief Executive Officer',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
        },
        {
            name: 'Pooja Dhakad',
            role: 'Co-Founder & Chief Technology Officer',
            image: '/assets/images/team-pooja-dhakad.jpg'
        },
        {
            name: 'Deepak Kumar',
            role: 'Head of Software Engineering & Product Architecture',
            image: '/assets/images/team-deepak-kumar.jpg'
        },
        {
            name: 'Anil Sangam',
            role: 'Lead Full-Stack & Systems Developer',
            image: '/assets/images/team-anil-sangam.jpg'
        },
        {
            name: 'Ananya Patel',
            role: 'Lead UI/UX & Product Experience Designer',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80'
        },
        {
            name: 'Neha Sharma',
            role: 'Senior AI & Cloud Solutions Lead',
            image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
        }
    ],

    // 8. Technology Stack Logos
    techStack: [
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
        { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
        { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
        { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
        { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
        { name: 'AWS Cloud', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' }
    ],

    // 9. Why Clients Choose RID Tech
    whyChooseUs: [
        {
            icon: '🎯',
            title: '100% Bespoke Code (No Templates)',
            desc: 'Every software solution is tailor-crafted to your specific business logic, preventing vendor lock-in and bloated technical debt.'
        },
        {
            icon: '🔒',
            title: 'Strict NDA & IP Protection',
            desc: 'Your intellectual property, algorithms, and code repositories belong 100% to you under legally binding NDA agreements from Day 1.'
        },
        {
            icon: '🤝',
            title: 'Direct Engineer Access & Agility',
            desc: 'No middleman delays. Collaborate directly with senior architects and developers through dedicated Slack, WhatsApp, and sprint calls.'
        },
        {
            icon: '⚡',
            title: 'Guaranteed SLA & Post-Launch Support',
            desc: 'We back every product with dedicated maintenance SLAs, 24/7 security monitoring, rapid bug turnarounds, and ongoing scaling.'
        }
    ],

    // 10. Call to Action Banner
    cta: {
        badge: 'READY TO BUILD YOUR NEXT BIG SOFTWARE PROJECT?',
        heading: 'Have an innovative product concept? Let’s engineer it into reality.',
        subheading: 'Connect directly with our technology architects for a free 30-minute scoping session and architecture blueprint. Tailored precisely to your budget and milestone timelines.',
        buttonText: 'Start Your Project Inquiry',
        buttonUrl: '/contact',
        whatsappText: 'Chat on WhatsApp',
        whatsappUrl: 'https://wa.me/919202707903?text=Hello%20RID%20Tech%20team%2C%20I%20have%20a%20project%20inquiry.'
    }
};

module.exports = aboutModel;
