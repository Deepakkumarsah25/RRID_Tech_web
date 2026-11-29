
(function() {
    const $ = s => document.querySelector(s)
      , cl = (v, a=0, b=1) => Math.min(b, Math.max(a, v))
      , sm = x => x * x * (3 - 2 * x)
      , lp = (a, b, t) => a + (b - a) * t
      , rm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---- Platform Icons Definition ---- */
    const ICP = {
                    "meta": {
                        "p": "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z",
                        "h": "0467DF"
                    },
                    "googleads": {
                        "p": "M3.9998 22.9291C1.7908 22.9291 0 21.1383 0 18.9293s1.7908-3.9998 3.9998-3.9998 3.9998 1.7908 3.9998 3.9998-1.7908 3.9998-3.9998 3.9998zm19.4643-6.0004L15.4632 3.072C14.3586 1.1587 11.9121.5028 9.9988 1.6074S7.4295 5.1585 8.5341 7.0718l8.0009 13.8567c1.1046 1.9133 3.5511 2.5679 5.4644 1.4646 1.9134-1.1046 2.568-3.5511 1.4647-5.4644zM7.5137 4.8438L1.5645 15.1484A4.5 4.5 0 0 1 4 14.4297c2.5597-.0075 4.6248 2.1585 4.4941 4.7148l3.2168-5.5723-3.6094-6.25c-.4499-.7793-.6322-1.6394-.5878-2.4784z",
                        "h": "4285F4"
                    },
                    "x": {
                        "p": "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
                        "h": "000000"
                    },
                    "telegram": {
                        "p": "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
                        "h": "26A5E4"
                    },
                    "instagram": {
                        "p": "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
                        "h": "FF0069"
                    },
                    "facebook": {
                        "p": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
                        "h": "0866FF"
                    },
                    "youtube": {
                        "p": "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                        "h": "FF0000"
                    },
                    "whatsapp": {
                        "p": "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
                        "h": "25D366"
                    }
                };
                ICP.linkedin = {
                    p: "M2 9h4.6v12.5H2zM4.3 2.1a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2zM9.5 9h4.4v1.9c.7-1.3 2.2-2.2 4.2-2.2 3.4 0 4 2.2 4 5.2v7.6h-4.6v-6.7c0-1.6-.1-2.9-1.9-2.9s-2.1 1.4-2.1 2.8v6.8H9.5z",
                    h: "0A66C2"
                };
                let MAXY = 1;
                const upMax = () => {
                    MAXY = Math.max(1, document.documentElement.scrollHeight - innerHeight)
                }
                ;
                upMax();
                addEventListener('resize', upMax);
                addEventListener('load', upMax);
                if ('ResizeObserver' in window)
                    new ResizeObserver(upMax).observe(document.body);

    /* ---- Icons for Goal Cards ---- */
    const IC = {
        cart: '<path d="M3 4h2.2l2.3 10.4a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19.8 8H6.3"/><circle cx="9.5" cy="19" r="1.3"/><circle cx="16.5" cy="19" r="1.3"/>',
        target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.2"/>',
        heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/>',
        cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="m9 15 2.2 2.2L15.5 13"/>'
    };

    /* ---- Goal Cards Data (Customized for RID Tech Pvt Ltd) ---- */
    const GO = (window.RID_APP_DATA && window.RID_APP_DATA.goalCards) ? window.RID_APP_DATA.goalCards : [
        {
            k: 'ENTERPRISE WEB APPS',
            ic: 'cart',
            bg: '#f8fafc',
            d: 'For businesses and brands that need ultra-fast, modern, and high-conversion web platforms.',
            run: 'Custom React, Next.js & enterprise web applications with responsive mobile-first architecture.',
            auto: 'Automated CRM lead capture, dynamic payment gateway pipelines, and real-time customer notifications.',
            see: '10x faster performance, streamlined user journeys, and maximum conversion rates.'
        },
        {
            k: 'MOBILE APPLICATIONS',
            ic: 'target',
            bg: '#eff6ff',
            d: 'For startups and enterprises aiming to deliver exceptional user experiences on Android and iOS.',
            run: 'Production-ready native and Flutter/React Native mobile apps deployed to App Store & Google Play.',
            auto: 'Smart push notification flows, in-app billing, user onboarding, and crash analytics.',
            see: 'Top App Store ratings, high daily active users, and scalable mobile growth.'
        },
        {
            k: 'CLOUD SAAS & SOFTWARE',
            ic: 'cal',
            bg: '#f5f3ff',
            d: 'For companies looking to launch scalable multi-tenant SaaS platforms or custom enterprise software.',
            run: 'Secure cloud-native microservices, REST/GraphQL APIs, scalable databases, and custom admin portals.',
            auto: 'Zero-downtime CI/CD deployments, automated tenant billing, role-based access, and data backups.',
            see: '99.99% system uptime, seamless horizontal scaling, and secure data infrastructure.'
        },
        {
            k: 'AI & AUTOMATION SYSTEMS',
            ic: 'heart',
            bg: '#ecfdf5',
            d: 'For modern companies seeking to eliminate manual bottlenecks with intelligent 24/7 automated workflows.',
            run: 'Intelligent bots, automated WhatsApp & email response engines, and multi-API workflow sync.',
            auto: '24/7 automated customer inquiries, omnichannel data synchronization, and smart lead qualification.',
            see: 'Zero lost inquiries, 70% reduction in manual overhead, and around-the-clock efficiency.'
        }
    ];

    /* ---- Scrolling Goal Cards Engine (Exact logic from demo.html) ---- */
    (function() {
        const gS = $('#gcS')
          , gN = $('#gcNav')
          , gSec = $('#gc');
        if (!gS || !gN || !gSec) return;

        GO.forEach((o, i) => {
            const n = String(i + 1).padStart(2, '0');
            gS.insertAdjacentHTML('beforeend', `<article class="gc-card" style="--i:${i};--bg:${o.bg}">
                <div class="gc-top">
                    <span class="gc-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[o.ic]}</svg></span>
                    <span class="gc-n">${n} / ${String(GO.length).padStart(2, '0')}</span>
                </div>
                <div>
                    <h3>${o.k}</h3>
                    <p class="gc-d">${o.d}</p>
                    <a class="gc-cta" href="#contact_us">START A PROJECT &#x2197;</a>
                </div>
                <div>
                    <div class="gc-row"><i>WHAT WE RUN &amp; BUILD</i>${o.run}</div>
                    <div class="gc-row"><i>WHAT WE AUTOMATE</i>${o.auto}</div>
                    <div class="gc-row"><i>WHAT YOU ACHIEVE</i>${o.see}</div>
                </div>
            </article>`);

            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'lg lt';
            b.innerHTML = '<i>' + n + '</i>' + o.k;
            if (i === 0) b.classList.add('on');
            gN.appendChild(b);
        });

        const gCards = [...gS.children]
          , gBtns = [...gN.children];

        gBtns.forEach((b, i) => b.addEventListener('click', () => {
            const c = gCards[i]
              , mb = parseFloat(getComputedStyle(c).marginBottom) || 0
              , top = gS.getBoundingClientRect().top + scrollY + i * (c.offsetHeight + mb) - (innerHeight * 0.12 + i * 26) + 2;
            scrollTo({
                top,
                behavior: rm ? 'auto' : 'smooth'
            });
        }));

        function gTick() {
            const r = gSec.getBoundingClientRect();
            if (r.bottom > -100 && r.top < innerHeight + 100) {
                let act = 0;
                gCards.forEach((c, i) => {
                    const rc = c.getBoundingClientRect()
                      , nx = gCards[i + 1];
                    let t = 0;
                    if (nx) {
                        t = cl((rc.bottom - nx.getBoundingClientRect().top) / Math.max(1, rc.height - 26));
                    }
                    {
                        const q = t.toFixed(2);
                        if (c.__q !== q) {
                            c.__q = q;
                            c.style.setProperty('--d', q);
                        }
                    }
                    if (rc.top <= innerHeight * 0.5)
                        act = i;
                });
                gBtns.forEach((b, i) => b.classList.toggle('on', i === act));
            }
        }

        gTick();
        window.addEventListener('scroll', gTick, { passive: true });
        window.addEventListener('resize', gTick);
    })();

    /* ---- Aurora Glow Engine ---- */
    function aurora(host, petals, k, only) {
        if (!host) return null;
        petals = (window.innerWidth <= 960 ? Math.ceil(petals / 2) : petals);
        const a = document.createElement('div');
        a.className = 'aur' + (only ? ' po' : '');
        a.setAttribute('aria-hidden', 'true');
        let h = '';
        for (let n = 0; n < petals; n++) {
            const s = 14 + Math.random() * 20
              , x = (Math.random() * 100).toFixed(1)
              , d = ((11 + Math.random() * 10) * k).toFixed(1)
              , dl = (-Math.random() * 20 * k).toFixed(1)
              , sw = ((Math.random() - .4) * 22).toFixed(0);
            h += `<u style="--x:${x}%;--s:${s.toFixed(0)}px;--d:${d}s;--dl:${dl}s;--sw:${sw}vw"></u>`;
        }
        a.innerHTML = h;
        host.prepend(a);
        return a;
    }

    if ($('#gc')) aurora($('#gc'), 10, 2.5);

    /* ---- Platform Engine (Rotating Rings & Live Toasts) ---- */
    (function() {
        const ft = $('#platform-engine');
        if (!ft) return;

        const TB = {
            linkedin: '#0a66c2',
            instagram: 'linear-gradient(45deg,#fdc468,#f58529 25%,#dd2a7b 55%,#8134af 80%,#515bd4)',
            facebook: '#1877f2',
            youtube: '#ff0000',
            whatsapp: '#25d366',
            x: '#0a0a0a',
            meta: '#0467df',
            googleads: '#ffffff',
            telegram: '#26a5e4'
        };
        const TG = { googleads: '#4285f4' };
        const PC = {
            instagram: '#dd2a7b',
            googleads: '#4285f4',
            youtube: '#ff0000',
            telegram: '#26a5e4',
            facebook: '#1877f2',
            meta: '#0467df',
            whatsapp: '#25d366',
            x: '#0a0a0a'
        };

        const tile = k => `<span class="tile" style="--tb:${TB[k]};--tg:${TG[k] || '#fff'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICP[k].p}"/></svg></span>`;
        const OUT = ['instagram', 'googleads', 'youtube', 'telegram', 'facebook', 'meta', 'whatsapp', 'x'];
        if ($('#ftR2')) {
            $('#ftR2').innerHTML = OUT.map((k, i) => `<div class="arm" style="--a:${-90 + i * (360 / OUT.length)}deg;--c:${PC[k]};--F:${(3.2 + (i % 3) * .55).toFixed(2)}s;--dl:${-(i * .83).toFixed(2)}s"><i class="pu"></i><div class="ftl"><div class="tc">${tile(k)}</div></div></div>`).join('');
        }

        const SV = [
            ['WEB APPS', '<rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="8" x2="22" y2="8"/><circle cx="5" cy="5.5" r="1"/><circle cx="8" cy="5.5" r="1"/>'],
            ['MOBILE APPS', '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>'],
            ['CLOUD SAAS', '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>'],
            ['AUTOMATION', '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>'],
            ['AI &amp; TECH', '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>']
        ];
        if ($('#ftR1')) {
            $('#ftR1').innerHTML = SV.map((v, i) => `<div class="arm" style="--a:${-54 + i * 72}deg"><div class="ftl"><div class="tc"><span class="chip"><svg viewBox="0 0 24 24" aria-hidden="true">${v[1]}</svg>${v[0]}</span></div></div></div>`).join('');
        }

        let vis = false;
        const MSG = [
            ['NEW BUILD DEPLOYED', '#2563eb'],
            ['99.9% UPTIME', '#10b981'],
            ['APP STORE LIVE', '#0ea5e9'],
            ['API OPTIMIZED', '#6366f1'],
            ['SECURITY AUDITED', '#0f172a'],
            ['DATABASE SCALED', '#f59e0b']
        ];
        const POS = [[2, 14], [66, 6], [-3, 60], [72, 70], [26, 92], [58, 30]];
        let mi = 0;

        function toast() {
            const to = $('#ftTo');
            if (!to || to.children.length > 3) return;
            const m = MSG[mi % MSG.length]
                , p = POS[(mi * 2 + 1) % POS.length];
            mi++;
            const d = document.createElement('div');
            d.className = 'ts';
            d.style.cssText = 'left:' + p[0] + '%;top:' + p[1] + '%;--c:' + m[1];
            d.innerHTML = '<i></i>' + m[0];
            d.addEventListener('animationend', () => d.remove());
            to.appendChild(d);
        }

        if (!rm) {
            setInterval(() => {
                if (vis && !document.hidden) toast();
            }, 2200);
        }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(es => {
                vis = es[0].isIntersecting;
                if (vis && !ft.classList.contains('in')) ft.classList.add('in');
            }, { threshold: 0.12 }).observe(ft);

            new IntersectionObserver(es => ft.classList.toggle('live', es[0].isIntersecting), {
                rootMargin: '260px 0px 260px 0px'
            }).observe(ft);
        } else {
            vis = true;
            ft.classList.add('in', 'live');
        }

        aurora(ft, 8, 1.3);

    /* ---- Speed Up Featured Products Swiper ---- */
    (function() {
        function boostSwiper() {
            const swiperEl = document.querySelector('.elementor-element-b68c24e .swiper');
            if (swiperEl && swiperEl.swiper) {
                const sw = swiperEl.swiper;
                if (sw.params && sw.params.autoplay) {
                    sw.params.autoplay.delay = 1200;
                    sw.params.speed = 350;
                    if (sw.autoplay && !sw.autoplay.running) {
                        try { sw.autoplay.start(); } catch(e) {}
                    }
                }
            }
        }
        boostSwiper();
        window.addEventListener('load', boostSwiper);
        setTimeout(boostSwiper, 500);
        setTimeout(boostSwiper, 1500);
    })();

    })();
})();
