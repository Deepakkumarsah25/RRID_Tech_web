/**
 * key-features-mobile.js
 * Builds a smooth, continuous Right-to-Left marquee of all Key Features cards for mobile view.
 */
(function () {
    function buildKeyFeaturesMobileMarquee() {
        if (document.getElementById('rid-kf-mobile-marquee')) return;

        const headingSection = document.querySelector('.elementor-element-7c44803');
        const row1 = document.querySelector('.elementor-element-4162aad');
        const row2 = document.querySelector('.elementor-element-d62b5cf');
        if (!headingSection || !row1 || !row2) return;

        const items = [];
        [row1, row2].forEach(row => {
            row.querySelectorAll('.info-banner-front-content').forEach(front => {
                const img = front.querySelector('img');
                const titleEl = front.querySelector('.asb-title');
                const subEl = front.querySelector('.asb-sub-title');

                const iconSrc = img ? (img.getAttribute('data-lzl-src') || img.getAttribute('src') || '') : '';
                const iconAlt = img ? (img.getAttribute('alt') || 'Feature') : 'Feature';
                const title = titleEl ? titleEl.textContent.trim() : '';
                const sub = subEl ? subEl.textContent.trim() : '';

                if (title) {
                    items.push({ iconSrc, iconAlt, title, sub });
                }
            });
        });

        if (!items.length) return;

        const marquee = document.createElement('div');
        marquee.className = 'rid-kf-mobile-marquee';
        marquee.id = 'rid-kf-mobile-marquee';

        const track = document.createElement('div');
        track.className = 'rid-kf-track';

        // Duplicate items once for seamless infinite Right-to-Left loop
        const allItems = items.concat(items);
        allItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'rid-kf-card';

            const iconWrap = document.createElement('div');
            iconWrap.className = 'rid-kf-icon-wrap';
            if (item.iconSrc) {
                const img = document.createElement('img');
                img.src = item.iconSrc;
                img.alt = item.iconAlt;
                img.className = 'rid-kf-icon';
                iconWrap.appendChild(img);
            }
            card.appendChild(iconWrap);

            const h6 = document.createElement('h6');
            h6.className = 'rid-kf-title';
            h6.textContent = item.title;
            card.appendChild(h6);

            if (item.sub) {
                const sub = document.createElement('p');
                sub.className = 'rid-kf-sub';
                sub.textContent = item.sub;
                card.appendChild(sub);
            }

            track.appendChild(card);
        });

        marquee.appendChild(track);
        headingSection.insertAdjacentElement('afterend', marquee);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', buildKeyFeaturesMobileMarquee);
    } else {
        buildKeyFeaturesMobileMarquee();
    }
})();
