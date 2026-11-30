/**
 * serviceModel.js
 * Structured service catalog and 9-card detail modules for /services and /services/:slug.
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

const serviceModel = {
    hero: {
        badge: 'RID TECH SERVICES • ENTERPRISE SOLUTIONS',
        title: 'Software Engineering, AI, Cloud & Digital Growth Services',
        subtitle: 'From high-throughput web and mobile platforms to intelligent automation, digital growth campaigns, and franchise partnerships—engineered around your exact business goals.'
    },

    overview: {
        eyebrow: 'OUR SERVICE ARCHITECTURE • RID TECH PVT. LTD.',
        headline: 'Tailored Software Engineering Built Around Your Exact Business Vision',
        lead: 'As a specialized IT & product engineering company, RID TECH PVT LTD bridges the gap between ambitious business ideas and dependable production-grade execution.',
        sublead: 'Operating from our development studio in Indrapuri, Bhopal, MP, we serve startups, SMEs, and modern enterprises worldwide—delivering resilient architectures, clear sprints, and measurable digital growth.'
    },

    overviewStats: [
        { number: '150+', label: 'Software Projects Shipped' },
        { number: '99.8%', label: 'Client Satisfaction SLA' },
        { number: '50+', label: 'Dedicated Tech Architects' },
        { number: '24/7', label: 'Continuous Enterprise Support' }
    ],

    categories: [
        {
            id: 'product-engineering',
            index: '01',
            eyebrow: '01 / PRODUCT ENGINEERING',
            title: 'Product Engineering',
            subtitle: 'End-to-end digital product development built for speed, reliability, security, and long-term scalability.',
            theme: 'light',
            columnsDesktop: 3,
            items: [
                {
                    slug: 'web-development',
                    icon: 'globe',
                    title: 'Web Development',
                    desc: 'High-performance websites, business portals and scalable web applications built with modern full-stack architectures.',
                    tags: ['React & Next.js', 'Business Portals', 'Responsive Web'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/web-development',
                    contactHref: '/contact?service=Enterprise%20Web%20Application%20Development#query-form',
                    cards: makeCards([
                        ['globe', 'Custom Corporate Web Portals', 'Clean, fast-loading brand and operational portals engineered around your business structure and audience flows.', 'Custom Architecture', 'Web Core'],
                        ['code', 'React, Next.js & Modern Frontends', 'Component-driven interfaces built for instant transitions, responsive layouts, and maintainable frontend codebases.', 'SSR & SPA Ready', 'Frontend'],
                        ['server', 'Node.js & Express Backends', 'Structured server rendering, MVC routing, and reliable request handling engineered for high daily traffic.', 'MVC Routing', 'Backend'],
                        ['layers', 'Role-Based Admin Dashboards', 'Dedicated management panels enabling your team to update pages, review inquiries, and manage content securely.', 'RBAC Controls', 'Admin UI'],
                        ['trendingUp', 'Performance & Speed Optimization', 'Clean asset bundling, image optimization, and minimal render blocking for sub-second first meaningful paint.', 'Fast Load Times', 'Speed'],
                        ['shield', 'HTTPS, Validation & Data Security', 'Input sanitization, parameterized database queries, and secure form handling across every user touchpoint.', 'Input Hardening', 'Security'],
                        ['checkSquare', 'Cross-Browser & Responsive QA', 'Verified visual alignment and touch usability across desktop, laptop, tablet, and smartphone viewports.', 'Multi-Viewport QA', 'Quality'],
                        ['database', 'CMS & Dynamic Database Integration', 'Connected MongoDB and SQL data models keeping your catalog, projects, and leads structured and searchable.', 'Live Data Sync', 'Database'],
                        ['wrench', 'Zero-Downtime Cloud Deployment', 'Production builds configured with environment separation, health checks, and clean release workflows.', 'Release Pipeline', 'DevOps']
                    ])
                },
                {
                    slug: 'mobile-app-development',
                    icon: 'smartphone',
                    title: 'Mobile App Development',
                    desc: 'Native and cross-platform Android and iOS mobile applications engineered for smooth UX and dependable performance.',
                    tags: ['Android & iOS', 'Flutter & React Native', 'Push & Offline'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/mobile-app-development',
                    contactHref: '/contact?service=Mobile%20Application%20Development%20(iOS%20%26%20Android)#query-form',
                    cards: makeCards([
                        ['smartphone', 'Android & iOS App Engineering', 'Smooth 60fps mobile applications tailored for both Google Play and Apple App Store form factors.', 'Dual Platform', 'Mobile'],
                        ['layers', 'Flutter & React Native Codebases', 'Unified cross-platform architecture accelerating time-to-market while preserving native gesture fluidity.', 'Shared Logic', 'Cross-Platform'],
                        ['palette', 'Thumb-Friendly Mobile UI Flows', 'Ergonomic navigation structures, clear typography, and intuitive onboarding tested for one-handed mobile use.', 'Mobile Ergonomics', 'UX Design'],
                        ['megaphone', 'Real-Time Push Notifications', 'Targeted alerts, broadcast updates, and deep links bringing users back to timely actions inside your app.', 'FCM & APNs Sync', 'Engagement'],
                        ['database', 'Offline-First Local Persistence', 'Cached views and queued state synchronization so field teams stay productive even on low-connectivity networks.', 'Local Sync Cache', 'Resilience'],
                        ['server', 'REST & WebSocket Mobile APIs', 'Lightweight, battery-efficient API contracts connecting your mobile app securely to centralized backends.', 'Low-Latency JSON', 'API Sync'],
                        ['shield', 'Biometric & Token Authentication', 'Encrypted session storage, OTP flows, and secure token refresh keeping user accounts protected.', 'JWT & Secure Store', 'Auth'],
                        ['checkSquare', 'Device & OS Matrix Testing', 'Structured testing across screen densities, OS versions, and network conditions before store release.', 'Device Validation', 'QA Testing'],
                        ['wrench', 'Store Submission & Release Ops', 'App store assets, build signing, versioning, and phased rollout support for Google Play and App Store.', 'Store Publishing', 'Launch']
                    ])
                },
                {
                    slug: 'custom-software-development',
                    icon: 'code',
                    title: 'Custom Software Development',
                    desc: 'Tailored software solutions for business operations and automation, built specifically around your internal workflows.',
                    tags: ['Bespoke Logic', 'Full IP Ownership', 'Agile Sprints'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/custom-software-development',
                    contactHref: '/contact?service=Custom%20API%20%26%20Microservices%20Integration#query-form',
                    cards: makeCards([
                        ['compass', 'Workflow Discovery & Blueprinting', 'Detailed mapping of your existing operational steps to eliminate bottlenecks and manual handoffs.', 'Scope Alignment', 'Discovery'],
                        ['code', '100% Bespoke Source Code', 'Purpose-written modules tailored to your business rules with clean separation of concerns and zero templates.', 'Clean Codebase', 'Ownership'],
                        ['shield', 'Full IP & Repository Transfer', 'Complete ownership of repositories, documentation, and deployment configs maintained under strict NDA.', '100% Client IP', 'Governance'],
                        ['layers', 'Modular Domain Architecture', 'Maintainable service layers built so new departments, roles, and rules plug in without rewrites.', 'Extensible Core', 'Architecture'],
                        ['database', 'Structured Audit & Record Logs', 'Track approvals, edits, and operational history cleanly across users with searchable records.', 'Audit Trails', 'Compliance'],
                        ['plug', 'Legacy Data Import & Migration', 'Safe scripts to normalize spreadsheets and existing records into a unified structured database.', 'Data Onboarding', 'Migration'],
                        ['bot', 'Automated Internal Notifications', 'Rule-based email, WhatsApp, and dashboard alerts keeping teams updated on critical milestones.', 'Event Triggers', 'Automation'],
                        ['checkSquare', '2-Week Sprint Staging Previews', 'Iterative delivery milestones allowing your stakeholders to review live working builds every sprint.', 'Agile Visibility', 'Delivery'],
                        ['headphones', 'Handover Docs & Long-Term SLA', 'Technical runbooks, team walkthroughs, and ongoing maintenance options after production rollout.', 'Runbooks & SLA', 'Support']
                    ])
                },
                {
                    slug: 'ecommerce-development',
                    icon: 'shoppingBag',
                    title: 'E-commerce Development',
                    desc: 'Scalable online stores and complete e-commerce platforms featuring seamless checkout flows and inventory control.',
                    tags: ['Storefronts', 'Payment Gateways', 'Order Tracking'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/ecommerce-development',
                    contactHref: '/contact?service=Enterprise%20Web%20Application%20Development#query-form',
                    cards: makeCards([
                        ['shoppingBag', 'High-Conversion Product Catalogs', 'Fast filtering, variant selectors, and rich visual product pages designed for smooth shopper discovery.', 'Variant Search', 'Storefront'],
                        ['palette', 'Streamlined Cart & Checkout UX', 'Friction-free guest and logged-in checkout flows minimizing drop-offs across mobile and desktop.', 'Quick Checkout', 'Conversion'],
                        ['shield', 'Secure Payment Gateway Integration', 'Verified payment flows supporting UPI, cards, netbanking, and webhook payment confirmations.', 'Webhook Verified', 'Payments'],
                        ['database', 'Real-Time Stock & SKU Management', 'Centralized inventory counts, low-stock alerts, and category management for clean merchandising.', 'Inventory Sync', 'Operations'],
                        ['trendingUp', 'Order Lifecycle & Shipment Status', 'End-to-end order tracking from placement and packing to dispatch notifications for customers.', 'Order Pipeline', 'Fulfillment'],
                        ['megaphone', 'Promo Codes & Dynamic Pricing', 'Configurable coupon rules, bundle discounts, and seasonal campaign landing sections.', 'Discount Engine', 'Growth'],
                        ['smartphone', 'Mobile-First Shopping Experience', 'Touch-optimized carousels, sticky add-to-cart controls, and crisp responsive product galleries.', 'Mobile UX', 'Responsive'],
                        ['server', 'Invoice Generation & Customer Portals', 'Downloadable GST/order receipts, saved addresses, and self-service order history dashboards.', 'Buyer Portal', 'Account'],
                        ['wrench', 'High-Traffic Storefront Readiness', 'Asset caching and optimized media delivery engineered to stay responsive during campaign peaks.', 'Peak Readiness', 'Performance']
                    ])
                },
                {
                    slug: 'enterprise-application-development',
                    icon: 'building',
                    title: 'Enterprise Application Development',
                    desc: 'Advanced ERP, CRM and enterprise management systems unifying operations, permissions, and executive reporting.',
                    tags: ['ERP & CRM', 'Role-Based Access', 'Operations Portals'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/enterprise-application-development',
                    contactHref: '/contact?service=Enterprise%20Web%20Application%20Development#query-form',
                    cards: makeCards([
                        ['building', 'Unified ERP & Operations Hubs', 'Replace fragmented spreadsheets with a single web portal coordinating inventory, billing, and staffing.', 'Single Source', 'ERP Core'],
                        ['users', 'Custom CRM & Lead Pipelines', 'Track client inquiries, follow-ups, proposals, and account owners with clear stage visibility.', 'Sales Workflow', 'CRM'],
                        ['shield', 'Granular Role-Based Permissions', 'Strict department, branch, and approval-level access matrices protecting sensitive operational records.', 'RBAC Security', 'Access'],
                        ['trendingUp', 'Executive KPI & Analytics Views', 'Clear summary dashboards turning daily transactions into exportable operational insights.', 'Live Metrics', 'Reporting'],
                        ['layers', 'Multi-Branch & Department Support', 'Consistent data isolation and cross-branch rollups tailored to growing multi-location organizations.', 'Multi-Unit Sync', 'Scale'],
                        ['plug', 'Accounting & Third-Party Connectors', 'Structured export formats and webhook sync linking ERP records cleanly with external systems.', 'System Bridges', 'Integration'],
                        ['database', 'Automated Backup & Integrity Rules', 'Schema validation, relational constraints, and scheduled snapshot backups for business continuity.', 'Data Safety', 'Continuity'],
                        ['checkSquare', 'Approval Chains & Task Routing', 'Configurable multi-step sign-offs for purchase orders, discounts, and internal requests.', 'Governance Flow', 'Controls'],
                        ['headphones', 'Dedicated Enterprise Onboarding', 'Staff training sessions, role guides, and structured post-launch SLA assistance.', 'Team Rollout', 'Support']
                    ])
                },
                {
                    slug: 'saas-development',
                    icon: 'layers',
                    title: 'SaaS Development',
                    desc: 'Cloud-based software products and subscription platforms architected for multi-tenant reliability and growth.',
                    tags: ['Multi-Tenant', 'Subscription Billing', 'Cloud Scale'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/saas-development',
                    contactHref: '/contact?service=Cloud%20SaaS%20Platform%20Engineering#query-form',
                    cards: makeCards([
                        ['layers', 'Multi-Tenant Data Architecture', 'Clean tenant isolation strategies separating customer workspaces reliably within a unified platform.', 'Tenant Isolation', 'SaaS Core'],
                        ['users', 'Self-Serve Onboarding & Team Invites', 'Workspace setup wizards, role invites, and organization profile settings built for rapid adoption.', 'Fast Activation', 'Onboarding'],
                        ['shoppingBag', 'Subscription Plans & Billing Hooks', 'Tiered feature gating, trial states, invoice records, and webhook-driven subscription renewals.', 'Plan Entitlements', 'Monetization'],
                        ['globe', 'Tenant Custom Subdomains & Branding', 'Clean workspace routing and customizable branding options for B2B SaaS customers.', 'White-Label Ready', 'Experience'],
                        ['server', 'Public APIs & Developer Webhooks', 'Token-authenticated endpoints allowing customers to extend and connect your SaaS product.', 'API Platform', 'Ecosystem'],
                        ['trendingUp', 'Usage Metering & Super-Admin Console', 'Operator views monitoring tenant sign-ups, plan utilization, and platform health in one place.', 'SaaS Telemetry', 'Operations'],
                        ['shield', 'Security Hardening & Session Control', 'Password hashing, CSRF protection, rate limiting, and audit logs tailored for SaaS trust.', 'Tenant Security', 'Compliance'],
                        ['cloud', 'Horizontal Cloud Scaling Readiness', 'Stateless application tiers built for clean horizontal scaling as subscriber counts climb.', 'Cloud Elastic', 'Scalability'],
                        ['wrench', 'Continuous Feature Release Cadence', 'Feature-flagged rollout patterns and automated CI pipelines for safe weekly product updates.', 'Zero-Downtime Push', 'Velocity']
                    ])
                }
            ]
        },
        {
            id: 'design-cloud-intelligence',
            index: '02',
            eyebrow: '02 / DESIGN, CLOUD & INTELLIGENCE',
            title: 'Design, Cloud & Intelligence',
            subtitle: 'Human-centered interface systems, resilient backend cloud foundations, and practical AI-driven workflows.',
            theme: 'slate',
            columnsDesktop: 3,
            items: [
                {
                    slug: 'ui-ux-design',
                    icon: 'palette',
                    title: 'UI/UX Design',
                    desc: 'Modern interfaces, user experiences and conversion-focused designs validated through interactive wireframes and design systems.',
                    tags: ['Figma Prototypes', 'Design Systems', 'User Flows'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/ui-ux-design',
                    contactHref: '/contact?service=UI%2FUX%20Design%20%26%20Frontend%20Engineering#query-form',
                    cards: makeCards([
                        ['compass', 'User Journey & Information Architecture', 'Clear page hierarchies and navigation paths reducing cognitive friction for first-time visitors.', 'IA Mapping', 'Strategy'],
                        ['layers', 'Low & High-Fidelity Wireframing', 'Structured screen blueprints locking down layout priority before visual styling begins.', 'Layout Structure', 'Wireframes'],
                        ['palette', 'Interactive Clickable Figma Prototypes', 'Testable screen-to-screen flows letting stakeholders experience user journeys prior to engineering.', 'Clickable Flows', 'Prototyping'],
                        ['code', 'Reusable UI Component Libraries', 'Consistent button states, form fields, modals, cards, and spacing tokens built for developer handoff.', 'Design Tokens', 'System UI'],
                        ['smartphone', 'Responsive Mobile & Tablet Adaptation', 'Thoughtful breakpoint rules ensuring dense dashboards and landing pages scale cleanly to every screen.', 'Adaptive Grids', 'Responsive'],
                        ['trendingUp', 'Conversion-Focused Landing Hierarchy', 'Scannable headings, clear calls-to-action, and high-contrast visual focus driving measurable inquiries.', 'CTA Clarity', 'Conversion'],
                        ['checkSquare', 'Contrast & Accessibility Hygiene', 'Legible typography ratios, visible focus rings, and predictable interactive feedback states.', 'WCAG Mindful', 'Usability'],
                        ['sparkles', 'Clean Micro-Interactions & Motion Specs', 'Purposeful hover and transition cues enhancing responsiveness without visual clutter.', 'Subtle Motion', 'Polish'],
                        ['users', 'Developer-Ready Handoff Specs', 'Organized Figma assets, SVG icon exports, and exact CSS specifications accelerating frontend builds.', 'Clean Handoff', 'Collaboration']
                    ])
                },
                {
                    slug: 'ai-machine-learning',
                    icon: 'cpu',
                    title: 'AI & Machine Learning',
                    desc: 'Intelligent applications, predictive systems and AI-powered solutions designed to turn business data into clear action.',
                    tags: ['LLM Integration', 'Smart Assistants', 'Predictive Models'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/ai-machine-learning',
                    contactHref: '/contact?service=AI%20%26%20Workflow%20Automation%20Systems#query-form',
                    cards: makeCards([
                        ['cpu', 'Custom LLM Feature Integrations', 'Embed reliable language understanding, drafting, and summarization into existing web and internal tools.', 'LLM APIs', 'Generative AI'],
                        ['bot', 'Domain Knowledge Assistants', 'Structured retrieval over your company docs and service catalogs for accurate customer answers.', 'Knowledge Search', 'Assistants'],
                        ['database', 'Document & Form Data Extraction', 'Automated parsing of PDFs, invoices, and structured submissions directly into your CRM or ERP.', 'Smart Parsing', 'Data Capture'],
                        ['trendingUp', 'Classification & Scoring Pipelines', 'Prioritize incoming support tickets, leads, or catalog items automatically using clear scoring signals.', 'Smart Triage', 'ML Flows'],
                        ['server', 'Python & FastAPI Model Serving', 'Clean microservice wrappers exposing ML inference reliably behind authenticated REST endpoints.', 'Model APIs', 'Inference'],
                        ['shield', 'Guardrails & Prompt Validation', 'Structured schema outputs, rate limits, and validation checks preventing malformed downstream data.', 'Output Schemas', 'Safety'],
                        ['layers', 'Human-in-the-Loop Review Queues', 'Approval screens letting staff verify AI suggestions before customer dispatch or database commit.', 'Controlled AI', 'Governance'],
                        ['checkSquare', 'Accuracy Evaluation Benchmarks', 'Golden test sets validating response quality and edge cases across prompt or model updates.', 'Eval Suites', 'Quality'],
                        ['wrench', 'Usage Monitoring & Cost Controls', 'Token tracking, request caching, and latency logging keeping AI features predictable in production.', 'Observability', 'Operations']
                    ])
                },
                {
                    slug: 'ai-business-automation',
                    icon: 'bot',
                    title: 'AI & Business Automation',
                    desc: 'Smart bots, automated workflows and intelligent business processes eliminating repetitive manual bottlenecks 24/7.',
                    tags: ['Workflow Bots', 'WhatsApp & Email Sync', 'Lead Automation'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/ai-business-automation',
                    contactHref: '/contact?service=AI%20%26%20Workflow%20Automation%20Systems#query-form',
                    cards: makeCards([
                        ['bot', '24/7 Inquiry Capture Bots', 'Instant structured greeting and scope collection on web and messaging channels around the clock.', 'Always-On Intake', 'Lead Bot'],
                        ['megaphone', 'WhatsApp & Email Follow-Up Flows', 'Automated confirmation messages, reminders, and team notifications triggered on form submissions.', 'Omnichannel Sync', 'Messaging'],
                        ['plug', 'CRM & Webhook Orchestration', 'Connect web forms, sheets, payment notices, and CRMs seamlessly with zero copy-paste work.', 'Webhook Bridges', 'Sync'],
                        ['code', 'Scheduled Report & Digest Jobs', 'Automated daily or weekly summary dispatches for sales leads, orders, and operational activity.', 'Cron Automation', 'Reporting'],
                        ['layers', 'Intelligent Lead Qualification', 'Collect project type, timeline, and budget cues automatically before routing to your team.', 'Smart Routing', 'Qualification'],
                        ['database', 'Automated Record Enrichment', 'Standardize phone formatting, tag categories, and deduplicate entries cleanly in your database.', 'Clean Records', 'Data Hygiene'],
                        ['shield', 'Idempotent Retries & Error Alerts', 'Dead-letter logging and safe retry rules ensuring automated jobs never silently drop customer leads.', 'Reliable Queues', 'Resilience'],
                        ['trendingUp', 'Operational Time-Saving Audits', 'Identify manual repetitive tasks across sales and support teams for targeted workflow automation.', 'Process ROI', 'Strategy'],
                        ['headphones', 'Ongoing Bot Tuning & Expansion', 'Refine conversation paths and add new triggers smoothly as your offerings evolve.', 'Continuous Tuning', 'Maintenance']
                    ])
                },
                {
                    slug: 'cloud-solutions',
                    icon: 'cloud',
                    title: 'Cloud Solutions',
                    desc: 'Cloud infrastructure, hosting and scalable cloud applications engineered for availability across modern cloud providers.',
                    tags: ['AWS & Google Cloud', 'Scalable Hosting', 'High Availability'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/cloud-solutions',
                    contactHref: '/contact?service=Technical%20Audit%20%26%20DevOps%20Consulting#query-form',
                    cards: makeCards([
                        ['cloud', 'Cloud Architecture Provisioning', 'Right-sized compute, storage, and managed databases configured across AWS, Google Cloud, or Render.', 'Cloud Foundations', 'Infrastructure'],
                        ['globe', 'CDN & Global Asset Caching', 'Static media, videos, and bundles served cleanly via edge caching for responsive global load speeds.', 'Edge Delivery', 'CDN'],
                        ['shield', 'SSL/TLS & Network Firewall Rules', 'End-to-end HTTPS encryption, private subnet boundaries, and least-privilege IAM configurations.', 'Network Hardening', 'Security'],
                        ['database', 'Managed Cloud Database Hosting', 'Atlas and managed Postgres setups with automated backups, indexing, and connection pooling.', 'Managed Data', 'Databases'],
                        ['server', 'Auto-Scaling Application Services', 'Stateless Node.js and API services built to scale cleanly during traffic spikes.', 'Elastic Compute', 'Scalability'],
                        ['wrench', 'Environment Parity (Dev / Staging / Prod)', 'Isolated staging environments matching production behavior for safe pre-launch verification.', 'Clean Environments', 'Governance'],
                        ['trendingUp', 'Cost Optimization & Resource Audits', 'Eliminate idle compute waste and oversize tiers while maintaining comfortable headroom.', 'Right-Sized Spend', 'Cloud FinOps'],
                        ['checkSquare', 'Automated Snapshot & Recovery Plans', 'Tested backup retention schedules protecting critical business data against accidental loss.', 'Disaster Recovery', 'Backup'],
                        ['headphones', 'Uptime Alerting & Health Checks', 'Continuous endpoint probes notifying engineers immediately if response times or services degrade.', 'Health Probes', 'Monitoring']
                    ])
                },
                {
                    slug: 'backend-api-development',
                    icon: 'server',
                    title: 'Backend & API Development',
                    desc: 'Secure APIs, microservices and scalable backend architecture connecting web apps, mobile clients, and third-party tools.',
                    tags: ['Node.js & Python', 'REST & GraphQL', 'Microservices'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/backend-api-development',
                    contactHref: '/contact?service=Custom%20API%20%26%20Microservices%20Integration#query-form',
                    cards: makeCards([
                        ['server', 'Clean RESTful & GraphQL Endpoints', 'Predictable resource schemas, status codes, and pagination built for web and mobile clients.', 'Clean Contracts', 'API Design'],
                        ['code', 'Node.js, Express & Python Services', 'Modular controllers, service layers, and validation middleware engineered for clarity and speed.', 'Modular Layers', 'Runtime'],
                        ['shield', 'JWT, OAuth & API Key Security', 'Signed access tokens, scoped permissions, and rate limiting protecting every endpoint.', 'Token Auth', 'Security'],
                        ['database', 'High-Throughput Query & Index Tuning', 'Lean database pipelines, proper compound indexes, and aggregation tuning preventing slow lookups.', 'Indexed Queries', 'Data Layer'],
                        ['plug', 'Third-Party Payment & SaaS Webhooks', 'Verified webhook signature handling and fault-tolerant integrations with external providers.', 'Webhook Sync', 'Connectors'],
                        ['layers', 'Background Job & Queue Processing', 'Offload emails, PDF generation, and heavy sync tasks safely from user-facing request paths.', 'Async Workers', 'Queues'],
                        ['checkSquare', 'Contract Validation & Schema Guards', 'Strict request payload verification returning actionable 4xx feedback before corrupting state.', 'Payload Guards', 'Reliability'],
                        ['globe', 'Interactive API Documentation', 'Clear endpoint specs and example payloads helping frontend and mobile teams integrate fast.', 'OpenAPI Docs', 'DX'],
                        ['wrench', 'Structured Logging & Request Tracing', 'Clear error telemetry and request timing logs making production troubleshooting straightforward.', 'Clean Logs', 'Diagnostics']
                    ])
                },
                {
                    slug: 'devops-deployment',
                    icon: 'wrench',
                    title: 'DevOps & Deployment',
                    desc: 'CI/CD pipelines, server management and automated deployments supporting zero-downtime releases and monitoring.',
                    tags: ['Docker & CI/CD', 'GitHub Actions', 'Zero Downtime'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/devops-deployment',
                    contactHref: '/contact?service=Technical%20Audit%20%26%20DevOps%20Consulting#query-form',
                    cards: makeCards([
                        ['wrench', 'GitHub Actions CI/CD Workflows', 'Automated test, lint, and build verification pipelines running cleanly on every commit and PR.', 'CI Pipelines', 'Automation'],
                        ['layers', 'Docker Containerization', 'Consistent containerized runtime images eliminating environment drift across developer machines and servers.', 'Container Builds', 'Docker'],
                        ['cloud', 'Zero-Downtime Rolling Deployments', 'Blue-green and rolling release setups swapping live traffic smoothly without user disruption.', 'Live Swaps', 'Releases'],
                        ['shield', 'Secrets & Environment Management', 'Encrypted `.env` and secret stores keeping API keys and database credentials out of source control.', 'Vault Hygiene', 'Security'],
                        ['server', 'Nginx Reverse Proxy & Process Control', 'Clean port routing, compression, PM2 cluster setups, and graceful restart configurations.', 'Proxy & PM2', 'Runtime Ops'],
                        ['database', 'Safe Schema & Migration Rollouts', 'Backward-compatible database updates coordinated cleanly alongside application code releases.', 'Safe Migrations', 'Data Ops'],
                        ['trendingUp', 'Build Time & Bundle Optimization', 'Artifact caching and slim production layers reducing deployment wait times significantly.', 'Fast Builds', 'Efficiency'],
                        ['checkSquare', 'Instant Rollback Readiness', 'Versioned build tags enabling rapid recovery to known-good releases whenever needed.', 'Safe Recovery', 'Resilience'],
                        ['headphones', 'Server Hardening & Patch Routine', 'Firewall configuration, SSH key controls, and scheduled dependency security updates.', 'Host Security', 'Operations']
                    ])
                }
            ]
        },
        {
            id: 'digital-growth-marketing',
            index: '03',
            eyebrow: '03 / DIGITAL GROWTH & MARKETING',
            title: 'Digital Growth & Marketing',
            subtitle: 'Strategic growth execution designed to strengthen online discoverability, audience engagement, and qualified inquiries.',
            theme: 'navy',
            columnsDesktop: 2,
            items: [
                {
                    slug: 'digital-marketing',
                    icon: 'megaphone',
                    title: 'Digital Marketing',
                    desc: 'Complete digital strategies to grow your online business across search, social, and conversion-focused landing funnels.',
                    tags: ['Growth Strategy', 'Lead Funnels', 'Analytics'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/digital-marketing',
                    contactHref: '/contact?service=Enterprise%20Web%20Application%20Development#query-form',
                    cards: makeCards([
                        ['compass', 'Go-To-Market Digital Strategy', 'Channel planning aligned with your target audience, service positioning, and monthly lead targets.', 'Channel Mix', 'Strategy'],
                        ['globe', 'High-Converting Landing Pages', 'Focused campaign pages pairing clear value propositions with fast inquiry capture forms.', 'Campaign Funnels', 'Landing UI'],
                        ['megaphone', 'Search & Paid Social Campaigns', 'Targeted ad creatives across search and social feeds driving qualified traffic to your offerings.', 'Targeted Ads', 'Acquisition'],
                        ['share2', 'Multi-Platform Content Calendar', 'Consistent visual posts, product highlights, and brand storytelling tailored to each platform.', 'Brand Voice', 'Social Content'],
                        ['bot', 'CRM & WhatsApp Lead Capture Sync', 'Instant routing of campaign inquiries to sales dashboards and automated WhatsApp welcomes.', 'Instant Follow-Up', 'Lead Ops'],
                        ['target', 'Audience Segmentation & Retargeting', 'Structured retargeting lists re-engaging high-intent visitors across key decision stages.', 'Funnel Retention', 'Retargeting'],
                        ['trendingUp', 'Conversion Rate Optimization (CRO)', 'Headline, CTA placement, and form-friction refinements lifting visitor-to-inquiry conversion.', 'Form Optimization', 'CRO'],
                        ['database', 'UTM Tracking & Attribution Clarity', 'Clean campaign tagging showing exactly which channels and creatives generate real project inquiries.', 'Source Attribution', 'Tracking'],
                        ['checkSquare', 'Clear Monthly Performance Reporting', 'Transparent campaign breakdowns reviewing spend, click efficiency, and inquiry volume.', 'Metric Reviews', 'Insights']
                    ])
                },
                {
                    slug: 'seo',
                    icon: 'trendingUp',
                    title: 'Search Engine Optimization (SEO)',
                    desc: 'Improve search visibility, organic traffic and website rankings through clean site structure, speed optimization, and content focus.',
                    tags: ['On-Page SEO', 'Technical Speed', 'Organic Visibility'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/seo',
                    contactHref: '/contact?service=Enterprise%20Web%20Application%20Development#query-form',
                    cards: makeCards([
                        ['checkSquare', 'Technical SEO & Crawl Audit', 'Identify broken links, canonical issues, duplicate URLs, and indexation blockers across routes.', 'Crawl Health', 'Technical SEO'],
                        ['code', 'Semantic HTML & Heading Hierarchy', 'Clean `H1–H3` structures, semantic landmarks, and descriptive alt text built into EJS templates.', 'Clean Markup', 'On-Page'],
                        ['trendingUp', 'Core Web Vitals & Speed Tuning', 'Reduce layout shifts, optimize images, and streamline CSS/JS loading for stronger search signals.', 'Page Experience', 'Speed'],
                        ['compass', 'Keyword & Search Intent Mapping', 'Align service and landing pages directly with commercial terms prospective buyers actually search.', 'Intent Research', 'Keywords'],
                        ['globe', 'Title, Meta & Open Graph Architecture', 'Unique meta descriptions, structured titles, and social preview cards boosting organic click-throughs.', 'SERP Snippets', 'Metadata'],
                        ['layers', 'Schema.org Structured Data Markup', 'JSON-LD organization, service, and FAQ metadata helping search engines understand offerings clearly.', 'Rich Context', 'Schema'],
                        ['building', 'Local SEO & Regional Presence Setup', 'Consistent NAP details, Google Business alignment, and location relevance for Bhopal & global reach.', 'Local Signals', 'Local Search'],
                        ['server', 'XML Sitemaps & Robots Hygiene', 'Automated clean sitemap generation and crawl directives guiding search bots efficiently.', 'Index Control', 'Sitemaps'],
                        ['database', 'Search Console & Traffic Analytics', 'Track keyword impressions, click-through curves, and landing page engagement over time.', 'Organic Metrics', 'Reporting']
                    ])
                }
            ]
        },
        {
            id: 'franchise',
            index: '04',
            eyebrow: '04 / FRANCHISE & PARTNERSHIPS',
            title: 'Franchise & Business Partnerships',
            subtitle: 'Expand RID Tech’s digital solutions and IT software delivery footprint with structured technical backing and onboarding.',
            theme: 'light',
            columnsDesktop: 2,
            items: [
                {
                    slug: 'rid-tech-franchise',
                    icon: 'building',
                    title: 'RID Tech Franchise',
                    desc: 'Partner with RID Tech to launch an IT services and digital solutions center backed by our engineering team.',
                    tags: ['Business Partnership', 'IT Center Setup', 'Brand Alignment'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/rid-tech-franchise',
                    contactHref: '/contact#query-form',
                    cards: makeCards([
                        ['building', 'Established Brand & Service Catalog', 'Operate under RID Tech’s software engineering identity with ready service lines across web, mobile, and AI.', 'Brand Synergy', 'Identity'],
                        ['globe', 'Authorized Territory Presence', 'Represent digital transformation and IT product offerings cleanly within your local business market.', 'Regional Reach', 'Expansion'],
                        ['layers', 'Full-Cycle Technical Fulfillment', 'Complex software architecture and coding handled seamlessly with our core Bhopal engineering studio.', 'Studio Backing', 'Execution'],
                        ['briefcase', 'Client Proposal & Scoping Templates', 'Structured discovery checklists, pitch decks, and scope formats accelerating local client conversations.', 'Sales Readiness', 'Enablement'],
                        ['users', 'Dedicated Onboarding Orientation', 'Practical walkthroughs on service positioning, client intake, and project communication workflows.', 'Partner Kickoff', 'Onboarding'],
                        ['code', 'Live Portfolio & Product Demonstrations', 'Showcase shipped web portals, mobile applications, and live platforms in client meetings.', 'Proven Showcase', 'Portfolio'],
                        ['shield', 'Transparent Delivery & IP Standards', 'Consistent quality assurance, timeline discipline, and confidentiality protocols across all client work.', 'Quality Trust', 'Standards'],
                        ['megaphone', 'Digital Positioning & Marketing Support', 'Aligned brand assets and digital guidance to build awareness in your target region.', 'Market Presence', 'Growth'],
                        ['headphones', 'Direct Partner Communication Channel', 'Dedicated coordination channel connecting franchise operators straight to technical leads.', 'Direct Access', 'Partnership']
                    ])
                },
                {
                    slug: 'franchise-inquiry',
                    icon: 'briefcase',
                    title: 'Franchise Inquiry',
                    desc: 'Connect directly with our leadership team to discuss partnership details, operational models, and onboarding steps.',
                    tags: ['Direct Consultation', 'Onboarding Steps', 'Bhopal Studio'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/franchise-inquiry',
                    contactHref: '/contact#query-form',
                    cards: makeCards([
                        ['briefcase', 'Initial Partnership Evaluation', 'Direct discussion covering your background, city focus, and business goals with our leadership team.', 'Step 01', 'Evaluation'],
                        ['compass', 'Operational Model Overview', 'Clear walkthrough of responsibilities, client acquisition flow, and engineering collaboration structure.', 'Step 02', 'Model'],
                        ['building', 'Office & Studio Setup Guidance', 'Practical recommendations for workspace essentials and local client meeting readiness.', 'Step 03', 'Setup'],
                        ['shield', 'Clear Agreement & Scope Terms', 'Transparent documentation outlining brand usage, territory guidelines, and mutual expectations.', 'Step 04', 'Documentation'],
                        ['users', 'Leadership Introduction Call', 'Connect directly with Er. Rajeshwar I. Dubey and senior studio coordinators on strategy.', 'Step 05', 'Leadership'],
                        ['layers', 'Service Line Orientation', 'Detailed briefing across web, app, SaaS, AI automation, and digital growth packages.', 'Step 06', 'Catalog'],
                        ['server', 'Lead Intake & Project Handoff Setup', 'Configured inquiry tracking and scoping workflows before your first client pitch.', 'Step 07', 'Workflows'],
                        ['globe', 'Local Launch Readiness Check', 'Pre-launch review of digital listings, contact points, and portfolio materials.', 'Step 08', 'Launch Prep'],
                        ['headphones', 'Dedicated Launch Coordination', 'Guided support through your initial client pitches and early project kickoffs.', 'Step 09', 'Go-Live']
                    ])
                },
                {
                    slug: 'partner-technical-support',
                    icon: 'headphones',
                    title: 'Partner Technical Support',
                    desc: 'Ongoing project delivery guidance and operational platform assistance from our multidisciplinary engineering squad.',
                    tags: ['Delivery Guidance', 'Architecture Review', 'Team Support'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/partner-technical-support',
                    contactHref: '/contact#query-form',
                    cards: makeCards([
                        ['headphones', 'Technical Pre-Sales Consultation', 'Have lead engineers join client calls to answer architecture, stack, and feasibility questions.', 'Pre-Sales Help', 'Advisory'],
                        ['compass', 'Custom Effort & Timeline Estimation', 'Accurate scope breakdowns and sprint estimates so partner quotes stay realistic and dependable.', 'Scope Sizing', 'Planning'],
                        ['code', 'Full-Stack Production Delivery', 'End-to-end engineering executed cleanly by frontend, backend, mobile, and QA specialists.', 'Build Execution', 'Engineering'],
                        ['palette', 'Interactive Prototype Preparation', 'Clickable Figma previews helping partners win client confidence before full development starts.', 'Client Previews', 'Design'],
                        ['checkSquare', 'Pre-Release QA & Security Checks', 'Structured testing across functional edge cases, mobile views, and performance prior to delivery.', 'QA Sign-Off', 'Quality'],
                        ['cloud', 'Domain, SSL & Hosting Provisioning', 'Smooth deployment configuration, DNS updates, and SSL activation handled for client handoff.', 'Go-Live Ops', 'Cloud'],
                        ['server', 'Maintenance & Feature Extensions', 'Ongoing support for post-launch enhancements, bug fixes, and server health checks.', 'Post-Launch SLA', 'Retainer'],
                        ['layers', 'Transparent Sprint Progress Visibility', 'Staging preview links keeping partners informed at every milestone for smooth client demos.', 'Staging Links', 'Visibility'],
                        ['shield', 'Confidential & Dependable Partnership', 'Clean NDAs and white-glove technical coordination backing every partner engagement.', 'Trusted Ops', 'Governance']
                    ])
                },
                {
                    slug: 'about-rid-tech-studio',
                    icon: 'users',
                    title: 'About RID Tech Studio',
                    desc: 'Explore our Indrapuri, Bhopal engineering studio, multidisciplinary team, shipped projects, and core capabilities.',
                    tags: ['Studio Overview', 'Leadership Team', 'Tech Stack'],
                    ctaText: 'View 9 Deliverables',
                    ctaHref: '/services/about-rid-tech-studio',
                    contactHref: '/about',
                    cards: makeCards([
                        ['building', 'Indrapuri, Bhopal Engineering Hub', 'Operating from our development studio in Bhopal, Madhya Pradesh serving clients worldwide.', 'Headquarters', 'Location'],
                        ['users', 'Multidisciplinary Leadership & Team', 'Solution architects, full-stack developers, UI/UX designers, and AI engineers working in sync.', 'Core Squad', 'People'],
                        ['code', '100% Bespoke Development Culture', 'Writing clean, modular code tailored specifically to each client’s workflows rather than rigid templates.', 'Zero Templates', 'Craft'],
                        ['layers', 'Proven Web, Mobile & Campaign Delivery', 'Track record spanning public advocacy portals, native mobile apps, and corporate platforms.', 'Shipped Work', 'Portfolio'],
                        ['cpu', 'Modern Enterprise Tech Stack', 'Production mastery across React, Next.js, Node.js, Python, Flutter, Docker, MongoDB, and AWS.', 'Modern Stack', 'Technology'],
                        ['palette', 'Human-Centered Design Thinking', 'Balancing visual clarity, fast rendering, and effortless usability in every digital product.', 'UX Craft', 'Design'],
                        ['checkSquare', 'Sprint-Based Agile Process', '2-week delivery cycles moving smoothly from discovery and prototyping to QA and launch.', 'Agile Rhythm', 'Process'],
                        ['shield', 'Strict NDA & Full Code Ownership', 'Protecting client IP and delivering clean, documented repositories from day one.', 'Full Ownership', 'Trust'],
                        ['headphones', 'Long-Term Engineering Partnerships', 'Focused on building lasting software products backed by responsive ongoing technical support.', 'Partner Mindset', 'Commitment']
                    ])
                }
            ]
        }
    ]
};

// Enrich every service and its 9 cards with Reference Overview copy, verified preview mockups, and interactive filter groups.
(function enrichServicesAndCards() {
    var categoryImagePools = {
        'product-engineering': [
            '/assets/images/PanMyVisas.png',
            '/assets/images/Business-Website.png',
            '/assets/images/projects-devices-clean.png',
            '/assets/images/Treeco.png',
            '/assets/images/project-danamil-web.png',
            '/assets/images/Resharugs.png',
            '/assets/images/project-vipparty-app.png',
            '/assets/images/project-vks-app.png',
            '/assets/images/Studyfi.webp'
        ],
        'design-cloud-intelligence': [
            '/assets/images/Colorwhale.png',
            '/assets/images/projects-hero-devices.png',
            '/assets/images/project-ridtech.png',
            '/assets/images/National-Media.png',
            '/assets/images/about-hero-engineers.jpg',
            '/assets/images/user_devices.jpg',
            '/assets/images/Selection-India.png',
            '/assets/images/Evian-World.png',
            '/assets/images/image-2.jpg'
        ],
        'digital-growth-marketing': [
            '/assets/images/Sharp.webp',
            '/assets/images/Freshofresh.webp',
            '/assets/images/Egatus.webp',
            '/assets/images/Coppercrafts.png',
            '/assets/images/Nature.webp',
            '/assets/images/VIAALUX.webp',
            '/assets/images/Vijaya-Packaging.webp',
            '/assets/images/project-vipparty.png',
            '/assets/images/project-nishad.png'
        ],
        'franchise': [
            '/assets/images/about-hero-engineers.jpg',
            '/assets/images/project-ridtech.png',
            '/assets/images/image-2.jpg',
            '/assets/images/projects-hero-user.jpg',
            '/assets/images/Business-Website.png',
            '/assets/images/PanMyVisas.png',
            '/assets/images/National-Media.png',
            '/assets/images/projects-hero-devices.png',
            '/assets/images/Treeco.png'
        ]
    };

    var servicePreviewImages = {
        'web-development': '/assets/images/PanMyVisas.png',
        'mobile-app-development': '/assets/images/project-vipparty-app.png',
        'custom-software-development': '/assets/images/Treeco.png',
        'ecommerce-development': '/assets/images/Resharugs.png',
        'enterprise-application-development': '/assets/images/Business-Website.png',
        'saas-development': '/assets/images/Studyfi.webp',
        'ui-ux-design': '/assets/images/Colorwhale.png',
        'ai-machine-learning': '/assets/images/projects-hero-devices.png',
        'ai-business-automation': '/assets/images/National-Media.png',
        'cloud-solutions': '/assets/images/project-ridtech.png',
        'backend-api-development': '/assets/images/Selection-India.png',
        'devops-deployment': '/assets/images/about-hero-engineers.jpg',
        'digital-marketing': '/assets/images/Sharp.webp',
        'seo': '/assets/images/Freshofresh.webp',
        'rid-tech-franchise': '/assets/images/about-hero-engineers.jpg',
        'franchise-inquiry': '/assets/images/image-2.jpg',
        'partner-technical-support': '/assets/images/projects-hero-user.jpg',
        'about-rid-tech-studio': '/assets/images/project-ridtech.png'
    };

    var categoryFilterLabels = {
        'product-engineering': ['Core Build & UI', 'Platform Logic & Data', 'Security, QA & Launch'],
        'design-cloud-intelligence': ['Experience & Models', 'Cloud, APIs & Flows', 'Security, QA & Ops'],
        'digital-growth-marketing': ['Strategy & Campaigns', 'Content, SEO & UX', 'Analytics & Conversion'],
        'franchise': ['Partner Onboarding', 'Sales & Delivery Stack', 'Support & Governance']
    };

    serviceModel.categories.forEach(function (cat) {
        var pool = categoryImagePools[cat.id] || categoryImagePools['product-engineering'];
        var groups = categoryFilterLabels[cat.id] || ['Core Scope', 'Architecture & Data', 'Quality & Launch'];

        cat.items.forEach(function (item, sIdx) {
            item.previewImage = servicePreviewImages[item.slug] || pool[sIdx % pool.length];
            item.filterGroups = groups;

            item.overview = {
                eyebrow: (cat.title + ' • RID TECH PVT. LTD.').toUpperCase(),
                headline: item.title + ' Built Around Your Exact Business Workflows',
                lead: 'As a specialized engineering & digital product studio, RID TECH PVT LTD designs and ships ' + item.title + ' solutions engineered for real operational reliability.',
                sublead: 'Operating from our development center in Indrapuri, Bhopal, MP, our architects work directly with your stakeholders—delivering transparent 2-week sprints, documented IP ownership, and long-term maintainability.'
            };

            item.cards.forEach(function (card, cIdx) {
                if (!card.image) {
                    card.image = pool[(cIdx + sIdx * 2) % pool.length];
                }
                if (!card.filterGroup) {
                    card.filterGroup = groups[Math.min(2, Math.floor(cIdx / 3))];
                }
            });
        });
    });
})();

// Flat lookup map by slug for /services/:slug routing
serviceModel.findBySlug = function (slug) {
    var clean = String(slug || '').replace(/^srv-/, '').toLowerCase();
    for (var i = 0; i < serviceModel.categories.length; i++) {
        var cat = serviceModel.categories[i];
        for (var j = 0; j < cat.items.length; j++) {
            if (cat.items[j].slug === clean) {
                return { category: cat, service: cat.items[j] };
            }
        }
    }
    return null;
};

module.exports = serviceModel;
