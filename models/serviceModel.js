/**
 * serviceModel.js
 * Complete, client-ready data model for all 7 RID Tech Service Pages
 * and every technology/sub-service anchor section.
 */

const servicesData = {
    'website-development': {
        slug: 'website-development',
        title: 'Website Development',
        shortTitle: 'Website Dev',
        badge: 'WEB ENGINEERING & CMS',
        icon: 'bi-laptop',
        tagline: 'High-performance websites, custom web applications, and scalable storefronts engineered to grow your business.',
        stats: [
            { label: 'Typical Delivery', value: '2 – 6 Weeks' },
            { label: 'Performance SLA', value: '99.9% Uptime' },
            { label: 'Code Ownership', value: '100% Yours' }
        ],
        subServices: [
            {
                id: 'wordpress',
                name: 'WordPress',
                type: 'CMS Solution',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg',
                tagline: 'Custom-engineered WordPress websites built for speed, SEO, and effortless content control.',
                description: 'We go far beyond pre-made templates. Our team builds bespoke WordPress themes, custom plugins, and WooCommerce storefronts with clean code, enterprise security hardening, and ultra-fast page load speeds.',
                deliverables: [
                    'Custom Theme & Elementor/Gutenberg Blocks',
                    'Custom Plugin & API Integrations',
                    'Technical SEO & Core Web Vitals Optimization',
                    'Malware Hardening & Automated Cloud Backups'
                ],
                idealFor: 'Corporate websites, B2B portals, content-rich blogs, and fast-launch service businesses.',
                timeline: '1 – 3 Weeks'
            },
            {
                id: 'shopify-development',
                name: 'Shopify Development',
                type: 'E-Commerce Expert',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/shopify.svg',
                tagline: 'High-converting D2C Shopify stores tailored to maximize average order value and checkout speed.',
                description: 'Launch or scale your online brand with custom Liquid themes, private Shopify apps, multi-currency checkout, and seamless ERP/inventory sync.',
                deliverables: [
                    'Custom Liquid Theme & Mobile-First Storefront',
                    'Payment Gateway, Shipping & GST Tax Setup',
                    'Private App & Third-Party CRM/ERP Integration',
                    'Conversion Rate Optimization & Speed Tuning'
                ],
                idealFor: 'D2C brands, retail stores, and high-volume product catalogs seeking rapid growth.',
                timeline: '2 – 4 Weeks'
            },
            {
                id: 'php-laravel',
                name: 'PHP (Laravel)',
                type: 'Backend Framework',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
                tagline: 'Enterprise-grade web applications, SaaS platforms, and secure REST APIs built with Laravel.',
                description: 'Laravel is our powerhouse framework for building structured, maintainable, and bank-grade secure web applications—complete with role-based access control, automated queues, and scalable MySQL/PostgreSQL backends.',
                deliverables: [
                    'Clean MVC Architecture & Modular Codebase',
                    'Role-Based Admin Dashboards & Multi-Tenancy',
                    'Secure RESTful APIs & Payment Webhooks',
                    'Automated Testing & Zero-Downtime Deployment'
                ],
                idealFor: 'SaaS products, custom business portals, booking platforms, and enterprise backends.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'core-php',
                name: 'Core PHP',
                type: 'Backend Scripting',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
                tagline: 'Lightweight, ultra-fast custom PHP solutions and legacy system modernization.',
                description: 'For businesses needing lean server-side applications without heavy framework overhead, or looking to upgrade, optimize, and secure existing PHP 8+ codebases.',
                deliverables: [
                    'Custom PHP 8+ Server-Side Applications',
                    'Legacy Codebase Refactoring & Security Patching',
                    'SQL Query Optimization & Caching Layers',
                    'Seamless Third-Party API & SMS/Email Gateways'
                ],
                idealFor: 'Custom web utilities, legacy portal upgrades, and lightweight high-speed backends.',
                timeline: '2 – 4 Weeks'
            },
            {
                id: 'nodejs',
                name: 'Node.JS',
                type: 'JavaScript Runtime',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
                tagline: 'Real-time, event-driven, high-concurrency backends engineered with Node.js & Express.',
                description: 'Built for speed and scale, our Node.js architectures handle thousands of concurrent users, live WebSockets, streaming dashboards, and microservices connected to MongoDB or PostgreSQL.',
                deliverables: [
                    'High-Throughput REST & GraphQL APIs',
                    'Real-Time WebSockets, Chat & Live Tracking',
                    'Microservices & Serverless Cloud Functions',
                    'JWT/OAuth2 Authentication & Rate Limiting'
                ],
                idealFor: 'Real-time SaaS, live tracking dashboards, mobile app backends, and API-first platforms.',
                timeline: '3 – 7 Weeks'
            },
            {
                id: 'reactjs',
                name: 'React.JS',
                type: 'Frontend Library',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
                tagline: 'Interactive, app-like single-page web interfaces with zero-lag user experiences.',
                description: 'We craft modular React.js frontends using TypeScript, Tailwind CSS, and modern state management—turning complex workflows into intuitive, lightning-fast web apps.',
                deliverables: [
                    'Component-Driven Design System & UI Library',
                    'Interactive Dashboards & Real-Time Data Charts',
                    'TypeScript Safety & State Management (Redux/Zustand)',
                    'Cross-Browser Responsive & Accessibility Compliance'
                ],
                idealFor: 'Modern SaaS dashboards, interactive web portals, and dynamic customer-facing apps.',
                timeline: '3 – 6 Weeks'
            }
        ]
    },

    'mobile-app-development': {
        slug: 'mobile-app-development',
        title: 'Mobile App Development',
        shortTitle: 'Mobile Apps',
        badge: 'IOS, ANDROID & CROSS-PLATFORM',
        icon: 'bi-phone',
        tagline: 'Fluid, 60fps native and cross-platform mobile applications engineered for Play Store & App Store success.',
        stats: [
            { label: 'Typical Delivery', value: '4 – 10 Weeks' },
            { label: 'Frame Rate', value: '60fps Native Feel' },
            { label: 'Store Launch', value: 'Play Store & App Store' }
        ],
        subServices: [
            {
                id: 'android',
                name: 'Android (Java/Kotlin)',
                type: 'Native Android',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg',
                tagline: 'Pure native Android applications engineered with Kotlin & Jetpack Compose.',
                description: 'Get maximum hardware performance, deep OS integration, background location tracking, biometric security, and Material Design 3 polish across thousands of Android devices.',
                deliverables: [
                    'Kotlin & Jetpack Compose Modern UI',
                    'Offline-First Local SQLite / Room Sync',
                    'GPS, Camera, Bluetooth & Push Notifications (FCM)',
                    'Google Play Console Compliance & Release Setup'
                ],
                idealFor: 'Logistics/fleet apps, hardware-connected apps, fintech, and high-performance consumer apps.',
                timeline: '5 – 10 Weeks'
            },
            {
                id: 'ios',
                name: 'iOS (Swift/Obj C)',
                type: 'Native iOS',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apple/apple-original.svg',
                tagline: 'Premium iPhone & iPad apps built with Swift & SwiftUI following Apple Human Interface Guidelines.',
                description: 'Deliver an unmistakable Apple-grade experience with Face ID, Apple Pay, CoreML, and rock-solid stability tailored for iOS ecosystems.',
                deliverables: [
                    'Swift & SwiftUI Native Architecture',
                    'Apple Pay, Face ID / Touch ID & Keychain Security',
                    'TestFlight Beta & App Store Review Management',
                    'iCloud Sync & Background Push Services'
                ],
                idealFor: 'Premium consumer apps, healthcare/telehealth, enterprise executive tools, and fintech.',
                timeline: '5 – 10 Weeks'
            },
            {
                id: 'react-native',
                name: 'React Native',
                type: 'Cross-Platform',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
                tagline: 'One unified JavaScript/TypeScript codebase powering both iOS and Android apps simultaneously.',
                description: 'Cut development time and maintenance costs by up to 40% while maintaining native UI smoothness, OTA updates, and seamless integration with your React web ecosystem.',
                deliverables: [
                    'Single Codebase for Both iOS & Android',
                    'Native Bridge Modules for Camera, Maps & Payments',
                    'Over-The-Air (OTA) Instant Bugfix Updates',
                    'Full App Store & Google Play Deployment'
                ],
                idealFor: 'Startups launching MVPs fast, e-commerce apps, and teams with existing React/Node stacks.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'flutter',
                name: 'Flutter',
                type: 'Cross-Platform',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg',
                tagline: 'Pixel-perfect, 60fps cross-platform apps with expressive custom UI built on Google Flutter.',
                description: 'Flutter compiles directly to native ARM code, delivering identical, buttery-smooth animations and brand-consistent design on both Android and iOS.',
                deliverables: [
                    'Custom 60fps Animated UI & Branded Widgets',
                    'Clean Architecture (BLoC / Riverpod State Management)',
                    'Firebase / REST / GraphQL Real-Time Integration',
                    'Razorpay, Stripe, UPI & In-App Purchase Setup'
                ],
                idealFor: 'Consumer apps, booking & delivery platforms, EdTech apps, and multi-platform launches.',
                timeline: '4 – 8 Weeks'
            }
        ]
    },

    'custom-ecommerce': {
        slug: 'custom-ecommerce',
        title: 'Custom E-Commerce',
        shortTitle: 'E-Commerce',
        badge: 'SCALABLE ONLINE COMMERCE',
        icon: 'bi-cart3',
        tagline: 'Custom-built online storefronts, multi-vendor marketplaces, and headless commerce platforms built to convert.',
        stats: [
            { label: 'Typical Delivery', value: '3 – 8 Weeks' },
            { label: 'Checkout Speed', value: 'Sub-1s Load' },
            { label: 'Payments', value: 'UPI, Cards, Global' }
        ],
        subServices: [
            {
                id: 'ecommerce-solutions',
                name: 'E-commerce Solutions',
                type: 'Shopping Experience',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/shopping/shopping-original.svg',
                fallbackIcon: 'bi-bag-heart',
                tagline: 'End-to-end custom storefronts and multi-vendor marketplaces tailored to your business model.',
                description: 'From single-brand D2C stores to complex B2B wholesale portals and multi-vendor marketplaces, we engineer fast, secure, conversion-optimized shopping journeys.',
                deliverables: [
                    'Custom Product Catalog, Filters & Smart Search',
                    'One-Page Checkout, Cart Recovery & Coupons',
                    'Multi-Vendor Seller Dashboards & Commission Rules',
                    'Automated Invoice, GST & Shipping Label Generation'
                ],
                idealFor: 'B2B wholesale platforms, multi-vendor marketplaces, and custom retail brands.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'php',
                name: 'PHP',
                type: 'Backend',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
                tagline: 'Reliable, battle-tested PHP backends powering custom e-commerce business logic.',
                description: 'Custom PHP 8+ commerce engines with secure session handling, inventory locking, and direct payment gateway integrations.',
                deliverables: [
                    'Secure Order & Inventory State Management',
                    'Payment Gateway Webhooks (Razorpay, Stripe, PayU)',
                    'Automated Order Status Emails & WhatsApp Alerts',
                    'High-Speed Database Indexing for Large Catalogs'
                ],
                idealFor: 'Custom-workflow online stores and legacy PHP commerce upgrades.',
                timeline: '3 – 6 Weeks'
            },
            {
                id: 'laravel',
                name: 'Laravel',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
                tagline: 'Structured, enterprise-grade e-commerce platforms built on Laravel.',
                description: 'Ideal for custom marketplaces, subscription boxes, and B2B ordering portals that need clean architecture, queue workers, and admin control.',
                deliverables: [
                    'Multi-Vendor & Role-Based Store Admin Panel',
                    'Subscription Billing & Recurring Orders',
                    'Warehouse & Stock Sync APIs',
                    'Redis Caching for Flash-Sale Traffic Spikes'
                ],
                idealFor: 'Custom marketplaces, B2B dealer portals, and subscription commerce.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'codeigniter',
                name: 'CodeIgniter',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/codeigniter/codeigniter-plain.svg',
                tagline: 'Fast, lightweight MVC e-commerce portals with low server footprint.',
                description: 'Build nimble, cost-effective online stores or maintain and scale existing CodeIgniter commerce platforms with modern security and UI.',
                deliverables: [
                    'Lightweight MVC Storefront & Admin Backend',
                    'Fast Page Rendering on Standard Cloud Hosting',
                    'Custom Shipping & Tax Calculation Modules',
                    'Legacy CodeIgniter 3 to 4 Migration'
                ],
                idealFor: 'SME retail portals and existing CodeIgniter store modernization.',
                timeline: '3 – 5 Weeks'
            },
            {
                id: 'wordpress',
                name: 'WordPress',
                type: 'CMS',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg',
                tagline: 'Flexible content-driven e-commerce stores combining storytelling with online sales.',
                description: 'Seamlessly merge high-ranking SEO content, blogs, and landing pages with full e-commerce checkout capabilities on WordPress.',
                deliverables: [
                    'Custom Branded WordPress Storefront',
                    'SEO-Friendly Product & Category Structure',
                    'Easy Non-Technical Product & Blog Management',
                    'Speed & Image CDN Optimization'
                ],
                idealFor: 'Content-led brands, boutique stores, and digital product sellers.',
                timeline: '2 – 4 Weeks'
            },
            {
                id: 'shopify',
                name: 'Shopify',
                type: 'E-commerce',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/shopify.svg',
                tagline: 'Turnkey, ultra-reliable Shopify storefronts built for rapid D2C scaling.',
                description: 'Custom Liquid design, private app development, Shiprocket/Delhivery integration, and conversion-focused product pages.',
                deliverables: [
                    'Custom Liquid Theme & High-Converting PDP',
                    'Indian & International Payment + COD Workflows',
                    'Logistics, WhatsApp & Email Marketing Sync',
                    'Shopify Plus Customizations & Scripts'
                ],
                idealFor: 'Fast-growing D2C brands, fashion, beauty, and lifestyle stores.',
                timeline: '2 – 4 Weeks'
            },
            {
                id: 'woocommerce',
                name: 'WooCommerce',
                type: 'E-commerce',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/woocommerce/woocommerce-original.svg',
                tagline: '100% self-hosted, zero-transaction-fee e-commerce built on WooCommerce.',
                description: 'Own your entire store data and avoid recurring platform commissions with custom WooCommerce plugins, custom checkout flows, and high-speed caching.',
                deliverables: [
                    'Custom WooCommerce Theme & Checkout Flow',
                    'Zero Platform Commission Architecture',
                    'Custom Pricing Rules, Wholesale & Bookings',
                    'High-Speed Object Caching & Database Tuning'
                ],
                idealFor: 'Businesses wanting full ownership, custom pricing rules, and WordPress integration.',
                timeline: '2 – 4 Weeks'
            },
            {
                id: 'nodejs',
                name: 'Node.JS',
                type: 'Runtime',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
                tagline: 'High-concurrency headless commerce APIs built to survive massive flash sales.',
                description: 'Power web, mobile, and POS channels from one ultra-fast Node.js commerce backend with real-time inventory updates.',
                deliverables: [
                    'Headless Omnichannel Commerce APIs',
                    'Real-Time Cart & Stock Reservation',
                    'Microservices for Orders, Auth & Payments',
                    'Seamless Mobile App & Web Synchronization'
                ],
                idealFor: 'Omnichannel brands, flash-sale stores, and mobile-first commerce.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'reactjs',
                name: 'React.JS',
                type: 'Library',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
                tagline: 'Instant, app-like storefronts with zero page reloads and fluid filtering.',
                description: 'Give shoppers an instant browsing experience with React-powered product quick-views, live search, and dynamic cart drawers.',
                deliverables: [
                    'Instant-Filter Product Grids & Live Search',
                    'Slide-Out Smart Cart & Upsell Engine',
                    'Custom Product Configurators & Previews',
                    'Headless Integration with Shopify or Custom APIs'
                ],
                idealFor: 'Interactive product configurators and modern headless storefronts.',
                timeline: '3 – 6 Weeks'
            },
            {
                id: 'nextjs',
                name: 'Next.JS',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
                tagline: 'SEO-supercharged, server-rendered storefronts delivering sub-second load times.',
                description: 'Next.js combines React speed with server-side rendering (SSR/ISR), ensuring every product page ranks higher on Google and loads instantaneously.',
                deliverables: [
                    'Server-Side Rendered (SSR) SEO Product Pages',
                    'Sub-Second Static & Edge-Cached Storefront',
                    'Image Optimization & Core Web Vitals 95+',
                    'Headless Checkout with Stripe / Razorpay'
                ],
                idealFor: 'High-traffic SEO-driven e-commerce brands and headless enterprise stores.',
                timeline: '4 – 7 Weeks'
            },
            {
                id: 'python',
                name: 'Python',
                type: 'Language',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
                tagline: 'Smart e-commerce engines with AI product recommendations and demand forecasting.',
                description: 'Leverage Python (Django/FastAPI) to power complex pricing algorithms, AI-driven personalization, and automated catalog synchronization.',
                deliverables: [
                    'Django / FastAPI Secure Commerce Backend',
                    'AI Personalized Product Recommendation Engine',
                    'Dynamic Pricing & Inventory Forecasting',
                    'Automated Supplier Feed & ERP Scrapers'
                ],
                idealFor: 'Data-heavy marketplaces, AI-personalized stores, and B2B procurement.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'frappe',
                name: 'Frappe',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/frappe.svg',
                tagline: 'Unified E-Commerce + ERPNext inventory, accounting, and warehouse automation.',
                description: 'Connect your online storefront directly to Frappe/ERPNext so every online order automatically updates warehouse stock, GST ledgers, and dispatch queues.',
                deliverables: [
                    'Direct Online Store + ERPNext Synchronization',
                    'Automated Warehouse Stock & Multi-Branch Sync',
                    'Built-In Accounting, GST & Purchase Orders',
                    'Custom Customer & Dealer Ordering Portals'
                ],
                idealFor: 'Manufacturers, distributors, and multi-warehouse retail businesses.',
                timeline: '4 – 8 Weeks'
            }
        ]
    },

    'digital-marketing': {
        slug: 'digital-marketing',
        title: 'Digital Marketing',
        shortTitle: 'Marketing',
        badge: 'GROWTH, SEO & PERFORMANCE ADS',
        icon: 'bi-megaphone',
        tagline: 'Data-driven SEO, performance ad campaigns, and growth strategies engineered for measurable ROI.',
        stats: [
            { label: 'Reporting', value: 'Weekly Live KPIs' },
            { label: 'Focus', value: 'Qualified Leads & ROI' },
            { label: 'Transparency', value: '100% Ad Account Access' }
        ],
        subServices: [
            {
                id: 'seo-services',
                name: 'SEO Services',
                type: 'Organic Specialist',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/google.svg',
                tagline: 'Rank higher on Google and capture high-intent organic traffic month after month.',
                description: 'We combine deep technical SEO audits, Core Web Vitals fixes, high-intent keyword strategy, and authoritative content to build compounding organic traffic.',
                deliverables: [
                    'Full Technical SEO & Core Web Vitals Audit',
                    'Competitor & High-Intent Keyword Mapping',
                    'On-Page Optimization, Schema Markup & Internal Linking',
                    'Local SEO (Google Business Profile) & Quality Backlinks'
                ],
                idealFor: 'Businesses seeking sustainable, long-term organic leads without paying per click.',
                timeline: 'Ongoing Monthly Growth'
            },
            {
                id: 'social-media',
                name: 'Social Media',
                type: 'Engagement',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/instagram.svg',
                tagline: 'Build brand authority and community engagement across Instagram, LinkedIn, and YouTube.',
                description: 'Strategic content calendars, targeted Meta/LinkedIn audience campaigns, and consistent brand storytelling that turns followers into paying customers.',
                deliverables: [
                    'Monthly Content Strategy & Campaign Calendar',
                    'Instagram, LinkedIn & Facebook Growth Management',
                    'Targeted Meta Lead-Gen & Retargeting Ads',
                    'Audience Engagement & Monthly Growth Insights'
                ],
                idealFor: 'D2C brands, B2B companies on LinkedIn, and local/national service brands.',
                timeline: 'Ongoing Monthly Growth'
            },
            {
                id: 'google-ads',
                name: 'Google Ads (PPC)',
                type: 'Paid Advertising',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/googleads.svg',
                tagline: 'Capture ready-to-buy customers immediately with ROI-focused Search, Shopping, and Display ads.',
                description: 'Every rupee tracked. We structure tight keyword ad groups, negative keyword lists, high-converting landing pages, and conversion tracking to lower your cost per lead.',
                deliverables: [
                    'Search, Performance Max & Google Shopping Campaigns',
                    'Dedicated High-Converting Landing Page Optimization',
                    'Call, Form & Purchase Conversion Tracking Setup',
                    'Continuous Bid Optimization & Negative Keyword Pruning'
                ],
                idealFor: 'Companies wanting immediate qualified leads, bookings, and e-commerce sales.',
                timeline: 'Launch in 5 – 7 Days'
            },
            {
                id: 'data-analytics',
                name: 'Data Analytics',
                type: 'Performance',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/googleanalytics.svg',
                tagline: 'Turn raw user behavior into clear conversion insights with GA4, Tag Manager, and heatmaps.',
                description: 'Stop guessing where leads drop off. We implement server-side and GA4 event tracking, funnel attribution, and clear executive dashboards.',
                deliverables: [
                    'GA4 & Google Tag Manager (GTM) Full Event Tracking',
                    'Conversion Funnel & Drop-Off Analysis',
                    'Custom Looker Studio Executive ROI Dashboards',
                    'Meta Pixel & Server-Side Conversion API (CAPI)'
                ],
                idealFor: 'Growing businesses scaling ad spend who need exact attribution and ROI clarity.',
                timeline: '1 – 2 Weeks Setup'
            }
        ]
    },

    'erp-crm-systems': {
        slug: 'erp-crm-systems',
        title: 'ERP & CRM Systems',
        shortTitle: 'ERP & CRM',
        badge: 'ENTERPRISE AUTOMATION',
        icon: 'bi-building-gear',
        tagline: 'Custom ERP, CRM, and automated operational portals built around your exact internal workflows.',
        stats: [
            { label: 'Typical Delivery', value: '6 – 12 Weeks' },
            { label: 'User Licensing', value: 'Zero Per-Seat Fees' },
            { label: 'Security', value: 'RBAC & Audit Logs' }
        ],
        subServices: [
            {
                id: 'php',
                name: 'PHP',
                type: 'Backend',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg',
                tagline: 'Reliable, custom-tailored PHP business portals replacing scattered spreadsheets.',
                description: 'Centralize customer records, billing, attendance, and approvals in a secure, zero-seat-fee PHP portal hosted on your own server.',
                deliverables: [
                    'Custom Lead, Billing & Inventory Management',
                    'Role-Based Staff Permissions & Activity Logs',
                    'Automated PDF Invoices & Excel/CSV Exports',
                    'SMS, Email & WhatsApp Notification Triggers'
                ],
                idealFor: 'Growing SMEs replacing manual spreadsheets with a unified internal portal.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'laravel',
                name: 'Laravel',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg',
                tagline: 'Modular enterprise ERP & CRM suites built on Laravel with bank-grade security.',
                description: 'Handle multi-branch operations, complex approval hierarchies, payroll, and automated financial reporting in a clean, scalable Laravel system.',
                deliverables: [
                    'Multi-Branch & Multi-Department Access Control',
                    'Custom CRM Pipeline, Follow-Ups & Quotation Builder',
                    'Automated Payroll, HR & Expense Workflows',
                    'Scheduled Reports & Accounting Tally/Zoho Exports'
                ],
                idealFor: 'Mid-to-large enterprises needing custom multi-module ERP & CRM software.',
                timeline: '6 – 12 Weeks'
            },
            {
                id: 'codeigniter',
                name: 'CodeIgniter',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/codeigniter/codeigniter-plain.svg',
                tagline: 'Fast, lightweight internal CRMs and operations portals with minimal overhead.',
                description: 'Ideal for fast-loading operational dashboards, clinic/school/institute management systems, and maintaining existing CodeIgniter ERPs.',
                deliverables: [
                    'Fast Staff & Admin Management Dashboards',
                    'Client Database, Ticketing & Follow-Up Logs',
                    'Billing & Payment Ledger Modules',
                    'Legacy Portal Upgrades & Performance Tuning'
                ],
                idealFor: 'Institutes, clinics, agencies, and businesses upgrading existing CRMs.',
                timeline: '4 – 7 Weeks'
            },
            {
                id: 'nodejs',
                name: 'Node.JS',
                type: 'Runtime',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
                tagline: 'Real-time operational command centers with live status updates and instant sync.',
                description: 'Track field teams, live dispatch queues, support tickets, and sales pipelines in real time with Node.js + WebSocket backends.',
                deliverables: [
                    'Live Real-Time Kanban & Dispatch Dashboards',
                    'Webhook Integrations with Telephony, WhatsApp & Email',
                    'High-Speed API Sync with Mobile Field Apps',
                    'Scalable Cloud-Native Microservices'
                ],
                idealFor: 'Logistics, field-service teams, call centers, and real-time operations.',
                timeline: '5 – 10 Weeks'
            },
            {
                id: 'reactjs',
                name: 'React.JS',
                type: 'Library',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
                tagline: 'Clean, zero-lag ERP & CRM interfaces employees actually enjoy using.',
                description: 'Replace clunky legacy admin screens with fast React.js workspaces featuring instant table search, drag-and-drop pipelines, and dark/light dashboards.',
                deliverables: [
                    'Drag-and-Drop Sales CRM Pipelines',
                    'Instant-Filter Data Tables & Bulk Actions',
                    'Interactive Executive KPI & Revenue Charts',
                    'Keyboard-Friendly Fast Data Entry Forms'
                ],
                idealFor: 'High-productivity sales teams, operations managers, and SaaS admin UIs.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'nextjs',
                name: 'Next.JS',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
                tagline: 'Full-stack B2B client, vendor, and partner portals powered by Next.js.',
                description: 'Give your clients and vendors a blazing-fast self-service portal to view invoices, track orders, raise tickets, and download reports.',
                deliverables: [
                    'B2B Client & Vendor Self-Service Portals',
                    'Secure Server-Side Auth & Role Protection',
                    'Order Tracking, Invoices & Support Desk UI',
                    'Seamless Integration with Internal ERP APIs'
                ],
                idealFor: 'B2B enterprises offering self-service portals to dealers and clients.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'python',
                name: 'Python',
                type: 'Language',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
                tagline: 'Data-heavy ERP backends with automated document parsing and predictive analytics.',
                description: 'Use Python (Django/FastAPI) for ERP systems that process heavy financial datasets, automated OCR invoice reading, and smart forecasting.',
                deliverables: [
                    'Django / FastAPI Enterprise Data Backends',
                    'Automated OCR Invoice & PDF Data Extraction',
                    'Predictive Inventory & Revenue Forecasting',
                    'Automated Compliance & Audit Reporting'
                ],
                idealFor: 'Finance, manufacturing, healthcare, and data-intensive enterprise systems.',
                timeline: '6 – 10 Weeks'
            },
            {
                id: 'frappe',
                name: 'Frappe',
                type: 'Framework',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/frappe.svg',
                tagline: 'Custom ERPNext & Frappe Framework implementations tailored to your industry.',
                description: 'Get the full power of Frappe/ERPNext—Accounting, HR, Manufacturing, Inventory, and CRM—customized with your exact doctypes, print formats, and workflows.',
                deliverables: [
                    'End-to-End ERPNext Setup & Custom Frappe Apps',
                    'Custom Doctypes, Print Formats & Approval Workflows',
                    'GST Compliance, E-Invoicing & E-Way Bill Integration',
                    'Biometric Attendance & Third-Party API Sync'
                ],
                idealFor: 'Manufacturing, distribution, healthcare, retail chains, and trading firms.',
                timeline: '4 – 10 Weeks'
            }
        ]
    },

    'ai-consultancy': {
        slug: 'ai-consultancy',
        title: 'AI Consultancy',
        shortTitle: 'AI Solutions',
        badge: 'GENERATIVE AI & AUTOMATION',
        icon: 'bi-cpu',
        tagline: 'Custom AI agents, LLM integrations, and automated business workflows that save hundreds of manual hours.',
        stats: [
            { label: 'Typical Delivery', value: '2 – 6 Weeks' },
            { label: 'Data Privacy', value: 'Private & Secure' },
            { label: 'Impact', value: 'Up to 70% Time Saved' }
        ],
        subServices: [
            {
                id: 'generative-ai',
                name: 'Generative AI',
                type: 'LLM Integration',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/openai.svg',
                tagline: 'Embed GPT, Claude, or Gemini intelligence directly into your SaaS product or internal tools.',
                description: 'We build secure RAG (Retrieval-Augmented Generation) pipelines so AI answers accurately using your company documents, product catalogs, and databases.',
                deliverables: [
                    'Custom RAG Pipelines on Your Private Documents',
                    'OpenAI / Gemini / Anthropic / Open-Source LLMs',
                    'Automated Content, Summary & Report Generation',
                    'Hallucination Guardrails & Token Cost Optimization'
                ],
                idealFor: 'SaaS companies adding AI features and enterprises automating knowledge retrieval.',
                timeline: '2 – 5 Weeks'
            },
            {
                id: 'ai-chatbot',
                name: 'AI Chat bot',
                type: 'Conversational AI',
                iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/chatbot.svg',
                tagline: '24/7 intelligent WhatsApp & website AI assistants that qualify leads and resolve support.',
                description: 'Move beyond rigid button bots. Our conversational AI agents understand natural language, answer product questions, book appointments, and sync leads directly to your CRM.',
                deliverables: [
                    'Website & WhatsApp Business API AI Agents',
                    'Natural Multi-Language Customer Support',
                    'Automated Lead Qualification & Calendar Booking',
                    'Seamless Human Agent Handover When Needed'
                ],
                idealFor: 'E-commerce, real estate, healthcare, education, and B2B lead generation.',
                timeline: '2 – 4 Weeks'
            },
            {
                id: 'custom-ai-development',
                name: 'Custom AI Development',
                type: 'Model Engineering',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
                tagline: 'Bespoke AI systems engineered in Python for your unique domain challenges.',
                description: 'From document OCR extraction and smart search to custom recommendation engines and voice/vision pipelines, we build production AI tailored to your data.',
                deliverables: [
                    'Document & Invoice OCR Data Extraction',
                    'Semantic Vector Search Across Large Datasets',
                    'Custom Scoring, Matching & Recommendation Systems',
                    'Private Cloud or On-Premise Model Deployment'
                ],
                idealFor: 'Companies with proprietary datasets needing custom AI capabilities.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'machine-learning',
                name: 'Machine Learning',
                type: 'TensorFlow & PyTorch',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg',
                tagline: 'Predictive models for demand forecasting, churn detection, and anomaly alerts.',
                description: 'Turn historical business data into accurate predictions using TensorFlow, PyTorch, and Scikit-Learn—helping leadership make faster, smarter decisions.',
                deliverables: [
                    'Data Cleaning & Feature Engineering Pipelines',
                    'Sales, Demand & Inventory Forecasting Models',
                    'Customer Churn & Fraud Detection Scoring',
                    'Model Monitoring & Automated Retraining'
                ],
                idealFor: 'FinTech, logistics, retail chains, and data-rich enterprises.',
                timeline: '4 – 8 Weeks'
            },
            {
                id: 'ai-integration',
                name: 'AI Integration',
                type: 'APIs & Workflows',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
                tagline: 'Connect AI seamlessly into your existing CRM, ERP, website, or mobile app via fast APIs.',
                description: 'No need to rebuild your current software. We build high-speed FastAPI/Node microservices that plug AI capabilities right into your existing tools.',
                deliverables: [
                    'High-Speed FastAPI / Node.js AI Microservices',
                    'CRM, ERP & Helpdesk AI Copilot Plugins',
                    'Webhook-Driven Automated Data Enrichment',
                    'Secure API Key Management & Rate Limiting'
                ],
                idealFor: 'Teams wanting to upgrade existing software with smart AI capabilities.',
                timeline: '2 – 4 Weeks'
            },
            {
                id: 'ai-automation',
                name: 'AI Automation',
                type: 'Process Automation',
                iconUrl: 'https://www.vectorlogo.zone/logos/zapier/zapier-icon.svg',
                tagline: 'Eliminate repetitive manual tasks with end-to-end AI workflow automation.',
                description: 'Automate email triage, lead routing, invoice entry, social summaries, and cross-app data syncing so your team focuses on high-value work.',
                deliverables: [
                    'End-to-End Automated Lead & Onboarding Flows',
                    'AI Email, PDF & Spreadsheet Processing Pipelines',
                    'Multi-App Sync (WhatsApp, Slack, CRM, Sheets, ERP)',
                    'Error Alerts & Full Execution Audit Logs'
                ],
                idealFor: 'Operations teams looking to slash manual data entry and speed up response times.',
                timeline: '1 – 3 Weeks'
            }
        ]
    },

    'game-development': {
        slug: 'game-development',
        title: 'Game Development',
        shortTitle: 'Game Dev',
        badge: 'INTERACTIVE & IMMERSIVE GAMING',
        icon: 'bi-controller',
        tagline: 'Engaging 2D, 3D, mobile, and AR/VR games—from playable prototype to global store launch.',
        stats: [
            { label: 'Typical Delivery', value: '6 – 16 Weeks' },
            { label: 'Platforms', value: 'Mobile, PC & WebGL' },
            { label: 'Multiplayer', value: 'Real-Time Sync' }
        ],
        subServices: [
            {
                id: 'unity',
                name: 'Unity Development',
                type: 'Cross-Platform',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unity/unity-original.svg',
                tagline: 'High-performance 2D & 3D cross-platform games built on Unity Engine.',
                description: 'Build once and deploy to Android, iOS, PC, and WebGL with smooth C# gameplay mechanics, physics, leaderboards, and in-app monetization.',
                deliverables: [
                    'Smooth C# Gameplay Mechanics & Physics',
                    'Multiplayer Lobbies, Leaderboards & Cloud Saves',
                    'In-App Purchases (IAP) & AdMob/Unity Ads Setup',
                    'Performance Profiling for 60fps Mobile Play'
                ],
                idealFor: 'Mobile games, casual/hyper-casual titles, multiplayer card/board games, and simulations.',
                timeline: '6 – 14 Weeks'
            },
            {
                id: 'unreal-engine',
                name: 'Unreal Engine',
                type: 'AAA Quality',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/unrealengine/unrealengine-original.svg',
                tagline: 'Photorealistic 3D games and real-time architectural/training simulations on Unreal Engine.',
                description: 'Harness Lumen, Nanite, and C++/Blueprints for console-grade visuals, rich environments, and high-fidelity interactive experiences.',
                deliverables: [
                    'High-Fidelity 3D Environments & Lighting',
                    'C++ & Blueprint Gameplay Systems',
                    'Real-Time Architectural & Industrial Simulations',
                    'Dedicated Server & Multiplayer Networking'
                ],
                idealFor: 'PC/Console 3D games, VR training simulators, and photorealistic showcases.',
                timeline: '8 – 18 Weeks'
            },
            {
                id: 'godot',
                name: 'Godot',
                type: 'Game Engine',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/godot/godot-original.svg',
                tagline: 'Lightweight, royalty-free 2D/3D games and interactive web games built on Godot.',
                description: 'Zero engine licensing royalties with rapid iteration—perfect for crisp 2D indie games, gamified EdTech apps, and browser-based HTML5 games.',
                deliverables: [
                    'Zero-Royalty Cross-Platform Game Builds',
                    'Crisp 2D Pixel/Vector Art & Smooth Animations',
                    'HTML5 / WebGL Browser-Playable Games',
                    'Gamified Learning & Interactive Modules'
                ],
                idealFor: '2D indie games, EdTech gamification, and instant browser games.',
                timeline: '4 – 10 Weeks'
            },
            {
                id: 'mobile-games',
                name: 'Mobile Games',
                type: 'Android & iOS',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg',
                tagline: 'Addictive, touch-optimized Android & iOS games built for retention and store growth.',
                description: 'From puzzle, racing, and strategy games to real-time multiplayer card/board apps—engineered for low battery usage, fast downloads, and smooth touch controls.',
                deliverables: [
                    'Touch-First Controls & Adaptive Screen Scaling',
                    'Daily Rewards, Quests & Retention Loops',
                    'Firebase Auth, Analytics & LiveOps Config',
                    'Google Play & Apple App Store Launch'
                ],
                idealFor: 'Gaming startups, entertainment brands, and interactive promotional campaigns.',
                timeline: '6 – 12 Weeks'
            },
            {
                id: 'game-art',
                name: '2D/3D Game Art',
                type: 'Art & Animation',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/blender/blender-original.svg',
                tagline: 'Original characters, environments, UI/HUD, and rigged 3D animations crafted in Blender.',
                description: 'Give your game a memorable visual identity with optimized low-poly or stylized 3D models, PBR textures, particle VFX, and responsive game UI.',
                deliverables: [
                    '3D Character Modeling, Rigging & Animations',
                    '2D Sprites, Concept Art & Isometric Environments',
                    'Game UI/UX, Menus, Icons & HUD Assets',
                    'Game-Ready FBX/GLTF Optimization & VFX'
                ],
                idealFor: 'Game studios needing production-ready art assets or full visual direction.',
                timeline: '2 – 6 Weeks'
            },
            {
                id: 'ar-vr-games',
                name: 'AR/VR Games',
                type: 'Immersive Tech',
                iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/threejs/threejs-original.svg',
                tagline: 'Interactive Augmented Reality (AR) and Virtual Reality (VR) experiences for mobile & headsets.',
                description: 'Blend digital worlds with reality using ARCore, ARKit, WebXR, and Meta Quest VR—ideal for immersive gaming, virtual product try-ons, and enterprise training.',
                deliverables: [
                    'ARCore / ARKit Mobile AR Experiences',
                    'Meta Quest / SteamVR Interactive Applications',
                    'WebAR & 3D Product Viewers in Browser',
                    'Spatial Audio & Hand/Controller Tracking'
                ],
                idealFor: 'Immersive gaming, real estate virtual tours, retail AR, and interactive training.',
                timeline: '5 – 12 Weeks'
            }
        ]
    }
};

module.exports = {
    servicesData,
    getAllServices: () => Object.values(servicesData),
    getServiceBySlug: (slug) => servicesData[slug] || null
};
