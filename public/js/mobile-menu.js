/**
 * mobile-menu.js
 * Reliable mobile navigation drawer & services accordion handler across all pages.
 */
(function () {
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
        `;
        document.head.appendChild(style);
    }

    function initMobileMenu() {
        injectMobileMenuStyles();
        if (window.__ridMobileMenuInit) return;
        window.__ridMobileMenuInit = true;

        function openMobileMenu() {
            const mobileOverlay = document.getElementById('fd-mobile-overlay');
            const mobileMenu = document.getElementById('fd-mobile-menu');
            if (mobileOverlay) mobileOverlay.classList.add('fd-open');
            if (mobileMenu) mobileMenu.classList.add('fd-open');
            document.body.classList.add('fd-menu-open');
        }

        function closeMobileMenu() {
            const mobileOverlay = document.getElementById('fd-mobile-overlay');
            const mobileMenu = document.getElementById('fd-mobile-menu');
            if (mobileOverlay) mobileOverlay.classList.remove('fd-open');
            if (mobileMenu) mobileMenu.classList.remove('fd-open');
            document.body.classList.remove('fd-menu-open');
        }

        // Capture-phase on window fires before any document-level lazy-load interceptors
        window.addEventListener('click', function (e) {
            if (!e.target || typeof e.target.closest !== 'function') return;

            const toggleBtn = e.target.closest('.fd-mobile-toggle, #fd-mobile-toggle');
            if (toggleBtn) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                const mobileMenu = document.getElementById('fd-mobile-menu');
                if (mobileMenu && mobileMenu.classList.contains('fd-open')) {
                    closeMobileMenu();
                } else {
                    openMobileMenu();
                }
                return;
            }

            const closeBtn = e.target.closest('#fd-mobile-close');
            const overlay = e.target.closest('#fd-mobile-overlay');
            if (closeBtn || overlay) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                closeMobileMenu();
                return;
            }

            const servicesBtn = e.target.closest('#fd-services-toggle');
            if (servicesBtn) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                const servicesContent = document.getElementById('fd-services-content');
                servicesBtn.classList.toggle('fd-open');
                if (servicesContent) servicesContent.classList.toggle('fd-open');
                return;
            }

            const navLink = e.target.closest('.fd-mobile-link, .fd-mobile-subitem a');
            if (navLink) {
                closeMobileMenu();
            }
        }, true);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobileMenu);
    } else {
        initMobileMenu();
    }
})();
