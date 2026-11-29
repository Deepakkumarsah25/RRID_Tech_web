/**
 * projectModel.js
 * Comprehensive portfolio & case-study data for RID Tech Pvt Ltd.
 */

const projectModel = {
    categories: [
        { id: 'all', label: 'All Projects', count: 6 },
        { id: 'web', label: 'Web Platforms', count: 3 },
        { id: 'mobile', label: 'Mobile Apps', count: 2 },
        { id: 'ecommerce', label: 'E-Commerce & Sales', count: 1 }
    ],
    projects: [
        {
            id: 'nishad',
            category: 'web',
            categoryLabel: 'Public Advocacy & Social Platform',
            index: '01',
            title: 'Nishad Aarakshan Sankalp',
            subtitle: 'Official High-Traffic Community & Social Movement Digital Portal',
            description: 'A purpose-built public engagement portal developed to connect, inform, and mobilize community members across the state. Engineered for high concurrency during mass public campaigns, the platform features structured online registration forms, dynamic press archives, responsive media galleries, and high-performance cloud hosting.',
            image: '/assets/images/project-nishad.png',
            liveUrl: 'https://nishadaarakshansankalp.com/',
            isLive: true,
            displayUrl: 'nishadaarakshansankalp.com',
            deviceType: 'browser',
            tags: ['Public Portal', 'Online Registration', 'Dynamic Press CMS', 'High-Concurrency CDN'],
            metrics: [
                { label: 'Uptime SLA', value: '99.98%' },
                { label: 'Page Speed', value: '< 1.2s' },
                { label: 'Device Support', value: '100% Mobile Ready' }
            ]
        },
        {
            id: 'ridtech',
            category: 'web',
            categoryLabel: 'Corporate Tech Platform & SaaS',
            index: '02',
            title: 'RID Tech Corporate Platform',
            subtitle: 'Enterprise IT Software & Full-Cycle Digital Engineering Suite',
            description: 'The flagship digital presence for RID Tech Pvt Ltd, embodying engineering rigor and modern digital craft. Built on an enterprise Node.js MVC architecture with unified typography, lightning-fast rendering, interactive service matrices, automated customer consultation pipelines, and rich micro-interactions.',
            image: '/assets/images/project-ridtech.png',
            liveUrl: 'https://ridtech.in/',
            isLive: true,
            displayUrl: 'ridtech.in',
            deviceType: 'browser',
            tags: ['Enterprise Architecture', 'Full-Stack Node.js', 'Automated Lead Engine', 'Responsive Viewports'],
            metrics: [
                { label: 'Speed Score', value: '98/100' },
                { label: 'Architecture', value: 'Modular MVC' },
                { label: 'Response SLA', value: '< 2hr Dedicated' }
            ]
        },
        {
            id: 'vipparty',
            category: 'web',
            categoryLabel: 'Political Campaign Portal',
            index: '03',
            title: 'VIP Party Official Web Portal',
            subtitle: 'Scalable Cloud-Hosted Campaign Portal & Volunteer Network',
            description: 'A modern political party web ecosystem designed for voter engagement, volunteer recruitment, and digital campaigning. Features dynamic press statement distribution, multimedia rally coverage, manifesto documentation, and resilient deployment on Render cloud infrastructure.',
            image: '/assets/images/project-vipparty.png',
            liveUrl: 'https://vippartyin.onrender.com/',
            isLive: true,
            displayUrl: 'vippartyin.onrender.com',
            deviceType: 'browser',
            tags: ['Reactive Web Hub', 'Render Cloud Host', 'Media Archives', 'Volunteer Onboarding'],
            metrics: [
                { label: 'Hosting', value: 'Render Cloud' },
                { label: 'Availability', value: 'High' },
                { label: 'Accessibility', value: 'AA Grade' }
            ]
        },
        {
            id: 'vipparty-app',
            category: 'mobile',
            categoryLabel: 'Native Mobile Application',
            index: '04',
            title: 'VIP Party Mobile App',
            subtitle: 'Native Smartphone Application for Field Workers & Supporters',
            description: 'The native smartphone counterpart to the VIP Party digital network, engineered for grassroots organizers and party workers. Delivers instant broadcast push notifications, live campaign feeds, localized party announcements, candidate directories, and lightweight offline access.',
            image: '/assets/images/project-vipparty-app.png',
            liveUrl: null,
            isLive: false,
            displayUrl: 'iOS & Android Native App',
            deviceType: 'mobile',
            tags: ['Cross-Platform Mobile', 'Push Notification Engine', 'Field Worker Connect', 'Live Feeds'],
            metrics: [
                { label: 'Ecosystem', value: 'Android & iOS' },
                { label: 'Push Sync', value: 'Sub-second' },
                { label: 'Interface', value: 'Adaptive Mobile' }
            ]
        },
        {
            id: 'vks-app',
            category: 'mobile',
            categoryLabel: 'Messaging & Broadcast Engine',
            index: '05',
            title: 'VKS Chat & Multi-Broadcast App',
            subtitle: 'Real-Time Communication Platform with Mass Broadcast Engine',
            description: 'A high-performance communication platform inspired by modern messaging architectures, purpose-built with a powerful multi-broadcast engine. Empowers users to broadcast media, documents, and updates to thousands of recipients simultaneously, alongside private 1-on-1 end-to-end socket messaging.',
            image: '/assets/images/project-vks-app.png',
            liveUrl: null,
            isLive: false,
            displayUrl: 'WebSockets Real-Time Chat Engine',
            deviceType: 'mobile',
            tags: ['Instant 1-to-1 Chat', 'Mass Multi-Broadcast', 'Low-Latency Sockets', 'Rich Media Sharing'],
            metrics: [
                { label: 'Broadcast Reach', value: 'Multi-Recipient Mass' },
                { label: 'Socket Latency', value: '< 25ms' },
                { label: 'Security', value: 'Encrypted Stream' }
            ]
        },
        {
            id: 'danamil',
            category: 'ecommerce',
            categoryLabel: 'E-Commerce & Digital Marketing',
            index: '06',
            title: 'Danamil Web Platform',
            subtitle: 'Business-Oriented Digital Marketing & Product Sales Platform',
            description: 'A commercial sales engine built to drive online marketing conversions and product sales. Combines an intuitive product catalog, checkout and payment processing workflows, integrated marketing attribution funnels, and real-time sales reporting for rapid business growth.',
            image: '/assets/images/project-danamil-web.png',
            liveUrl: null,
            isLive: false,
            displayUrl: 'Online Marketing & Sales Platform',
            deviceType: 'browser',
            tags: ['Sales Conversion Funnel', 'Product Catalog Engine', 'Payment Gateways', 'Marketing Analytics'],
            metrics: [
                { label: 'Core Objective', value: 'Sales & Growth' },
                { label: 'Checkout UX', value: 'Frictionless' },
                { label: 'Analytics', value: 'Realtime Tracking' }
            ]
        }
    ]
};

module.exports = projectModel;
