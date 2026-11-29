const fs = require('fs');

const oldLeftBlock = `<div class="rid-query-left">
                <div class="rid-q-badge">
                    <span class="rid-q-pulse-dot"></span>
                    <span>WE ARE AVAILABLE 24X7 FOR YOU!</span>
                </div>
                
                <h2 class="rid-q-title">
                    Ready to build your next big software project? <span class="rid-q-highlight">Let's talk.</span>
                </h2>
                
                <p class="rid-q-desc">
                    Whether you need a high-performance web platform, mobile application, scalable enterprise system, or technical consulting — our engineering team is ready to turn your concept into reality.
                </p>

                <!-- Direct Contact Channels -->
                <div class="rid-q-channels">
                    <a href="tel:+918240740018" class="rid-q-card">
                        <div class="rid-q-card-icon">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                        </div>
                        <div class="rid-q-card-info">
                            <span class="rid-q-card-label">Direct Phone Line</span>
                            <strong class="rid-q-card-val">+91 8240740018</strong>
                        </div>
                    </a>

                    <a href="mailto:contact@ridtech.in" class="rid-q-card">
                        <div class="rid-q-card-icon">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                        </div>
                        <div class="rid-q-card-info">
                            <span class="rid-q-card-label">Official Email</span>
                            <strong class="rid-q-card-val">contact@ridtech.in</strong>
                        </div>
                    </a>

                    <div class="rid-q-card">
                        <div class="rid-q-card-icon">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                        </div>
                        <div class="rid-q-card-info">
                            <span class="rid-q-card-label">Development Studio</span>
                            <strong class="rid-q-card-val">Bhubaneswar, Odisha, India</strong>
                        </div>
                    </div>
                </div>

                <!-- Trust Guarantees -->
                <div class="rid-q-trust-row">
                    <span class="rid-q-trust-item">⚡ <strong>&lt; 2hr</strong> Response Time</span>
                    <span class="rid-q-trust-item">🔒 <strong>100%</strong> NDA Protected</span>
                    <span class="rid-q-trust-item">🤝 <strong>Free</strong> Technical Audit</span>
                </div>

                <!-- Vector Tech Illustration -->
                <div class="rid-q-illustration-wrap">
                    <img src="/assets/images/12982910_5124558.svg" alt="Contact RID Tech Pvt Ltd" class="rid-q-illustration" onerror="this.style.display='none'" />
                </div>
            </div>`;

const newLeftBlock = `<div class="rid-query-left">
                <div class="rid-q-badge">
                    <span class="rid-q-pulse-dot"></span>
                    <span>WE ARE AVAILABLE 24X7 FOR YOU!</span>
                </div>
                
                <h2 class="rid-q-title">
                    Ready to build your next big software project? <span class="rid-q-highlight">Let's talk.</span>
                </h2>
                
                <p class="rid-q-desc">
                    Whether you need a high-performance web platform, mobile application, scalable enterprise system, or technical consulting — our engineering team is ready to turn your concept into reality.
                </p>

                <!-- Interactive Details & Illustration Integrated Side-by-Side -->
                <div class="rid-q-details-row">
                    <!-- Contact Channels & SLA Badges -->
                    <div class="rid-q-details-col">
                        <div class="rid-q-channels">
                            <a href="tel:+918240740018" class="rid-q-card">
                                <div class="rid-q-card-icon">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                </div>
                                <div class="rid-q-card-info">
                                    <span class="rid-q-card-label">Direct Phone Line</span>
                                    <strong class="rid-q-card-val">+91 8240740018</strong>
                                </div>
                            </a>

                            <a href="mailto:contact@ridtech.in" class="rid-q-card">
                                <div class="rid-q-card-icon">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                </div>
                                <div class="rid-q-card-info">
                                    <span class="rid-q-card-label">Official Email</span>
                                    <strong class="rid-q-card-val">contact@ridtech.in</strong>
                                </div>
                            </a>

                            <div class="rid-q-card">
                                <div class="rid-q-card-icon">
                                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </div>
                                <div class="rid-q-card-info">
                                    <span class="rid-q-card-label">Development Studio</span>
                                    <strong class="rid-q-card-val">Bhubaneswar, Odisha</strong>
                                </div>
                            </div>
                        </div>

                        <!-- Trust Guarantees -->
                        <div class="rid-q-trust-row">
                            <span class="rid-q-trust-item">⚡ <strong>&lt; 2hr</strong> Response</span>
                            <span class="rid-q-trust-item">🔒 <strong>100%</strong> NDA</span>
                            <span class="rid-q-trust-item">🤝 <strong>Free</strong> Audit</span>
                        </div>
                    </div>

                    <!-- Illustration Card alongside Details -->
                    <div class="rid-q-illustration-col">
                        <div class="rid-q-illustration-card">
                            <img src="/assets/images/12982910_5124558.svg" alt="Contact RID Tech Pvt Ltd" class="rid-q-illustration" onerror="this.style.display='none'" />
                            <div class="rid-q-avail-pill">
                                <span class="rid-q-avail-dot"></span>
                                <span>Consultant Ready</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;

function updateFile(file) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.includes(oldLeftBlock)) {
        content = content.replace(oldLeftBlock, newLeftBlock);
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Successfully updated ${file}`);
    } else {
        console.log(`Pattern not found in ${file}`);
    }
}

updateFile('views/home.ejs');
updateFile('index.html');
