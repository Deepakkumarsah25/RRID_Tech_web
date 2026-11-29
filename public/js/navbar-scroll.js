/**
 * navbar-scroll.js
 * Handles theme-matched transparent-to-frosted-navy scroll transition,
 * active route highlighting, and 9-dot quick app launcher popover.
 */
(function () {
    var SCROLL_THRESHOLD = 24;

    function updateNavbarState() {
        var header = document.querySelector('.fd-header');
        if (!header) return;
        var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
        if (scrollTop > SCROLL_THRESHOLD) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    }

    function highlightActiveNavLink() {
        var pathname = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
        var links = document.querySelectorAll('.fd-nav-link');
        links.forEach(function (link) {
            link.classList.remove('fd-nav-active');
            var href = link.getAttribute('href') || '';
            if (!href || href.indexOf('#') !== -1) return;
            var normalized = href.replace(/\/+$/, '') || '/';
            if (normalized === pathname) {
                link.classList.add('fd-nav-active');
            }
        });
    }

    function initAppsLauncher() {
        if (window.__ridAppsLauncherInit) return;
        window.__ridAppsLauncherInit = true;

        window.addEventListener('click', function (e) {
            if (!e.target || typeof e.target.closest !== 'function') return;
            var launcher = document.querySelector('.fd-apps-launcher');
            var toggleBtn = e.target.closest('#fd-apps-toggle');

            if (toggleBtn && launcher) {
                e.preventDefault();
                e.stopPropagation();
                var isOpen = launcher.classList.toggle('fd-open');
                toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                return;
            }

            if (launcher && launcher.classList.contains('fd-open') && !e.target.closest('.fd-apps-popover')) {
                launcher.classList.remove('fd-open');
                var btn = document.getElementById('fd-apps-toggle');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            }
        }, true);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                var launcher = document.querySelector('.fd-apps-launcher');
                var btn = document.getElementById('fd-apps-toggle');
                if (launcher) launcher.classList.remove('fd-open');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    updateNavbarState();
    highlightActiveNavLink();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            updateNavbarState();
            highlightActiveNavLink();
            initAppsLauncher();
        });
    } else {
        highlightActiveNavLink();
        initAppsLauncher();
    }

    window.addEventListener('scroll', updateNavbarState, { passive: true });
    window.addEventListener('load', updateNavbarState);
    window.addEventListener('pageshow', updateNavbarState);
})();
