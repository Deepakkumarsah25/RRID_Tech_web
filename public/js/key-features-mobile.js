/**
 * key-features-mobile.js
 * Powers interactive spotlight switching on Desktop and clean accordion drawers on Tablet & Mobile.
 */
(function () {
    function initKeyFeaturesShowcase() {
        if (window.__ridKfInit) return;
        var dataEl = document.getElementById('ridKfDataJson');
        var listEl = document.getElementById('ridKfList');
        if (!dataEl || !listEl) return;

        var pillars = [];
        try {
            pillars = JSON.parse(dataEl.textContent || '[]');
        } catch (_) {
            return;
        }
        if (!pillars.length) return;
        window.__ridKfInit = true;

        var badgeEl = document.getElementById('ridKfSpotBadge');
        var numEl = document.getElementById('ridKfSpotNum');
        var iconEl = document.getElementById('ridKfSpotIcon');
        var titleEl = document.getElementById('ridKfSpotTitle');
        var descEl = document.getElementById('ridKfSpotDesc');
        var pointsEl = document.getElementById('ridKfSpotPoints');
        var ctaEl = document.getElementById('ridKfSpotCta');
        var ctaLabelEl = document.getElementById('ridKfSpotCtaLabel');

        var rows = Array.prototype.slice.call(listEl.querySelectorAll('.rid-kf-row'));

        function setActivePillar(idx) {
            var item = pillars[idx];
            if (!item) return;

            rows.forEach(function (row, rIdx) {
                var active = rIdx === idx;
                row.classList.toggle('is-active', active);
                var btn = row.querySelector('[data-kf-trigger]');
                if (btn) {
                    btn.setAttribute('aria-selected', active ? 'true' : 'false');
                    btn.setAttribute('aria-expanded', active ? 'true' : 'false');
                }
            });

            if (badgeEl) badgeEl.textContent = item.badge;
            if (numEl) numEl.textContent = item.num;
            if (iconEl) {
                iconEl.src = item.icon;
                iconEl.alt = item.title;
            }
            if (titleEl) titleEl.textContent = item.title;
            if (descEl) descEl.textContent = item.desc;
            if (pointsEl) {
                pointsEl.innerHTML = '';
                (item.points || []).forEach(function (pt) {
                    var li = document.createElement('li');
                    li.textContent = pt;
                    pointsEl.appendChild(li);
                });
            }
            if (ctaEl) ctaEl.href = item.href;
            if (ctaLabelEl) ctaLabelEl.textContent = item.cta;
        }

        rows.forEach(function (row, idx) {
            var btn = row.querySelector('[data-kf-trigger]');
            if (!btn) return;
            btn.addEventListener('click', function () {
                setActivePillar(idx);
            });
            row.addEventListener('mouseenter', function () {
                if (window.innerWidth > 960) {
                    setActivePillar(idx);
                }
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initKeyFeaturesShowcase);
    } else {
        initKeyFeaturesShowcase();
    }
})();
