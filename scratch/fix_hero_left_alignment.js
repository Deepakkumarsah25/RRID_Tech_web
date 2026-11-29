const fs = require('fs');

// 1. Update public/css/hero-video.css
const heroVideoCss = `/* ==========================================================================
   RID TECH PVT LTD - HOME HERO BACKGROUND VIDEO & ROCK-SOLID LEFT ALIGNMENT
   Strictly Contained Inside Hero Banner Above Horizontal Divider & 3 Cards
   Zero FOUC / Zero Layout Shift / 100% Left Aligned On All Screens
   ========================================================================== */

/* Hero Banner Container Constraints */
.elementor-876 .elementor-element.elementor-element-b1f2161,
.elementor-element.elementor-element-b1f2161 {
    position: relative !important;
    overflow: hidden !important;
    isolation: isolate !important;
    display: flex !important;
    flex-direction: row !important;
    justify-content: flex-start !important;
    align-items: center !important;
    text-align: left !important;
    padding-left: clamp(24px, 5.5vw, 85px) !important;
    padding-right: clamp(20px, 4vw, 40px) !important;
    min-height: 660px !important;
    box-sizing: border-box !important;
}

/* Video Wrapper strictly filling the hero banner only */
.rid-hero-video-wrap {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    overflow: hidden !important;
    z-index: 0 !important;
    pointer-events: none !important;
    flex: 0 0 0px !important;
    order: -9999 !important;
    margin: 0 !important;
    padding: 0 !important;
}

/* Background Video Object-Fit Cover */
.rid-hero-bg-video {
    position: absolute !important;
    top: 50% !important;
    left: 50% !important;
    min-width: 100% !important;
    min-height: 100% !important;
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    transform: translate(-50%, -50%) !important;
    z-index: 0 !important;
}

/* Translucent Gradient Overlay for Maximum Text Contrast & Brand Aesthetics */
.rid-hero-video-overlay {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    background: linear-gradient(135deg, rgba(6, 18, 51, 0.72) 0%, rgba(13, 38, 92, 0.58) 50%, rgba(26, 60, 160, 0.45) 100%) !important;
    z-index: 1 !important;
    pointer-events: none !important;
}

/* Hide the right illustration completely as requested */
.elementor-element-08eead6,
.elementor-element-3d3c04d,
.elementor-element-d05bd5d {
    display: none !important;
    visibility: hidden !important;
    width: 0 !important;
    height: 0 !important;
    overflow: hidden !important;
}

/* Hero Content Column: Permanently Locked to the Left */
.elementor-876 .elementor-element.elementor-element-3c10e02,
.elementor-element.elementor-element-3c10e02 {
    flex: 0 1 100% !important;
    width: 100% !important;
    max-width: 860px !important;
    margin-left: 0 !important;
    margin-right: auto !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    justify-content: center !important;
    text-align: left !important;
    position: relative !important;
    z-index: 3 !important;
    padding: 0 !important;
}

/* Main Heading: No rollIn animation, No centering, Rock-solid Left */
.elementor-876 .elementor-element.elementor-element-cda2bed,
.elementor-element.elementor-element-cda2bed,
.elementor-element.elementor-element-cda2bed h1,
.elementor-element.elementor-element-cda2bed .elementor-heading-title {
    text-align: left !important;
    align-items: flex-start !important;
    justify-content: flex-start !important;
    margin-left: 0 !important;
    margin-right: auto !important;
    transform: none !important;
    -webkit-transform: none !important;
    animation: none !important;
    -webkit-animation: none !important;
    opacity: 1 !important;
    visibility: visible !important;
    width: 100% !important;
    max-width: 820px !important;
}

/* Animated Subheading: No fadeInDown jump, Perfectly Left Aligned */
.elementor-876 .elementor-element.elementor-element-bd11d13,
.elementor-element.elementor-element-bd11d13,
.elementor-element.elementor-element-bd11d13 .pt-plus-heading-animation,
.elementor-element.elementor-element-bd11d13 .pt-plus-cd-headline,
.elementor-element.elementor-element-bd11d13 p {
    text-align: left !important;
    display: flex !important;
    flex-wrap: wrap !important;
    align-items: center !important;
    justify-content: flex-start !important;
    margin-left: 0 !important;
    margin-right: auto !important;
    transform: none !important;
    -webkit-transform: none !important;
    animation: none !important;
    -webkit-animation: none !important;
    opacity: 1 !important;
    visibility: visible !important;
}

/* Responsive Overrides (Keep strictly Left Aligned even on mobile/tablets) */
@media (max-width: 991px) {
    .elementor-876 .elementor-element.elementor-element-b1f2161,
    .elementor-element.elementor-element-b1f2161 {
        flex-direction: column !important;
        align-items: flex-start !important;
        justify-content: center !important;
        text-align: left !important;
        padding-top: 130px !important;
        padding-bottom: 60px !important;
        padding-left: 24px !important;
        padding-right: 20px !important;
        min-height: auto !important;
    }

    .elementor-876 .elementor-element.elementor-element-3c10e02,
    .elementor-element.elementor-element-3c10e02 {
        align-items: flex-start !important;
        text-align: left !important;
        padding: 0 !important;
        max-width: 100% !important;
        margin-left: 0 !important;
    }

    .elementor-876 .elementor-element.elementor-element-cda2bed,
    .elementor-element.elementor-element-cda2bed h1,
    .elementor-element.elementor-element-bd11d13 p {
        text-align: left !important;
    }
}

/* Guarantee that subsequent divider and 3 cards section stay 100% independent */
.elementor-element-840e10f,
.elementor-element-39426fb {
    position: relative !important;
    z-index: 5 !important;
    background: transparent;
}
`;

fs.writeFileSync('public/css/hero-video.css', heroVideoCss, 'utf8');
console.log('Updated public/css/hero-video.css');

// 2. Process views/home.ejs and index.html
['views/home.ejs', 'index.html'].forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove rollIn and fadeInDown animations from attributes
  content = content.replace(/data-lzl-an="rollIn" data-settings='\{"_animation":"rollIn"\}'/g, '');
  content = content.replace(/data-lzl-an="fadeInDown" data-settings='\{"_animation":"fadeInDown"\}'/g, '');

  // Remove the .elementor-element-08eead6 container block
  // Pattern from <div class="has_eae_slider elementor-element elementor-element-08eead6 ... up to closing </div> before elementor-element-840e10f
  const reg08 = /<div class="has_eae_slider elementor-element elementor-element-08eead6[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*(?=<div class="has_eae_slider elementor-element elementor-element-840e10f)/;
  if (reg08.test(content)) {
    content = content.replace(reg08, '');
    console.log(`Removed elementor-element-08eead6 from ${filePath}`);
  } else {
    console.log(`elementor-element-08eead6 pattern not matched in ${filePath}`);
  }

  // Update existing media query in internal styles that set text-align: center
  content = content.replace(
    /\.elementor-element-b1f2161\s*\{\s*flex-direction:\s*column\s*!important;\s*padding-top:\s*140px\s*!important;\s*min-height:\s*auto\s*!important;\s*text-align:\s*center\s*!important;/g,
    '.elementor-element-b1f2161 { flex-direction: column !important; padding-top: 140px !important; min-height: auto !important; text-align: left !important;'
  );
  content = content.replace(
    /\.elementor-element-3c10e02\s*\{\s*align-items:\s*center\s*!important;\s*text-align:\s*center\s*!important;/g,
    '.elementor-element-3c10e02 { align-items: flex-start !important; text-align: left !important;'
  );
  content = content.replace(
    /\.elementor-element-cda2bed,\s*\.elementor-element-cda2bed\s*h1,\s*\.elementor-element-bd11d13\s*p\s*\{\s*text-align:\s*center\s*!important;/g,
    '.elementor-element-cda2bed, .elementor-element-cda2bed h1, .elementor-element-bd11d13 p { text-align: left !important;'
  );

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Processed ${filePath}`);
});
