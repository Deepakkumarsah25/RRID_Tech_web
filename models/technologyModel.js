/**
 * technologyModel.js
 * Structured technology catalog, video mappings, and engineering documentation
 * for /technologies and /technologies/:slug.
 */

function makeBuildCards(list) {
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

const technologyModel = {
    hero: {
        title: 'Enterprise Technology Stack, Architecture & Engineering Documentation',
        subtitle: 'Explore the frontend, backend, mobile, cloud database, AI, and DevOps technologies we engineer with—and the complete documentation of systems we build.'
    },

    overview: {
        eyebrow: 'ENGINEERING STACK & DOCS • RID TECH PVT. LTD.',
        headline: 'Every Framework Documented Around What We Actually Build',
        lead: 'From pixel-precise web applications and cross-platform mobile apps to multi-region cloud clusters, LLM workflows, and zero-downtime CI/CD pipelines, our engineering stack is battle-tested in production.',
        sublead: 'Operating from Indrapuri, Bhopal, MP, each technology practice follows documented architecture standards, strict security gates, and clean modular deliverables.'
    },

    overviewStats: [
        { number: '150+', label: 'Systems Engineered in Prod' },
        { number: '99.9%', label: 'Targeted Runtime Uptime' },
        { number: '50+', label: 'Full-Stack & Cloud Engineers' },
        { number: '100%', label: 'Clean Documented Repositories' }
    ],

    categories: [
        {
            id: 'application-stack',
            index: '01',
            eyebrow: '01 / APPLICATION STACK',
            title: 'Application Stack (Frontend, Backend & Mobile)',
            subtitle: 'High-performance user interfaces, resilient API microservices, and native/cross-platform mobile experiences.',
            theme: 'light',
            videoSrc: '/assets/videos/fronbackmobile.mp4',
            items: [
                {
                    slug: 'frontend-technologies',
                    icon: 'globe',
                    title: 'Frontend Technologies',
                    videoSrc: '/assets/videos/fronbackmobile.mp4',
                    desc: 'React, Next.js, TypeScript, Tailwind CSS & accessible high-speed web interfaces built for enterprise conversion and SaaS scale.',
                    tags: ['React 19', 'Next.js SSR', 'TypeScript', 'Tailwind CSS'],
                    ctaText: 'View Full Documentation',
                    ctaHref: '/technologies/frontend-technologies',
                    contactHref: '/contact?service=Frontend%20Technologies%20Development#query-form',
                    stackTools: ['React 19', 'Next.js App Router', 'TypeScript', 'Tailwind CSS', 'EJS / SSR', 'Redux / Zustand', 'Vite', 'Playwright'],
                    documentation: {
                        summary: 'Our Frontend Engineering documentation defines how RID Tech transforms product wireframes into fast, accessible, SEO-ready web interfaces using typed components, predictable state flows, and Core Web Vitals optimization.',
                        whatWeBuildMatrix: [
                            { solution: 'SaaS Control Panels & Analytics Dashboards', stack: 'React 19, TypeScript, Recharts, TanStack Table', output: 'Role-gated workspace UI with real-time filters, CSV/PDF exports & keyboard navigation' },
                            { solution: 'High-Converting Marketing & E-Commerce Sites', stack: 'Next.js SSR/ISR, Tailwind CSS, Schema Markup', output: 'Sub-second LCP pages, multi-step cart flows, razor-sharp SEO metadata & PWA caching' },
                            { solution: 'Custom Design Systems & UI Component Kits', stack: 'CSS Custom Properties, Accessible ARIA Patterns', output: 'Documented reusable button, modal, form & responsive layout primitives across teams' },
                            { solution: 'Real-Time Interactive Portals (EdTech & Healthcare)', stack: 'WebSockets, React Hooks, Client Validation', output: 'Live exam timers, patient queue trackers & instant status updates without full reloads' }
                        ],
                        architectureSteps: [
                            { step: '01', title: 'Component & Token Architecture', detail: 'Every project begins with semantic spacing, typography, and color tokens paired with strict TypeScript props so UI views stay consistent across desktop and phone.' },
                            { step: '02', title: 'Server-First Rendering & Routing', detail: 'Public content uses server rendering (Next.js SSR or Express/EJS) for immediate first paint and search indexing while interactive modules hydrate cleanly.' },
                            { step: '03', title: 'State, Form Validation & Error Boundaries', detail: 'Predictable client state, debounced search, optimistic updates, and field-level form validation eliminate blank screens or broken submissions.' },
                            { step: '04', title: 'Cross-Device & Core Vitals QA', detail: 'Every screen is tested at 1440px, 1024px, and 390px viewports ensuring zero horizontal overflow, compressed WebP/SVG assets, and smooth 60fps scrolling.' }
                        ],
                        standards: [
                            'Strict mobile-first responsive breakpoints (360px, 768px, 1024px, 1440px)',
                            'Semantic HTML5 landmarks & keyboard-accessible modals, tabs, and dropdowns',
                            'Route-based code splitting and lazy-loaded media for rapid 4G mobile loads',
                            'Clean documented component props & zero inline unmaintainable spaghetti styles'
                        ]
                    },
                    cards: makeBuildCards([
                        ['layers', 'SaaS Admin & Multi-Tenant Consoles', 'Role-based web workspaces featuring sortable data grids, live metrics cards, and granular permissions.', 'React + TS', 'SaaS UI'],
                        ['shoppingBag', 'High-Speed E-Commerce Storefronts', 'SEO-indexed product catalogs, instant variant switching, sticky carts, and smooth mobile checkouts.', 'Next.js SSR', 'Commerce'],
                        ['globe', 'Enterprise Brand & Corporate Portals', 'Video-backed hero sections, interactive service showcases, and lead-capture workflows tuned for conversions.', 'Web Core Vitals', 'Websites'],
                        ['code', 'Reusable Design Systems & Tokens', 'Centralized typography, spacing, dark/light themes, and validated form primitives shared across modules.', 'UI Library', 'Architecture'],
                        ['trendingUp', 'Real-Time Analytics & Reporting Views', 'Interactive charts, KPI tiles, date-range filters, and printable report builders without UI lag.', 'Data Viz', 'Dashboards'],
                        ['checkSquare', 'Cross-Browser & Phone QA Hardening', 'Automated viewport checks preventing overflow, clipped controls, or broken mobile navigation drawers.', 'Zero Overflow', 'Quality']
                    ])
                },
                {
                    slug: 'backend-technologies',
                    icon: 'code',
                    title: 'Backend Technologies',
                    videoSrc: '/assets/videos/fronbackmobile.mp4',
                    desc: 'Node.js, Express, Python, FastAPI & modular REST/GraphQL microservices powering secure business logic at scale.',
                    tags: ['Node.js', 'Express', 'Python / FastAPI', 'REST & GraphQL'],
                    ctaText: 'View Full Documentation',
                    ctaHref: '/technologies/backend-technologies',
                    contactHref: '/contact?service=Backend%20Technologies%20Architecture#query-form',
                    stackTools: ['Node.js LTS', 'Express.js', 'Python 3', 'FastAPI', 'TypeScript', 'REST & GraphQL', 'JWT / OAuth2', 'Redis Queues'],
                    documentation: {
                        summary: 'Our Backend Engineering documentation establishes strict separation between HTTP routing, controller orchestration, domain validation, and database models—producing maintainable, audit-ready APIs.',
                        whatWeBuildMatrix: [
                            { solution: 'REST & GraphQL Enterprise API Gateways', stack: 'Node.js, Express, OpenAPI/Swagger, Zod/Joi', output: 'Versioned JSON APIs with schema validation, pagination, rate limiting & error contracts' },
                            { solution: 'Auth, RBAC & Multi-Tenant Identity Services', stack: 'JWT, Refresh Token Rotation, OAuth2, Bcrypt', output: 'Secure login flows, session revocation, admin/staff/user role isolation & audit logs' },
                            { solution: 'Payment, Webhook & Third-Party Connectors', stack: 'Razorpay / Stripe SDKs, HMAC Verification', output: 'Idempotent payment verification, automated invoice generation & courier/CRM sync' },
                            { solution: 'Background Workers & Notification Pipelines', stack: 'BullMQ / Redis, Node Cron, Nodemailer, WhatsApp API', output: 'Non-blocking email alerts, scheduled reminders, PDF reports & bulk file processing' }
                        ],
                        architectureSteps: [
                            { step: '01', title: 'Layered MVC / Clean Domain Boundaries', detail: 'Routes handle paths and rate checks; controllers handle HTTP request/response; services and models isolate database queries and reusable business rules.' },
                            { step: '02', title: 'Input Sanitization & Contract Validation', detail: 'Every payload is strictly validated and sanitized before hitting storage, preventing injection attacks, malformed files, or unhandled runtime exceptions.' },
                            { step: '03', title: 'Async Job Offloading & Idempotency', detail: 'Heavy operations—such as resume file handling, webhooks, and transactional alerts—run with idempotency keys and graceful fallback storage.' },
                            { step: '04', title: 'Health Monitoring & Structured Logs', detail: 'Built-in `/api/health` diagnostics, request timing telemetry, and clean error handlers ensure rapid troubleshooting in staging and production.' }
                        ],
                        standards: [
                            'Strict separation of routes, controllers, services, and data models',
                            'Password hashing, signed tokens, CORS allowlists, and Helmet/HTTP security headers',
                            'Graceful MongoDB fallback and connection resilience during transient outages',
                            'Consistent JSON error schemas with zero leaked stack traces in production'
                        ]
                    },
                    cards: makeBuildCards([
                        ['server', 'Enterprise REST & GraphQL APIs', 'Cleanly documented endpoints handling complex business workflows, search filters, and structured responses.', 'API Layer', 'Core Backend'],
                        ['shield', 'Authentication & Role Access Engines', 'Multi-role login, OTP/JWT session verification, protected admin actions, and activity auditing.', 'JWT / RBAC', 'Security'],
                        ['plug', 'Payment & ERP / CRM Integrations', 'Verified Razorpay/Stripe payment flows, webhook listeners, and third-party logistics synchronization.', 'Webhooks', 'Integrations'],
                        ['layers', 'Multi-Tenant SaaS Business Logic', 'Isolated workspace rules, subscription billing tiers, usage metering, and tenant configuration APIs.', 'SaaS Core', 'Architecture'],
                        ['bot', 'Automated Background Jobs & Alerts', 'Asynchronous email confirmations, scheduled notifications, and bulk CSV/PDF processing pipelines.', 'Async Workers', 'Automation'],
                        ['checkSquare', 'Load Resilience & Diagnostics', 'Health endpoints, input payload caps, and fault-tolerant persistence designed for high concurrency.', 'Production SLA', 'Reliability']
                    ])
                },
                {
                    slug: 'mobile-technologies',
                    icon: 'smartphone',
                    title: 'Mobile Technologies',
                    videoSrc: '/assets/videos/fronbackmobile.mp4',
                    desc: 'Flutter, React Native, Swift (iOS) & Kotlin mobile architectures delivering fluid 60fps Android and iOS applications.',
                    tags: ['Flutter', 'React Native', 'Kotlin & Swift', 'Push & Offline'],
                    ctaText: 'View Full Documentation',
                    ctaHref: '/technologies/mobile-technologies',
                    contactHref: '/contact?service=Mobile%20Technologies%20App%20Development#query-form',
                    stackTools: ['Flutter / Dart', 'React Native', 'Kotlin (Android)', 'Swift (iOS)', 'Firebase FCM', 'SQLite / Hive', 'REST / WebSockets', 'Play & App Store'],
                    documentation: {
                        summary: 'Our Mobile Engineering documentation governs cross-platform and native mobile builds—focusing on shared codebase velocity, smooth native navigation, offline data resilience, and compliant store releases.',
                        whatWeBuildMatrix: [
                            { solution: 'Customer Shopping & Service Booking Apps', stack: 'Flutter / React Native, Razorpay UPI, FCM', output: 'Android + iOS apps with cart sync, live order tracking, deep links & instant notifications' },
                            { solution: 'EdTech & Test Series Companion Apps', stack: 'Flutter, Local Encrypted Cache, Video Player', output: 'Timed mock tests, offline PDF/video notes, leaderboard stats & parent progress alerts' },
                            { solution: 'Field-Force, Delivery & Attendance Apps', stack: 'Kotlin / Flutter, GPS Geolocation, Offline SQLite', output: 'Background check-ins, route tracking, photo proof uploads & sync when back online' },
                            { solution: 'Healthcare & Teleconsultation Mobile Portals', stack: 'React Native, WebRTC / Video SDK, Biometric Auth', output: 'Instant doctor booking, prescription vault, appointment reminders & encrypted chats' }
                        ],
                        architectureSteps: [
                            { step: '01', title: 'Unified UI Shell & Feature Modules', detail: 'Features are organized into clean screens, reusable widgets, and typed state stores so Android and iOS share business logic cleanly.' },
                            { step: '02', title: 'Offline-First Caching & Sync Queues', detail: 'Local storage caches critical user profiles, tickets, or catalogs and retries queued submissions gracefully on patchy cellular networks.' },
                            { step: '03', title: 'Native Device Capabilities & Push Alerts', detail: 'Deep links, camera/document scanners, biometrics, and topic-segmented push notifications bridge seamlessly via native channels.' },
                            { step: '04', title: 'Signing, Store Compliance & Telemetry', detail: 'Automated release builds, Play Console / App Store Connect metadata verification, and crash telemetry ship clean production updates.' }
                        ],
                        standards: [
                            'Single-codebase iOS & Android delivery with native 60fps scroll performance',
                            'Secure token storage in Keychain / EncryptedSharedPreferences',
                            'Responsive adaptive layouts across compact phones and tablets',
                            'Full App Store & Google Play signing, privacy manifest, and release support'
                        ]
                    },
                    cards: makeBuildCards([
                        ['smartphone', 'Cross-Platform iOS & Android Apps', 'Single-codebase Flutter and React Native builds cutting time-to-market without losing native feel.', 'Flutter / RN', 'Cross-Platform'],
                        ['shoppingBag', 'On-Demand Retail & Booking Apps', 'Fast product discovery, in-app UPI payments, wallet credits, and live status notifications.', 'M-Commerce', 'Consumer App'],
                        ['database', 'Offline-First Field Team Apps', 'Reliable local SQLite/Hive persistence that automatically syncs captured inspections once reconnected.', 'Offline Sync', 'Field Ops'],
                        ['layers', 'Student & Enterprise Portal Apps', 'Role-tailored companion apps for courses, attendance, timetables, and internal employee workflows.', 'Companion UX', 'Enterprise'],
                        ['shield', 'Biometric Auth & Encrypted Sessions', 'FaceID/fingerprint unlock, certificate pinning, and secure refresh flows protecting user accounts.', 'Device Security', 'Privacy'],
                        ['checkSquare', 'Play Store & App Store Publishing', 'End-to-end build signing, screenshot preparation, policy checks, and OTA patch management.', 'Store Ready', 'Release']
                    ])
                }
            ]
        },
        {
            id: 'data-ai-operations',
            index: '02',
            eyebrow: '02 / DATA, AI & OPERATIONS',
            title: 'Data, AI & Operations (Database & Cloud, AI/ML & DevOps)',
            subtitle: 'High-availability databases, intelligent LLM/ML pipelines, and automated containerized cloud deployments.',
            theme: 'slate',
            videoSrc: '/assets/videos/devopsaidata.mp4',
            items: [
                {
                    slug: 'database-cloud',
                    icon: 'database',
                    title: 'Database & Cloud',
                    videoSrc: '/assets/videos/devopsaidata.mp4',
                    desc: 'MongoDB, PostgreSQL, Redis, AWS & Google Cloud architectures engineered for low-latency queries and fault-tolerant uptime.',
                    tags: ['MongoDB', 'PostgreSQL', 'AWS & GCP', 'Redis Cache'],
                    ctaText: 'View Full Documentation',
                    ctaHref: '/technologies/database-cloud',
                    contactHref: '/contact?service=Database%20%26%20Cloud%20Architecture#query-form',
                    stackTools: ['MongoDB Atlas', 'PostgreSQL', 'Redis', 'AWS EC2 / S3 / RDS', 'Google Cloud', 'Cloudflare CDN', 'Automated Backups', 'VPC Isolation'],
                    documentation: {
                        summary: 'Our Database & Cloud documentation covers how RID Tech designs indexed schemas, distributed object storage, caching layers, and multi-AZ cloud infrastructure that scales smoothly under real traffic.',
                        whatWeBuildMatrix: [
                            { solution: 'Normalized SQL & Document Data Architectures', stack: 'PostgreSQL, MongoDB, Mongoose / Prisma', output: 'Indexed schemas, relational integrity, fast aggregations & clean migration history' },
                            { solution: 'Sub-50ms Caching & Session Stores', stack: 'Redis, In-Memory TTL Cache, Cloudflare Edge', output: 'Instant API responses, rate-limiter counters, OTP/session stores & reduced DB load' },
                            { solution: 'Cloud Media & Document Storage Pipelines', stack: 'AWS S3, CloudFront CDN, Signed Upload URLs', output: 'Encrypted resume/PDF vaults, auto-optimized video/image delivery & lifecycle rules' },
                            { solution: 'High-Availability Cloud Hosting & VPCs', stack: 'AWS, Google Cloud, Managed DB Clusters, Snapshots', output: 'Private network subnets, automated daily snapshots & rapid disaster recovery' }
                        ],
                        architectureSteps: [
                            { step: '01', title: 'Access-Pattern Schema Modeling', detail: 'Tables and collections are structured around actual query paths with compound indexes, avoiding costly full-collection scans as records grow.' },
                            { step: '02', title: 'Multi-Tier Read Caching', detail: 'Frequently accessed catalog and configuration data sits behind Redis and CDN edge headers to protect primary database throughput.' },
                            { step: '03', title: 'Encrypted Storage & Tenant Isolation', detail: 'Strict IAM policies, TLS transport encryption, and scoped access keys protect sensitive customer records, invoices, and uploaded files.' },
                            { step: '04', title: 'Point-in-Time Backups & Scaling', detail: 'Automated snapshot schedules, failover replicas, and resource alerts ensure zero data loss and predictable infrastructure costs.' }
                        ],
                        standards: [
                            'Compound database indexes verified against real production query plans',
                            'Encrypted-at-rest managed clusters with zero public DB port exposure',
                            'Automated daily backups and tested restoration runbooks',
                            'S3/Object storage signed URLs for secure resume and media uploads'
                        ]
                    },
                    cards: makeBuildCards([
                        ['database', 'MongoDB & PostgreSQL Schema Design', 'Balanced document and relational data models built for clean joins, fast lookups, and future growth.', 'Data Modeling', 'Databases'],
                        ['cloud', 'AWS & Google Cloud Production Infra', 'Right-sized compute clusters, managed databases, and private VPC routing tailored to traffic.', 'AWS / GCP', 'Cloud Infra'],
                        ['server', 'Redis Caching & High-Speed Lookups', 'Hot-key caching, session persistence, and queue brokers keeping latency consistently low.', 'Redis Cache', 'Performance'],
                        ['shield', 'Automated Backups & Disaster Recovery', 'Scheduled snapshots, point-in-time recovery, and replica failover safeguarding business data.', 'Zero Data Loss', 'Resilience'],
                        ['layers', 'S3 Media, Resume & Asset Pipelines', 'Direct signed uploads, CDN edge caching, and virus/size validation for user-uploaded assets.', 'Object Storage', 'Storage'],
                        ['trendingUp', 'Slow-Query Indexing & Cost Tuning', 'Continuous profiling of read/write patterns to cut cloud bills while boosting query throughput.', 'Query Tuning', 'Optimization']
                    ])
                },
                {
                    slug: 'ai-machine-learning',
                    icon: 'cpu',
                    title: 'AI & Machine Learning',
                    videoSrc: '/assets/videos/devopsaidata.mp4',
                    desc: 'LLM integrations, RAG knowledge assistants, document OCR automation & predictive analytics systems tailored to business data.',
                    tags: ['LLM & RAG', 'AI Agents', 'Document OCR', 'Predictive ML'],
                    ctaText: 'View Full Documentation',
                    ctaHref: '/technologies/ai-machine-learning',
                    contactHref: '/contact?service=AI%20%26%20Machine%20Learning%20Solutions#query-form',
                    stackTools: ['Gemini / OpenAI APIs', 'Python / LangChain', 'Vector Databases', 'RAG Pipelines', 'OCR & NLP', 'Scikit-Learn', 'FastAPI AI Services', 'Guardrails & Evals'],
                    documentation: {
                        summary: 'Our AI & Machine Learning documentation defines how RID Tech embeds practical, hallucination-resistant intelligence—from company-grounded RAG assistants and document parsers to workflow automation agents.',
                        whatWeBuildMatrix: [
                            { solution: 'Private RAG Knowledge Assistants & Chatbots', stack: 'Gemini / OpenAI APIs, Vector Embeddings, Citation Engine', output: 'Accurate customer & internal support bots grounded strictly in your PDFs, docs & FAQs' },
                            { solution: 'Automated Resume, Invoice & Form Parsing', stack: 'Python, Vision/OCR Models, Structured JSON Output', output: 'Automatic extraction of tables, candidate skills, GST fields & instant CRM database entry' },
                            { solution: 'AI Sales Qualification & Ticket Triage Agents', stack: 'Tool-Calling Workflows, CRM Webhooks, WhatsApp/Email', output: 'Smart inquiry classification, lead scoring, instant draft replies & human handoff routing' },
                            { solution: 'Predictive Analytics & Recommendation Engines', stack: 'Python ML, Demand Forecasting, Similarity Matching', output: 'Churn risk indicators, smart product/course suggestions & inventory trend alerts' }
                        ],
                        architectureSteps: [
                            { step: '01', title: 'Document Ingestion & Chunk Indexing', detail: 'Knowledge sources are cleaned, chunked with metadata tags, and embedded into vector indexes so retrieval stays fresh and scoped by permission.' },
                            { step: '02', title: 'Structured Prompting & Tool Calling', detail: 'Models use strict JSON schemas and validated API tools to query live databases safely rather than guessing answers from memory.' },
                            { step: '03', title: 'Guardrails, Citations & Fallbacks', detail: 'Confidence checks, source citations, and deterministic fallbacks prevent off-topic hallucinations and protect proprietary prompts.' },
                            { step: '04', title: 'Latency, Token Cost & Quality Evals', detail: 'Caching repeated embeddings, smart model routing, and golden test sets monitor accuracy and keep monthly API spend predictable.' }
                        ],
                        standards: [
                            'Strict source-grounded RAG citations with zero fabricated policy claims',
                            'JSON schema enforcement for reliable downstream database integrations',
                            'PII redaction and tenant-isolated vector namespaces',
                            'Evaluation test suites run before updating prompts or model versions'
                        ]
                    },
                    cards: makeBuildCards([
                        ['bot', 'Custom RAG Chatbots & Co-Pilots', 'Domain-trained AI assistants answering customer and staff queries directly from verified company docs.', 'RAG Assistants', 'Conversational AI'],
                        ['cpu', 'Document & Resume OCR Extraction', 'Automated parsing of resumes, invoices, KYC docs, and forms directly into structured database records.', 'Vision & OCR', 'Data Extraction'],
                        ['sparkles', 'Intelligent Workflow & CRM Automation', 'Multi-step AI triage that classifies incoming tickets, summarizes calls, and triggers team follow-ups.', 'AI Agents', 'Automation'],
                        ['trendingUp', 'Demand Forecasting & Scoring Models', 'Predictive dashboards identifying sales trends, reorder timing, and personalized recommendations.', 'Predictive ML', 'Analytics'],
                        ['shield', 'Safety Guardrails & Schema Output', 'Strict prompt boundaries, PII filtering, and validated JSON responses ready for production apps.', 'AI Guardrails', 'Safety'],
                        ['server', 'FastAPI AI Microservice Hosting', 'Streaming responses, token-usage tracking, and retry queues engineered for snappy user experiences.', 'AI APIs', 'Infrastructure']
                    ])
                },
                {
                    slug: 'devops-tools',
                    icon: 'wrench',
                    title: 'DevOps & Tools',
                    videoSrc: '/assets/videos/devopsaidata.mp4',
                    desc: 'Docker, Kubernetes, GitHub Actions, Nginx, SSL & automated observability pipelines built for zero-downtime releases.',
                    tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'Nginx & SSL'],
                    ctaText: 'View Full Documentation',
                    ctaHref: '/technologies/devops-tools',
                    contactHref: '/contact?service=DevOps%20%26%20CI%2FCD%20Automation#query-form',
                    stackTools: ['Docker', 'Kubernetes', 'GitHub Actions', 'Nginx / Caddy', 'PM2 / Systemd', 'Cloudflare SSL', 'Grafana / Logs', 'Playwright CI'],
                    documentation: {
                        summary: 'Our DevOps & Tools documentation sets the standard for repeatable builds, containerized services, automated CI/CD verification gates, SSL hardening, and live uptime observability.',
                        whatWeBuildMatrix: [
                            { solution: 'Zero-Downtime CI/CD Release Pipelines', stack: 'GitHub Actions, Automated Tests, Blue-Green Deploys', output: 'Every commit lints, tests, builds containers, and rolls out cleanly with instant rollback' },
                            { solution: 'Dockerized Application & Microservice Stacks', stack: 'Multi-Stage Dockerfiles, Docker Compose, Kubernetes', output: 'Consistent dev/staging/prod environments eliminating "works on my machine" surprises' },
                            { solution: 'Edge Proxy, SSL & DDoS Protection Layers', stack: 'Nginx, Let’s Encrypt / Cloudflare, Security Headers', output: 'Auto-renewed HTTPS certificates, gzip/brotli compression, rate limits & firewall rules' },
                            { solution: 'Observability, Log Aggregation & Uptime Alerts', stack: 'Health Checks, Uptime Monitors, Error Tracking', output: 'Real-time CPU/memory metrics, HTTP error alerts & instant team notifications' }
                        ],
                        architectureSteps: [
                            { step: '01', title: 'Immutable Container Packaging', detail: 'Slim multi-stage Docker images bundle exact Node/Python runtimes and locked dependencies cleanly without bloating production hosts.' },
                            { step: '02', title: 'Automated Pre-Deploy Quality Gates', detail: 'CI pipelines execute build checks, syntax linting, and smoke tests automatically before any artifact promotes to staging or production.' },
                            { step: '03', title: 'Environment Secrets & TLS Edge Hardening', detail: 'Secrets live safely in encrypted vault variables—never in git—while Nginx and Cloudflare enforce strict HTTPS and rate limits.' },
                            { step: '04', title: 'Zero-Downtime Reloads & Rollback Safety', detail: 'Health-checked rolling restarts switch traffic only after the new container passes `/api/health`, keeping user sessions uninterrupted.' }
                        ],
                        standards: [
                            '100% automated HTTPS/TLS with HSTS and strict reverse-proxy timeouts',
                            'Zero secrets committed to source repositories (.env & secret vaults only)',
                            'Staging verification environment mirroring production before every launch',
                            'One-click rollback capability and automated process auto-restart SLAs'
                        ]
                    },
                    cards: makeBuildCards([
                        ['layers', 'Docker Multi-Stage Containerization', 'Deterministic lightweight app images running identically across developer laptops, staging, and cloud nodes.', 'Docker', 'Containers'],
                        ['checkSquare', 'GitHub Actions CI/CD Workflows', 'Automated build, test, and deployment pipelines triggered cleanly per branch with zero manual FTP.', 'CI / CD', 'Automation'],
                        ['cloud', 'Kubernetes & Auto-Scaling Clusters', 'Self-healing pod orchestration scaling compute replicas automatically during peak user traffic.', 'K8s / Scaling', 'Orchestration'],
                        ['shield', 'Nginx Edge Proxy & SSL Hardening', 'Automated TLS renewal, DDoS rate limiting, compression, and strict security response headers.', 'Nginx + SSL', 'Edge Security'],
                        ['server', 'Process Management & Blue-Green Deploys', 'Health-verified container swaps and PM2/systemd supervision preventing dropped active requests.', 'Zero Downtime', 'Reliability'],
                        ['trendingUp', 'Live Metrics, Logs & Uptime Alerts', 'Centralized request logs, latency tracking, and instant Telegram/email downtime notifications.', 'Observability', 'Monitoring']
                    ])
                }
            ]
        }
    ]
};

(function hydrateTechnologies() {
    var previewImages = {
        'frontend-technologies': '/assets/images/project-ridtech.png',
        'backend-technologies': '/assets/images/National-Media.png',
        'mobile-technologies': '/assets/images/project-vipparty-app.png',
        'database-cloud': '/assets/images/Business-Website.png',
        'ai-machine-learning': '/assets/images/projects-devices-clean.png',
        'devops-tools': '/assets/images/projects-hero-devices.png'
    };

    var cardImagePool = [
        '/assets/images/project-ridtech.png',
        '/assets/images/National-Media.png',
        '/assets/images/project-vipparty-app.png',
        '/assets/images/Studyfi.webp',
        '/assets/images/Resharugs.png',
        '/assets/images/Business-Website.png',
        '/assets/images/projects-devices-clean.png',
        '/assets/images/projects-hero-devices.png'
    ];

    technologyModel.categories.forEach(function (cat, catIdx) {
        cat.items.forEach(function (item, itemIdx) {
            item.previewImage = previewImages[item.slug] || cardImagePool[(catIdx + itemIdx) % cardImagePool.length];
            item.overview = {
                eyebrow: (cat.title.split('(')[0].trim() + ' • ENGINEERING DOCUMENTATION').toUpperCase(),
                headline: 'What We Build & Engineer Using ' + item.title,
                lead: item.documentation.summary,
                sublead: 'Built at RID TECH PVT LTD (Indrapuri, Bhopal, MP) with modular documentation, full source ownership, and tested production standards.'
            };
            item.cards.forEach(function (card, cIdx) {
                if (!card.image) {
                    card.image = cardImagePool[(cIdx + itemIdx + catIdx * 2) % cardImagePool.length];
                }
            });
        });
    });
})();

technologyModel.findBySlug = function (slug) {
    var clean = String(slug || '').toLowerCase().trim();
    for (var i = 0; i < technologyModel.categories.length; i++) {
        var cat = technologyModel.categories[i];
        for (var j = 0; j < cat.items.length; j++) {
            if (cat.items[j].slug === clean) {
                return { category: cat, technology: cat.items[j] };
            }
        }
    }
    return null;
};

module.exports = technologyModel;
