/**
 * ambient-background.js
 * Premium 60fps Ambient Background Animations for RID Tech
 * 1. Hero Constellation & Floating Star Nodes
 * 2. Footer Rising Cyber Sparks & Digital Matrix
 */

(function () {
    'use strict';

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    /* ==========================================================================
       1. HERO SECTION PARTICLES & CONSTELLATION NETWORK
       ========================================================================== */
    function initHeroBackground() {
        const heroes = document.querySelectorAll('.elementor-element-b1f2161, .rid-proj-hero, .rid-ab-hero-section, .rid-contact-hero');
        if (!heroes.length) return;

        heroes.forEach(function (hero) {
            // Ensure Hero Background Layer exists
            let bgLayer = hero.querySelector('.rid-hero-bg-layer');
            if (!bgLayer) {
                bgLayer = document.createElement('div');
                bgLayer.className = 'rid-hero-bg-layer';
                bgLayer.setAttribute('aria-hidden', 'true');
                bgLayer.innerHTML = `
                    <div class="rid-hero-grid-mesh"></div>
                    <div class="rid-hero-orb rid-hero-orb-1"></div>
                    <div class="rid-hero-orb rid-hero-orb-2"></div>
                    <div class="rid-hero-orb rid-hero-orb-3"></div>
                    <canvas class="rid-hero-canvas"></canvas>
                `;
                hero.insertBefore(bgLayer, hero.firstChild);
            }

            const canvas = bgLayer.querySelector('.rid-hero-canvas');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            let width = 0;
            let height = 0;
            let dpr = Math.min(window.devicePixelRatio || 1, 2);
            let particles = [];
            let mouse = { x: -1000, y: -1000, active: false, radius: 180 };

            // Crisp luminous particle colors for royal blue hero
            const particleColors = [
                'rgba(255, 255, 255, ',   // White Star
                'rgba(56, 189, 248, ',    // Cyan (#38bdf8)
                'rgba(186, 230, 253, ',   // Ice Diamond (#bae6fd)
                'rgba(254, 240, 138, '    // Subtle Gold Accent (#fef08a)
            ];

            function resizeHero() {
                width = hero.clientWidth || window.innerWidth;
                height = hero.clientHeight || hero.offsetHeight || 680;

                canvas.width = Math.floor(width * dpr);
                canvas.height = Math.floor(height * dpr);
                canvas.style.width = width + 'px';
                canvas.style.height = height + 'px';
                ctx.scale(dpr, dpr);

                const count = Math.max(30, Math.min(Math.floor(width / 24), 70));
                particles = [];
                for (let i = 0; i < count; i++) {
                    particles.push({
                        x: Math.random() * width,
                        y: Math.random() * height,
                        vx: (Math.random() - 0.5) * 0.8,
                        vy: (Math.random() - 0.5) * 0.8,
                        radius: Math.random() * 2.8 + 1.2,
                        color: particleColors[Math.floor(Math.random() * particleColors.length)],
                        baseAlpha: Math.random() * 0.4 + 0.55,
                        pulseSpeed: Math.random() * 0.03 + 0.015,
                        pulseVal: Math.random() * Math.PI * 2,
                        isStar: Math.random() > 0.75
                    });
                }
            }

            window.addEventListener('resize', resizeHero, { passive: true });
            resizeHero();

            hero.addEventListener('mousemove', function (e) {
                const rect = hero.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
                mouse.active = true;
            }, { passive: true });

            hero.addEventListener('mouseleave', function () {
                mouse.active = false;
                mouse.x = -1000;
                mouse.y = -1000;
            }, { passive: true });

            const maxDist = 140;
            const maxDistSq = maxDist * maxDist;

            function animateHero() {
                const heroRect = hero.getBoundingClientRect();
                // Only skip drawing if scrolled completely past hero
                if (heroRect.bottom > -100 && heroRect.top < window.innerHeight + 100) {
                    ctx.clearRect(0, 0, width, height);

                    const pLen = particles.length;

                    // 1. Draw particles & twinkling stars
                    for (let i = 0; i < pLen; i++) {
                        const p = particles[i];

                        p.x += p.vx;
                        p.y += p.vy;
                        p.pulseVal += p.pulseSpeed;

                        if (p.x < 0) { p.x = 0; p.vx *= -1; }
                        else if (p.x > width) { p.x = width; p.vx *= -1; }
                        if (p.y < 0) { p.y = 0; p.vy *= -1; }
                        else if (p.y > height) { p.y = height; p.vy *= -1; }

                        // Mouse interaction
                        if (mouse.active) {
                            const dx = mouse.x - p.x;
                            const dy = mouse.y - p.y;
                            const dist = Math.sqrt(dx * dx + dy * dy);
                            if (dist < mouse.radius && dist > 5) {
                                const force = (1 - dist / mouse.radius) * 0.85;
                                p.x -= (dx / dist) * force;
                                p.y -= (dy / dist) * force;
                            }
                        }

                        const currentAlpha = Math.max(0.2, Math.min(1, p.baseAlpha + Math.sin(p.pulseVal) * 0.3));

                        ctx.beginPath();
                        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                        ctx.fillStyle = p.color + currentAlpha + ')';
                        ctx.shadowColor = 'rgba(56, 189, 248, 0.9)';
                        ctx.shadowBlur = p.isStar ? 14 : 8;
                        ctx.fill();

                        // Extra sparkle cross for stars
                        if (p.isStar && currentAlpha > 0.6) {
                            ctx.strokeStyle = `rgba(255, 255, 255, ${currentAlpha * 0.6})`;
                            ctx.lineWidth = 0.8;
                            ctx.beginPath();
                            ctx.moveTo(p.x - p.radius * 2, p.y);
                            ctx.lineTo(p.x + p.radius * 2, p.y);
                            ctx.moveTo(p.x, p.y - p.radius * 2);
                            ctx.lineTo(p.x, p.y + p.radius * 2);
                            ctx.stroke();
                        }
                    }

                    // 2. Draw connecting constellation threads
                    ctx.shadowBlur = 0;
                    for (let i = 0; i < pLen; i++) {
                        const p1 = particles[i];
                        for (let j = i + 1; j < pLen; j++) {
                            const p2 = particles[j];
                            const dx = p1.x - p2.x;
                            const dy = p1.y - p2.y;
                            const distSq = dx * dx + dy * dy;

                            if (distSq < maxDistSq) {
                                const dist = Math.sqrt(distSq);
                                const lineAlpha = (1 - dist / maxDist) * 0.35;
                                ctx.beginPath();
                                ctx.moveTo(p1.x, p1.y);
                                ctx.lineTo(p2.x, p2.y);
                                ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
                                ctx.lineWidth = 1;
                                ctx.stroke();
                            }
                        }

                        // Mouse interactive lines
                        if (mouse.active) {
                            const dx = mouse.x - p1.x;
                            const dy = mouse.y - p1.y;
                            const distSq = dx * dx + dy * dy;
                            if (distSq < mouse.radius * mouse.radius) {
                                const dist = Math.sqrt(distSq);
                                const lineAlpha = (1 - dist / mouse.radius) * 0.55;
                                ctx.beginPath();
                                ctx.moveTo(p1.x, p1.y);
                                ctx.lineTo(mouse.x, mouse.y);
                                ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
                                ctx.lineWidth = 1.3;
                                ctx.stroke();
                            }
                        }
                    }
                }

                requestAnimationFrame(animateHero);
            }

            // Trigger first paint immediately
            animateHero();
        });
    }

    /* ==========================================================================
       2. FOOTER RISING CYBER SPARKS & DIGITAL MATRIX
       ========================================================================== */
    function initFooterBackground() {
        const footer = document.querySelector('.rid-footer');
        if (!footer) return;

        let bgEffects = footer.querySelector('.rid-footer-bg-effects');
        if (!bgEffects) {
            bgEffects = document.createElement('div');
            bgEffects.className = 'rid-footer-bg-effects';
            bgEffects.setAttribute('aria-hidden', 'true');
            footer.insertBefore(bgEffects, footer.firstChild);
        }

        let canvas = bgEffects.querySelector('#rid-footer-particle-canvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'rid-footer-particle-canvas';
            canvas.className = 'rid-footer-particle-canvas';
            bgEffects.appendChild(canvas);
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);
        let sparks = [];
        let footerMouse = { x: -1000, y: -1000, active: false };

        const sparkColors = [
            'rgba(56, 189, 248, ',  // Bright Cyan (#38bdf8)
            'rgba(14, 165, 233, ',  // Electric Sky (#0ea5e9)
            'rgba(129, 140, 248, ', // Neon Violet (#818cf8)
            'rgba(16, 185, 129, '   // Emerald Green (#10b981)
        ];

        function resizeFooter() {
            width = footer.clientWidth || window.innerWidth;
            height = footer.clientHeight || footer.offsetHeight || 550;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';
            ctx.scale(dpr, dpr);

            const count = Math.max(26, Math.min(Math.floor(width / 30), 65));
            sparks = [];
            for (let i = 0; i < count; i++) {
                sparks.push(createSpark(true));
            }
        }

        function createSpark(randomY) {
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : height + Math.random() * 25,
                radius: Math.random() * 2.4 + 1.0,
                speedY: Math.random() * 0.8 + 0.4,
                driftAngle: Math.random() * Math.PI * 2,
                driftSpeed: Math.random() * 0.02 + 0.008,
                driftAmp: Math.random() * 0.7 + 0.3,
                color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
                alpha: Math.random() * 0.6 + 0.35,
                glow: Math.random() * 14 + 6
            };
        }

        window.addEventListener('resize', resizeFooter, { passive: true });
        resizeFooter();

        footer.addEventListener('mousemove', function (e) {
            const rect = footer.getBoundingClientRect();
            footerMouse.x = e.clientX - rect.left;
            footerMouse.y = e.clientY - rect.top;
            footerMouse.active = true;
        }, { passive: true });

        footer.addEventListener('mouseleave', function () {
            footerMouse.active = false;
            footerMouse.x = -1000;
            footerMouse.y = -1000;
        }, { passive: true });

        function animateFooterSparks() {
            ctx.clearRect(0, 0, width, height);

            const sLen = sparks.length;
            for (let i = 0; i < sLen; i++) {
                const s = sparks[i];

                s.y -= s.speedY;
                s.driftAngle += s.driftSpeed;
                s.x += Math.sin(s.driftAngle) * s.driftAmp;

                if (s.y < -15) {
                    sparks[i] = createSpark(false);
                }

                if (footerMouse.active) {
                    const dx = footerMouse.x - s.x;
                    const dy = footerMouse.y - s.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120 && dist > 5) {
                        const push = (1 - dist / 120) * 0.9;
                        s.x -= (dx / dist) * push;
                        s.y -= (dy / dist) * push;
                    }
                }

                ctx.beginPath();
                ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                ctx.fillStyle = s.color + s.alpha + ')';
                ctx.shadowColor = s.color + '0.95)';
                ctx.shadowBlur = s.glow;
                ctx.fill();
            }

            // Connecting cyber rays between nearby sparks
            ctx.shadowBlur = 0;
            for (let i = 0; i < sLen; i++) {
                const s1 = sparks[i];
                for (let j = i + 1; j < sLen; j++) {
                    const s2 = sparks[j];
                    const dx = s1.x - s2.x;
                    const dy = s1.y - s2.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq < 7225) { // < 85px
                        const dist = Math.sqrt(distSq);
                        const linkAlpha = (1 - dist / 85) * 0.25;
                        ctx.beginPath();
                        ctx.moveTo(s1.x, s1.y);
                        ctx.lineTo(s2.x, s2.y);
                        ctx.strokeStyle = `rgba(56, 189, 248, ${linkAlpha})`;
                        ctx.lineWidth = 0.9;
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(animateFooterSparks);
        }

        animateFooterSparks();
    }

    /* ==========================================================================
       INITIALIZE
       ========================================================================== */
    function init() {
        initHeroBackground();
        initFooterBackground();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
