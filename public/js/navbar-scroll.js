/**
 * RID Tech Enterprise Navbar Controller
 * Manages transparent-to-navy sticky scroll transition, interactive mega menus,
 * and the 9-dot quick launcher.
 */
(function () {
    'use strict';

    var SCROLL_THRESHOLD = 24;
    var HOVER_OPEN_DELAY = 75;
    var HOVER_CLOSE_DELAY = 140;

    function getHeader() {
        return document.querySelector('.fd-header');
    }

    function updateNavbarState() {
        var header = getHeader();
        if (!header) return;
        var scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
        header.classList.toggle('is-scrolled', scrollTop > SCROLL_THRESHOLD);
    }

    function syncOverlayState() {
        var header = getHeader();
        if (!header) return;
        var hasMega = Boolean(document.querySelector('.rid-has-mega.is-open'));
        var appsPopover = document.getElementById('fd-apps-popover');
        var hasApps = Boolean(appsPopover && appsPopover.classList.contains('fd-apps-open'));
        header.classList.toggle('rid-has-open-overlay', hasMega || hasApps);
    }

    function highlightActiveNavLink() {
        var path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
        var links = document.querySelectorAll('.fd-header .fd-nav-link[href]');
        links.forEach(function (link) {
            var href = link.getAttribute('href') || '';
            var cleanHref = href.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
            var isMatch = (cleanHref === '/' && path === '/') || (cleanHref !== '/' && path === cleanHref);
            if (isMatch) {
                link.classList.add('fd-nav-active');
                link.setAttribute('aria-current', 'page');
            }
        });
    }

    function initEnterpriseNavigation() {
        if (window.__ridNavbarInitialized) return;
        window.__ridNavbarInitialized = true;

        var megaItems = Array.prototype.slice.call(document.querySelectorAll('.rid-has-mega'));
        var megaTriggers = Array.prototype.slice.call(document.querySelectorAll('.rid-nav-trigger'));
        var appsBtn = document.getElementById('fd-apps-toggle');
        var appsPopover = document.getElementById('fd-apps-popover');

        var openTimer = null;
        var closeTimer = null;
        var activeMegaItem = null;

        function clearTimers() {
            if (openTimer) {
                clearTimeout(openTimer);
                openTimer = null;
            }
            if (closeTimer) {
                clearTimeout(closeTimer);
                closeTimer = null;
            }
        }

        function closeAllMegas() {
            clearTimers();
            megaItems.forEach(function (item) {
                item.classList.remove('is-open');
                var btn = item.querySelector('.rid-nav-trigger');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
            activeMegaItem = null;
            syncOverlayState();
        }

        function positionMega(item) {
            if (!item) return;
            var mega = item.querySelector('.rid-megamenu');
            if (!mega || mega.classList.contains('rid-megamenu--services')) return;

            mega.style.left = '';
            mega.style.right = '';

            var itemRect = item.getBoundingClientRect();
            var megaWidth = mega.offsetWidth || 640;
            var vw = window.innerWidth;
            var margin = 16;

            // Center the dropdown directly beneath the hovered nav item, clamped to viewport
            var itemCenter = itemRect.left + (itemRect.width / 2);
            var idealViewportLeft = itemCenter - (megaWidth / 2);
            var maxViewportLeft = Math.max(margin, vw - margin - megaWidth);
            var clampedViewportLeft = Math.max(margin, Math.min(idealViewportLeft, maxViewportLeft));

            mega.style.left = (clampedViewportLeft - itemRect.left) + 'px';
            mega.style.right = 'auto';
        }

        function openMega(item) {
            if (!item) return;
            clearTimers();
            if (activeMegaItem && activeMegaItem !== item) {
                activeMegaItem.classList.remove('is-open');
                var prevBtn = activeMegaItem.querySelector('.rid-nav-trigger');
                if (prevBtn) prevBtn.setAttribute('aria-expanded', 'false');
            }
            closeAppsPopover();
            positionMega(item);
            item.classList.add('is-open');
            var btn = item.querySelector('.rid-nav-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'true');
            activeMegaItem = item;
            syncOverlayState();
        }

        function closeAppsPopover() {
            if (!appsPopover || !appsBtn) return;
            appsPopover.classList.remove('fd-apps-open');
            appsBtn.setAttribute('aria-expanded', 'false');
            syncOverlayState();
        }

        function toggleAppsPopover() {
            if (!appsPopover || !appsBtn) return;
            var willOpen = !appsPopover.classList.contains('fd-apps-open');
            if (willOpen) {
                closeAllMegas();
                appsPopover.classList.add('fd-apps-open');
                appsBtn.setAttribute('aria-expanded', 'true');
            } else {
                closeAppsPopover();
            }
            syncOverlayState();
        }

        megaItems.forEach(function (item) {
            var trigger = item.querySelector('.rid-nav-trigger');

            item.addEventListener('mouseenter', function () {
                if (window.innerWidth < 1024) return;
                clearTimers();
                if (activeMegaItem === item) return;
                var delay = activeMegaItem ? 25 : HOVER_OPEN_DELAY;
                openTimer = setTimeout(function () {
                    openMega(item);
                }, delay);
            });

            item.addEventListener('mouseleave', function () {
                if (window.innerWidth < 1024) return;
                clearTimers();
                closeTimer = setTimeout(function () {
                    if (activeMegaItem === item) {
                        closeAllMegas();
                    }
                }, HOVER_CLOSE_DELAY);
            });

            if (trigger) {
                trigger.addEventListener('keydown', function (e) {
                    var idx = megaTriggers.indexOf(trigger);
                    if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        var next = megaTriggers[(idx + 1) % megaTriggers.length];
                        if (next) next.focus();
                    } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        var prev = megaTriggers[(idx - 1 + megaTriggers.length) % megaTriggers.length];
                        if (prev) prev.focus();
                    } else if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        openMega(item);
                        var firstLink = item.querySelector('.rid-mm-link, .rid-srv-card');
                        if (firstLink) firstLink.focus();
                    } else if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (item.classList.contains('is-open')) {
                            closeAllMegas();
                        } else {
                            openMega(item);
                        }
                    }
                });
            }

            item.querySelectorAll('.rid-mm-link, .rid-srv-card, .rid-srv-explore-btn').forEach(function (a) {
                a.addEventListener('click', function (e) {
                    closeAllMegas();
                    handleSamePageHashScroll(e, a);
                });
            });
        });

        function handleSamePageHashScroll(e, anchor) {
            try {
                var url = new URL(anchor.href, window.location.origin);
                var currentPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
                var targetPath = (url.pathname || '/').replace(/\/+$/, '') || '/';
                if (url.origin === window.location.origin && targetPath === currentPath && url.hash) {
                    var targetEl = document.getElementById(url.hash.slice(1));
                    if (targetEl) {
                        e.preventDefault();
                        history.pushState(null, '', url.pathname + url.hash);
                        window.dispatchEvent(new Event('hashchange'));
                        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            } catch (err) {}
        }

        window.addEventListener('click', function (e) {
            var clickedTrigger = e.target.closest('.rid-nav-trigger');
            if (clickedTrigger) {
                e.preventDefault();
                e.stopPropagation();
                var parentItem = clickedTrigger.closest('.rid-has-mega');
                if (parentItem && parentItem.classList.contains('is-open')) {
                    closeAllMegas();
                } else {
                    openMega(parentItem);
                }
                return;
            }

            if (e.target.closest('#fd-apps-toggle')) {
                e.preventDefault();
                e.stopPropagation();
                toggleAppsPopover();
                return;
            }

            if (!e.target.closest('.rid-has-mega') && !e.target.closest('.rid-megamenu')) {
                if (activeMegaItem) closeAllMegas();
            }
            if (appsPopover && appsPopover.classList.contains('fd-apps-open') && !e.target.closest('.fd-apps-launcher')) {
                closeAppsPopover();
            }
        }, true);

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                var focusTrigger = activeMegaItem ? activeMegaItem.querySelector('.rid-nav-trigger') : null;
                if (activeMegaItem) {
                    closeAllMegas();
                    if (focusTrigger) focusTrigger.focus();
                }
                if (appsPopover && appsPopover.classList.contains('fd-apps-open')) {
                    closeAppsPopover();
                    if (appsBtn) appsBtn.focus();
                }
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth < 1024 && activeMegaItem) {
                closeAllMegas();
            } else if (activeMegaItem) {
                positionMega(activeMegaItem);
            }
        });

        window.__ridCloseDesktopOverlays = function () {
            closeAllMegas();
            closeAppsPopover();
        };
    }

    function boot() {
        updateNavbarState();
        highlightActiveNavLink();
        initEnterpriseNavigation();
    }

    window.addEventListener('scroll', updateNavbarState, { passive: true });
    window.addEventListener('load', boot);
    window.addEventListener('pageshow', updateNavbarState);

    if (document.readyState !== 'loading') {
        boot();
    } else {
        document.addEventListener('DOMContentLoaded', boot);
    }
})();
