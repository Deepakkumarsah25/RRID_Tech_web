/**
 * Mobile Navigation Drawer & Accordion Controller
 * Works reliably alongside lazy-load click interceptors using capture-phase delegation.
 */
(function () {
<<<<<<< HEAD
    'use strict';

    if (window.__ridMobileMenuBound) return;
    window.__ridMobileMenuBound = true;

    function getMobileElements() {
        return {
            toggle: document.getElementById('fd-mobile-toggle'),
            menu: document.getElementById('fd-mobile-menu'),
            overlay: document.getElementById('fd-mobile-overlay')
        };
    }

    function closeAllAccordions(menu) {
        if (!menu) return;
        menu.querySelectorAll('.rid-mob-acc-btn').forEach(function (btn) {
            btn.classList.remove('fd-open');
            btn.setAttribute('aria-expanded', 'false');
        });
        menu.querySelectorAll('.rid-mob-acc-panel').forEach(function (panel) {
            panel.classList.remove('fd-open');
        });
    }
=======
    function injectMobileMenuStyles() {
        if (document.getElementById('rid-mobile-menu-open-css')) return;
        const style = document.createElement('style');
        style.id = 'rid-mobile-menu-open-css';
        style.textContent = `
            .fd-mobile-overlay {
                position: fixed !important;
                inset: 0 !important;
                background: rgba(15, 23, 42, 0.55) !important;
                backdrop-filter: blur(4px) !important;
                z-index: 999998 !important;
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                transition: opacity 0.25s ease, visibility 0.25s ease;
            }
            .fd-mobile-overlay.fd-open {
                opacity: 1 !important;
                visibility: visible !important;
                pointer-events: auto !important;
            }
            .fd-mobile-menu {
                z-index: 999999 !important;
                transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
            }
            .fd-mobile-menu.fd-open {
                transform: translateX(0) !important;
                visibility: visible !important;
                box-shadow: -10px 0 35px rgba(0, 0, 0, 0.25) !important;
            }
            .fd-mobile-accordion-content {
                display: none;
            }
            .fd-mobile-accordion-content.fd-open {
                display: block !important;
                max-height: 900px !important;
                opacity: 1 !important;
                visibility: visible !important;
            }
            .fd-mobile-accordion-toggle i {
                transition: transform 0.25s ease;
            }
            .fd-mobile-accordion-toggle.fd-open i {
                transform: rotate(180deg) !important;
            }
            body.fd-menu-open {
                overflow: hidden !important;
            }
            /* Desktop Mega-Menu Viewport Fit, Scroll Containment & Pinned Footer */
            #fd-megamenu-services {
                max-height: calc(100vh - 96px) !important;
                background: rgba(255, 255, 255, 0.97) !important;
                backdrop-filter: blur(20px) !important;
                -webkit-backdrop-filter: blur(20px) !important;
                align-items: stretch !important;
            }
            #fd-megamenu-services .fd-mm-sidebar {
                overflow-y: auto !important;
                overscroll-behavior: contain !important;
                max-height: calc(100vh - 96px) !important;
            }
            #fd-megamenu-services .fd-mm-panels {
                flex: 1 !important;
                display: flex !important;
                flex-direction: column !important;
                max-height: calc(100vh - 96px) !important;
                overflow: hidden !important;
            }
            #fd-megamenu-services .fd-mm-panel.fd-active {
                display: flex !important;
                flex-direction: column !important;
                height: 100% !important;
                max-height: calc(100vh - 96px) !important;
                padding: 22px 26px 18px !important;
                overflow: hidden !important;
            }
            #fd-megamenu-services .fd-mm-panel-header {
                flex-shrink: 0 !important;
                margin-bottom: 14px !important;
            }
            #fd-megamenu-services .fd-mm-grid {
                flex: 1 1 auto !important;
                overflow-y: auto !important;
                overscroll-behavior: contain !important;
                padding-right: 6px !important;
                gap: 10px !important;
            }
            #fd-panel-ecommerce .fd-mm-grid,
            #fd-panel-erp .fd-mm-grid {
                grid-template-columns: repeat(3, 1fr) !important;
            }
            #fd-megamenu-services .fd-mm-card {
                padding: 11px 14px !important;
            }
            #fd-megamenu-services .fd-mm-panel-footer {
                flex-shrink: 0 !important;
                margin-top: 14px !important;
                padding-top: 14px !important;
                border-top: 1px solid rgba(226, 232, 240, 0.85) !important;
            }
        `;
        document.head.appendChild(style);
    }

    function initDesktopMegamenuTabs() {
        const tabs = document.querySelectorAll('#fd-mm-tabs .fd-mm-tab');
        const panels = document.querySelectorAll('#fd-mm-panels .fd-mm-panel');
        if (!tabs.length || !panels.length) return;

        tabs.forEach(function (tab) {
            tab.addEventListener('mouseenter', function () {
                const panelId = tab.getAttribute('data-panel');
                tabs.forEach(function (t) { t.classList.remove('fd-active'); });
                tab.classList.add('fd-active');

                panels.forEach(function (p) {
                    p.classList.remove('fd-active');
                    if (p.id === 'fd-panel-' + panelId) {
                        p.classList.add('fd-active');
                    }
                });
            });
        });
    }

    function initMobileMenu() {
        injectMobileMenuStyles();
        initDesktopMegamenuTabs();
        if (window.__ridMobileMenuInit) return;
        window.__ridMobileMenuInit = true;
>>>>>>> 6605a2556d2c8d6bbb10cec3325c1ebedb7990a1

    function openMobileMenu() {
        var els = getMobileElements();
        if (!els.menu) return;
        if (typeof window.__ridCloseDesktopOverlays === 'function') {
            window.__ridCloseDesktopOverlays();
        }
        els.menu.classList.add('fd-open');
        els.menu.setAttribute('aria-hidden', 'false');
        if (els.overlay) {
            els.overlay.classList.add('fd-open');
            els.overlay.setAttribute('aria-hidden', 'false');
        }
        if (els.toggle) {
            els.toggle.setAttribute('aria-expanded', 'true');
        }
        document.body.classList.add('fd-menu-open');
    }

    function closeMobileMenu() {
        var els = getMobileElements();
        if (els.menu) {
            els.menu.classList.remove('fd-open');
            els.menu.setAttribute('aria-hidden', 'true');
        }
        if (els.overlay) {
            els.overlay.classList.remove('fd-open');
            els.overlay.setAttribute('aria-hidden', 'true');
        }
        if (els.toggle) {
            els.toggle.setAttribute('aria-expanded', 'false');
        }
        document.body.classList.remove('fd-menu-open');
    }

    window.__ridCloseMobileMenu = closeMobileMenu;

    function toggleAccordion(btn) {
        var panelId = btn.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        if (!panel) return;

        var isCurrentlyOpen = btn.classList.contains('fd-open');
        var menu = btn.closest('.fd-mobile-menu');
        closeAllAccordions(menu);

        if (!isCurrentlyOpen) {
            btn.classList.add('fd-open');
            btn.setAttribute('aria-expanded', 'true');
            panel.classList.add('fd-open');
        }
    }

    function toggleSubAccordion(btn) {
        var panelId = btn.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        if (!panel) return;

        var willOpen = !btn.classList.contains('fd-open');
        var group = btn.closest('.rid-mob-srv-categories');
        if (group) {
            group.querySelectorAll('.rid-mob-subacc-btn').forEach(function (b) {
                b.classList.remove('fd-open');
                b.setAttribute('aria-expanded', 'false');
            });
            group.querySelectorAll('.rid-mob-subacc-panel').forEach(function (p) {
                p.classList.remove('fd-open');
            });
        }
        if (willOpen) {
            btn.classList.add('fd-open');
            btn.setAttribute('aria-expanded', 'true');
            panel.classList.add('fd-open');
        }
    }

    window.addEventListener('click', function (e) {
        if (e.target.closest('#fd-mobile-toggle')) {
            e.preventDefault();
            e.stopPropagation();
            var els = getMobileElements();
            if (els.menu && els.menu.classList.contains('fd-open')) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
            return;
        }

        if (e.target.closest('#fd-mobile-close') || e.target.closest('#fd-mobile-overlay')) {
            e.preventDefault();
            e.stopPropagation();
            closeMobileMenu();
            return;
        }

        var subAccBtn = e.target.closest('.rid-mob-subacc-btn');
        if (subAccBtn) {
            e.preventDefault();
            e.stopPropagation();
            toggleSubAccordion(subAccBtn);
            return;
        }

        var accBtn = e.target.closest('.rid-mob-acc-btn');
        if (accBtn) {
            e.preventDefault();
            e.stopPropagation();
            toggleAccordion(accBtn);
            return;
        }

        if (e.target.closest('.fd-mobile-link, .fd-mobile-subitem a, .rid-mob-explore-all, .rid-mobile-brand')) {
            closeMobileMenu();
        }
    }, true);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            var els = getMobileElements();
            if (els.menu && els.menu.classList.contains('fd-open')) {
                closeMobileMenu();
                if (els.toggle) els.toggle.focus();
            }
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) {
            var els = getMobileElements();
            if (els.menu && els.menu.classList.contains('fd-open')) {
                closeMobileMenu();
            }
        }
    });
})();
