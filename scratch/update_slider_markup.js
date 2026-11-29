const fs = require('fs');
const path = require('path');

const homeModel = require('../models/homeModel');
const testimonials = homeModel.testimonials;

const ejsPath = path.join(__dirname, '..', 'views', 'home.ejs');
const htmlPath = path.join(__dirname, '..', 'index.html');

let ejsContent = fs.readFileSync(ejsPath, 'utf8');
let htmlContent = fs.readFileSync(htmlPath, 'utf8');

const ejsSection = `<!-- ==========================================================================
     SECTION: REVIEWS & CLIENT TESTIMONIALS (RID Tech)
     Compact Horizontal Scrollable Slider | Unclickable Cards | Fully Responsive
     ========================================================================== -->
<section class="rid-testimonials-section" id="client_reviews">
    <div class="rid-t-container">
        
        <!-- Header Row: Title & Subtitle on Left, Controls on Right -->
        <div class="rid-t-header-row">
            <div class="rid-t-header-left">
                <div class="rid-t-pill">
                    <span class="rid-t-pill-dot"></span>
                    <span>CLIENT REVIEWS</span>
                </div>
                <h2 class="rid-t-title">
                    Trusted by Founders & <span class="rid-t-title-gradient">Enterprise Leaders</span>
                </h2>
                <p class="rid-t-subtitle">
                    Real feedback from visionary CTOs and product teams engineered by RID Tech.
                </p>
            </div>

            <div class="rid-t-header-right">
                <div class="rid-t-rating-chip" title="5.0 Rating based on enterprise deliveries">
                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <span><strong>5.0 / 5.0</strong> (100+ Projects)</span>
                </div>
                <div class="rid-t-nav-btns">
                    <button type="button" class="rid-t-nav-btn" id="ridTPrev" aria-label="Previous Testimonial">
                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path></svg>
                    </button>
                    <button type="button" class="rid-t-nav-btn" id="ridTNext" aria-label="Next Testimonial">
                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Horizontal Scrollable Slider Track -->
        <div class="rid-t-slider-wrap">
            <div class="rid-t-track" id="ridTestimonialsTrack">
                <% (home.testimonials || []).forEach(function(item) { %>
                    <div class="rid-t-card">
                        <!-- Top Star Rating + Scope Tag -->
                        <div class="rid-t-card-top">
                            <div class="rid-t-card-stars" aria-label="<%= item.rating %> out of 5 stars">
                                <% for(let i=0; i < (item.rating || 5); i++) { %>
                                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                <% } %>
                            </div>
                            <span class="rid-t-tag"><%= item.tag || 'Verified Client' %></span>
                        </div>

                        <!-- Quote -->
                        <div class="rid-t-quote-wrap">
                            <svg class="rid-t-quote-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"></path></svg>
                            <p class="rid-t-quote">"<%= item.quote %>"</p>
                        </div>

                        <!-- Author Details -->
                        <div class="rid-t-author-wrap">
                            <div class="rid-t-avatar" style="background: <%= item.avatarBg || 'linear-gradient(135deg, #2563eb, #1d4ed8)' %>">
                                <span><%= item.initials || 'CL' %></span>
                                <div class="rid-t-avatar-badge" title="Verified Client">
                                    <svg width="9" height="9" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
                                </div>
                            </div>
                            <div class="rid-t-author-info">
                                <h4 class="rid-t-name"><%= item.author %></h4>
                                <p class="rid-t-role"><%= item.role %></p>
                                <p class="rid-t-scope">
                                    <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
                                    <span><%= item.project %></span>
                                </p>
                            </div>
                        </div>
                    </div>
                <% }); %>
            </div>
        </div>

    </div>
</section>

<script>
(function() {
    function initTestimonialsSlider() {
        var track = document.getElementById('ridTestimonialsTrack');
        var prev = document.getElementById('ridTPrev');
        var next = document.getElementById('ridTNext');
        if (!track || !prev || !next) return;

        var scrollStep = 380;
        prev.addEventListener('click', function(e) {
            e.preventDefault();
            track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
        });
        next.addEventListener('click', function(e) {
            e.preventDefault();
            track.scrollBy({ left: scrollStep, behavior: 'smooth' });
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTestimonialsSlider);
    } else {
        initTestimonialsSlider();
    }
})();
</script>
`;

const staticCards = testimonials.map(item => `
                    <div class="rid-t-card">
                        <!-- Top Star Rating + Scope Tag -->
                        <div class="rid-t-card-top">
                            <div class="rid-t-card-stars" aria-label="${item.rating} out of 5 stars">
                                ${Array.from({length: item.rating || 5}).map(() => `
                                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                `).join('')}
                            </div>
                            <span class="rid-t-tag">${item.tag || 'Verified Client'}</span>
                        </div>

                        <!-- Quote -->
                        <div class="rid-t-quote-wrap">
                            <svg class="rid-t-quote-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"></path></svg>
                            <p class="rid-t-quote">"${item.quote}"</p>
                        </div>

                        <!-- Author Details -->
                        <div class="rid-t-author-wrap">
                            <div class="rid-t-avatar" style="background: ${item.avatarBg}">
                                <span>${item.initials}</span>
                                <div class="rid-t-avatar-badge" title="Verified Client">
                                    <svg width="9" height="9" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
                                </div>
                            </div>
                            <div class="rid-t-author-info">
                                <h4 class="rid-t-name">${item.author}</h4>
                                <p class="rid-t-role">${item.role}</p>
                                <p class="rid-t-scope">
                                    <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
                                    <span>${item.project}</span>
                                </p>
                            </div>
                        </div>
                    </div>
`).join('');

const staticSection = `<!-- ==========================================================================
     SECTION: REVIEWS & CLIENT TESTIMONIALS (RID Tech)
     Compact Horizontal Scrollable Slider | Unclickable Cards | Fully Responsive
     ========================================================================== -->
<section class="rid-testimonials-section" id="client_reviews">
    <div class="rid-t-container">
        
        <!-- Header Row: Title & Subtitle on Left, Controls on Right -->
        <div class="rid-t-header-row">
            <div class="rid-t-header-left">
                <div class="rid-t-pill">
                    <span class="rid-t-pill-dot"></span>
                    <span>CLIENT REVIEWS</span>
                </div>
                <h2 class="rid-t-title">
                    Trusted by Founders & <span class="rid-t-title-gradient">Enterprise Leaders</span>
                </h2>
                <p class="rid-t-subtitle">
                    Real feedback from visionary CTOs and product teams engineered by RID Tech.
                </p>
            </div>

            <div class="rid-t-header-right">
                <div class="rid-t-rating-chip" title="5.0 Rating based on enterprise deliveries">
                    <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <span><strong>5.0 / 5.0</strong> (100+ Projects)</span>
                </div>
                <div class="rid-t-nav-btns">
                    <button type="button" class="rid-t-nav-btn" id="ridTPrev" aria-label="Previous Testimonial">
                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"></path></svg>
                    </button>
                    <button type="button" class="rid-t-nav-btn" id="ridTNext" aria-label="Next Testimonial">
                        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"></path></svg>
                    </button>
                </div>
            </div>
        </div>

        <!-- Horizontal Scrollable Slider Track -->
        <div class="rid-t-slider-wrap">
            <div class="rid-t-track" id="ridTestimonialsTrack">
                ${staticCards}
            </div>
        </div>

    </div>
</section>

<script>
(function() {
    function initTestimonialsSlider() {
        var track = document.getElementById('ridTestimonialsTrack');
        var prev = document.getElementById('ridTPrev');
        var next = document.getElementById('ridTNext');
        if (!track || !prev || !next) return;

        var scrollStep = 380;
        prev.addEventListener('click', function(e) {
            e.preventDefault();
            track.scrollBy({ left: -scrollStep, behavior: 'smooth' });
        });
        next.addEventListener('click', function(e) {
            e.preventDefault();
            track.scrollBy({ left: scrollStep, behavior: 'smooth' });
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTestimonialsSlider);
    } else {
        initTestimonialsSlider();
    }
})();
</script>
`;

function replaceSection(content, newBlock) {
    const startStr = '<section class="rid-testimonials-section" id="client_reviews">';
    const endStr = '<section class="rid-query-section" id="contact_us">';
    
    const startIndex = content.indexOf(startStr);
    if (startIndex === -1) throw new Error('Start string not found');
    const endIndex = content.indexOf(endStr, startIndex);
    if (endIndex === -1) throw new Error('End string not found');

    return content.slice(0, startIndex) + newBlock + '\n\n' + content.slice(endIndex);
}

ejsContent = replaceSection(ejsContent, ejsSection);
htmlContent = replaceSection(htmlContent, staticSection);

fs.writeFileSync(ejsPath, ejsContent, 'utf8');
console.log('Successfully updated views/home.ejs with compact slider');

fs.writeFileSync(htmlPath, htmlContent, 'utf8');
console.log('Successfully updated index.html with compact slider');
