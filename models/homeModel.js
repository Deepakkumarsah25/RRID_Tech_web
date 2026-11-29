/**
 * homeModel.js
 * Dynamic data model for the Home Page.
 */

const homeModel = {
    hero: {
        badge: 'NEXT-GEN SOFTWARE & IT ENGINEERING',
        title: 'Empowering Your Business With Scalable Software Solutions',
        subtitle: 'From enterprise web applications and native mobile experiences to cloud architecture and intelligent AI automation, RID Tech builds technology that fuels unstoppable growth.',
        ctaPrimary: { text: 'Start A Project', url: '/contact' },
        ctaSecondary: { text: 'Explore Services', url: '/#gc' }
    },

    tickerItems: [
        'ENTERPRISE WEB APPS',
        'MOBILE APPLICATIONS',
        'CLOUD SAAS & SOFTWARE',
        'AI & AUTOMATION SYSTEMS',
        'CUSTOM API INFRASTRUCTURE',
        'DEVOPS & ZERO-DOWNTIME CI/CD',
        'HIGH-CONVERSION UI/UX DESIGN'
    ],

    // Stacking Goal Cards ("WHAT DO YOU WANT TO GROW?")
    goalCards: [
        {
            id: 1,
            key: 'ENTERPRISE WEB APPS',
            icon: 'cart',
            bg: '#f8fafc',
            desc: 'For businesses and brands that need ultra-fast, modern, and high-conversion web platforms.',
            run: 'Custom React, Next.js & enterprise web applications with responsive mobile-first architecture.',
            automate: 'Automated CRM lead capture, dynamic payment gateway pipelines, and real-time customer notifications.',
            achieve: '10x faster performance, streamlined user journeys, and maximum conversion rates.'
        },
        {
            id: 2,
            key: 'MOBILE APPLICATIONS',
            icon: 'target',
            bg: '#eff6ff',
            desc: 'For startups and enterprises aiming to deliver exceptional user experiences on Android and iOS.',
            run: 'Production-ready native and Flutter/React Native mobile apps deployed to App Store & Google Play.',
            automate: 'Smart push notification flows, in-app billing, user onboarding, and crash analytics.',
            achieve: 'Top App Store ratings, high daily active users, and scalable mobile growth.'
        },
        {
            id: 3,
            key: 'CLOUD SAAS & SOFTWARE',
            icon: 'cal',
            bg: '#f5f3ff',
            desc: 'For companies looking to launch scalable multi-tenant SaaS platforms or custom enterprise software.',
            run: 'Secure cloud-native microservices, REST/GraphQL APIs, scalable databases, and custom admin portals.',
            automate: 'Zero-downtime CI/CD deployments, automated tenant billing, role-based access, and data backups.',
            achieve: '99.99% system uptime, seamless horizontal scaling, and secure data infrastructure.'
        },
        {
            id: 4,
            key: 'AI & AUTOMATION SYSTEMS',
            icon: 'heart',
            bg: '#ecfdf5',
            desc: 'For modern companies seeking to eliminate manual bottlenecks with intelligent 24/7 automated workflows.',
            run: 'Intelligent bots, automated WhatsApp & email response engines, and multi-API workflow sync.',
            automate: '24/7 automated customer inquiries, omnichannel data synchronization, and smart lead qualification.',
            achieve: 'Zero lost inquiries, 70% reduction in manual overhead, and around-the-clock efficiency.'
        }
    ],

    // Platform Engine Section ("WE RUN THE PLATFORMS. YOU RUN THE BUSINESS.")
    platformSection: {
        title: 'WE RUN THE PLATFORMS. YOU RUN THE BUSINESS.',
        subtitle: 'Our battle-tested engineering team manages the complete lifecycle—from architecture and DevOps to real-time scaling—so your business operates with zero friction.',
        platforms: [
            { id: 'web', name: 'WEB APPS', icon: 'meta', desc: 'Custom enterprise web applications built with modern frameworks.' },
            { id: 'mobile', name: 'MOBILE APPS', icon: 'apple', desc: 'Cross-platform iOS and Android apps with native-grade performance.' },
            { id: 'cloud', name: 'CLOUD SAAS', icon: 'aws', desc: 'Secure cloud infrastructure, microservices, and auto-scaling.' },
            { id: 'automation', name: 'AUTOMATION', icon: 'google', desc: '24/7 intelligent automated workflows and omnichannel sync.' },
            { id: 'ai', name: 'AI & TECH', icon: 'openai', desc: 'Generative AI integrations, intelligent bots, and predictive systems.' }
        ]
    },

    // Metrics / Stats
    stats: [
        { number: '500+', label: 'Projects Delivered' },
        { number: '99.9%', label: 'Uptime SLA' },
        { number: '98%', label: 'Client Satisfaction' },
        { number: '24/7', label: 'Dedicated Support' }
    ],

    // Client Testimonials
    testimonials: [
        {
            quote: 'RID Tech engineered our high-throughput dispatch engine from scratch. The system handles 50,000+ concurrent GPS pings with sub-50ms latency. Flawless architecture and disciplined delivery.',
            author: 'Vikramaditya Singhania',
            role: 'VP of Engineering, LogiNext Global',
            project: 'Fleet & Logistics Engine',
            initials: 'VS',
            avatarBg: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
            rating: 5,
            tag: 'Enterprise Cloud'
        },
        {
            quote: 'The HIPAA-compliant patient consultation portal and automated prescription engine RID Tech delivered transformed our clinical workflows. Zero downtime and outstanding data security.',
            author: 'Dr. Meenakshi Sundaram',
            role: 'Co-Founder & CMO, CarePulse Health',
            project: 'Telehealth & EHR Suite',
            initials: 'MS',
            avatarBg: 'linear-gradient(135deg, #10b981, #047857)',
            rating: 5,
            tag: 'Telehealth SaaS'
        },
        {
            quote: 'Our flash-sale checkout conversion surged by 42% after RID Tech rebuilt our core microservices and headless frontend. Their code review standards and velocity are top-tier.',
            author: 'Rajeshwari Kapoor',
            role: 'Head of Digital Products, UrbanCart Retail',
            project: 'High-Scale E-Commerce',
            initials: 'RK',
            avatarBg: 'linear-gradient(135deg, #8b5cf6, #6d28d9)',
            rating: 5,
            tag: 'E-Commerce Microservices'
        },
        {
            quote: 'Precision engineering at its best. RID Tech integrated our banking gateway APIs and compliance pipelines with bank-grade security. Highly proactive and technically sharp team.',
            author: 'Anil Deshmukh',
            role: 'Managing Director, FinSecure Payments',
            project: 'Payment Gateway Integration',
            initials: 'AD',
            avatarBg: 'linear-gradient(135deg, #f59e0b, #d97706)',
            rating: 5,
            tag: 'FinTech & Banking'
        },
        {
            quote: 'RID Tech delivered a scalable virtual classroom platform for 120,000+ active students. WebRTC streaming and automated attendance function smoothly without a single hiccup.',
            author: 'Sneha Nambiar',
            role: 'Director of Operations, EdVantage Learning',
            project: 'Interactive LMS & Streaming',
            initials: 'SN',
            avatarBg: 'linear-gradient(135deg, #ec4899, #be185d)',
            rating: 5,
            tag: 'EdTech Platform'
        },
        {
            quote: 'From sprint planning to cloud production monitoring, RID Tech operated like our in-house core team. Their microservice architecture cut our operational delays by over 60%.',
            author: 'Kavita Roy Chowdhury',
            role: 'Chief Technology Officer, Nexus Logistics',
            project: 'Supply Chain Automation',
            initials: 'KR',
            avatarBg: 'linear-gradient(135deg, #06b6d4, #0e7490)',
            rating: 5,
            tag: 'SaaS Architecture'
        }
    ],

    // FAQs
    faqs: [
        {
            q: 'What types of software services does RID Tech specialize in?',
            a: 'We specialize in end-to-end Enterprise Web Applications, Mobile App Development (iOS & Android), Cloud SaaS Engineering, and Custom AI & Workflow Automation.'
        },
        {
            q: 'How long does a typical software project take from start to deployment?',
            a: 'Timeline varies by project scope: MVP web or mobile applications typically take 4-8 weeks, while enterprise multi-module SaaS platforms take 8-16 weeks with continuous agile milestones.'
        },
        {
            q: 'Do you provide post-launch support and server maintenance?',
            a: 'Yes, we provide 24/7 technical monitoring, security patching, cloud performance optimization, and SLA-backed ongoing maintenance.'
        }
    ]
};

module.exports = homeModel;
