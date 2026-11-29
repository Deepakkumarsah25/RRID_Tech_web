const fs = require('fs');
const path = require('path');

// Testimonials data
const homeModel = require('../models/homeModel');
const testimonials = homeModel.testimonials;

// 1. Read files
const ejsPath = path.join(__dirname, '..', 'views', 'home.ejs');
const htmlPath = path.join(__dirname, '..', 'index.html');

let ejsContent = fs.readFileSync(ejsPath, 'utf8');
let htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Ensure stylesheet link is in head
const linkTag = '    <link rel="stylesheet" href="/css/testimonials.css">\n';
if (!ejsContent.includes('/css/testimonials.css')) {
    ejsContent = ejsContent.replace('<link rel="stylesheet" href="/css/contact-query.css"', linkTag + '    <link rel="stylesheet" href="/css/contact-query.css"');
    console.log('Added testimonials.css to views/home.ejs head');
}
if (!htmlContent.includes('/css/testimonials.css')) {
    htmlContent = htmlContent.replace('<link rel="stylesheet" href="/css/contact-query.css"', linkTag + '    <link rel="stylesheet" href="/css/contact-query.css"');
    console.log('Added testimonials.css to index.html head');
}

// 2. Generate EJS Section Markup
const ejsSection = `<!-- ==========================================================================
     SECTION: REVIEWS & CLIENT TESTIMONIALS (RID Tech)
     Modern Enterprise Cards | Unclickable & Informative | Fully Responsive
     ========================================================================== -->
<section class="rid-testimonials-section" id="client_reviews">
    <div class="rid-t-container">
        
        <!-- Header -->
        <div class="rid-t-header">
            <div class="rid-t-pill">
                <span class="rid-t-pill-dot"></span>
                <span>CLIENT EXPERIENCES & REVIEWS</span>
            </div>
            <h2 class="rid-t-title">
                Trusted by Founders, CTOs & <span class="rid-t-title-gradient">Enterprise Leaders</span>
            </h2>
            <p class="rid-t-subtitle">
                Discover how RID Tech engineers high-performance web platforms, scalable cloud architectures, and digital systems that drive measurable business outcomes.
            </p>
        </div>

        <!-- Metric Summary Bar -->
        <div class="rid-t-metric-bar">
            <div class="rid-t-metric-item">
                <span class="rid-t-metric-stars" aria-label="5 stars rating">
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                </span>
                <span><strong>5.0 / 5.0</strong> Enterprise Rating</span>
            </div>
            <div class="rid-t-metric-divider"></div>
            <div class="rid-t-metric-item">
                <svg width="16" height="16" fill="none" stroke="#60a5fa" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span><strong>100+</strong> Production Systems</span>
            </div>
            <div class="rid-t-metric-divider"></div>
            <div class="rid-t-metric-item">
                <svg width="16" height="16" fill="none" stroke="#10b981" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <span><strong>99.4%</strong> SLA & Retention</span>
            </div>
        </div>

        <!-- 3-Column Testimonial Cards Grid -->
        <div class="rid-t-grid">
            <% (home.testimonials || []).forEach(function(item) { %>
                <div class="rid-t-card">
                    <!-- Top Star Rating + Scope Tag -->
                    <div class="rid-t-card-top">
                        <div class="rid-t-card-stars" aria-label="<%= item.rating %> out of 5 stars">
                            <% for(let i=0; i < (item.rating || 5); i++) { %>
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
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
                                <svg width="10" height="10" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
                            </div>
                        </div>
                        <div class="rid-t-author-info">
                            <h4 class="rid-t-name"><%= item.author %></h4>
                            <p class="rid-t-role"><%= item.role %></p>
                            <p class="rid-t-scope">
                                <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
                                <span><%= item.project %></span>
                            </p>
                        </div>
                    </div>
                </div>
            <% }); %>
        </div>

    </div>
</section>
`;

// 3. Generate Static HTML Section Markup for index.html
const staticCards = testimonials.map(item => `
                <div class="rid-t-card">
                    <!-- Top Star Rating + Scope Tag -->
                    <div class="rid-t-card-top">
                        <div class="rid-t-card-stars" aria-label="${item.rating} out of 5 stars">
                            ${Array.from({length: item.rating || 5}).map(() => `
                                <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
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
                                <svg width="10" height="10" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path></svg>
                            </div>
                        </div>
                        <div class="rid-t-author-info">
                            <h4 class="rid-t-name">${item.author}</h4>
                            <p class="rid-t-role">${item.role}</p>
                            <p class="rid-t-scope">
                                <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path></svg>
                                <span>${item.project}</span>
                            </p>
                        </div>
                    </div>
                </div>
`).join('');

const staticSection = `<!-- ==========================================================================
     SECTION: REVIEWS & CLIENT TESTIMONIALS (RID Tech)
     Modern Enterprise Cards | Unclickable & Informative | Fully Responsive
     ========================================================================== -->
<section class="rid-testimonials-section" id="client_reviews">
    <div class="rid-t-container">
        
        <!-- Header -->
        <div class="rid-t-header">
            <div class="rid-t-pill">
                <span class="rid-t-pill-dot"></span>
                <span>CLIENT EXPERIENCES & REVIEWS</span>
            </div>
            <h2 class="rid-t-title">
                Trusted by Founders, CTOs & <span class="rid-t-title-gradient">Enterprise Leaders</span>
            </h2>
            <p class="rid-t-subtitle">
                Discover how RID Tech engineers high-performance web platforms, scalable cloud architectures, and digital systems that drive measurable business outcomes.
            </p>
        </div>

        <!-- Metric Summary Bar -->
        <div class="rid-t-metric-bar">
            <div class="rid-t-metric-item">
                <span class="rid-t-metric-stars" aria-label="5 stars rating">
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                </span>
                <span><strong>5.0 / 5.0</strong> Enterprise Rating</span>
            </div>
            <div class="rid-t-metric-divider"></div>
            <div class="rid-t-metric-item">
                <svg width="16" height="16" fill="none" stroke="#60a5fa" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span><strong>100+</strong> Production Systems</span>
            </div>
            <div class="rid-t-metric-divider"></div>
            <div class="rid-t-metric-item">
                <svg width="16" height="16" fill="none" stroke="#10b981" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                <span><strong>99.4%</strong> SLA & Retention</span>
            </div>
        </div>

        <!-- 3-Column Testimonial Cards Grid -->
        <div class="rid-t-grid">
            ${staticCards}
        </div>

    </div>
</section>
`;

// Helper to replace legacy review block
function replaceOldReviews(fileContent, newSectionMarkup) {
    const startStr = '<div class="has_eae_slider elementor-element elementor-element-bd53c0a';
    const endStr = '<section class="rid-query-section" id="contact_us">';
    
    const startIndex = fileContent.indexOf(startStr);
    if (startIndex === -1) {
        throw new Error('Start marker not found');
    }
    const endIndex = fileContent.indexOf(endStr, startIndex);
    if (endIndex === -1) {
        throw new Error('End marker not found');
    }

    return fileContent.slice(0, startIndex) + newSectionMarkup + '\n' + fileContent.slice(endIndex);
}

ejsContent = replaceOldReviews(ejsContent, ejsSection);
htmlContent = replaceOldReviews(htmlContent, staticSection);

fs.writeFileSync(ejsPath, ejsContent, 'utf8');
console.log('Successfully updated views/home.ejs');

fs.writeFileSync(htmlPath, htmlContent, 'utf8');
console.log('Successfully updated index.html');
