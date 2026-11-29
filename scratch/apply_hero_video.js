const fs = require('fs');

const videoSnippet = `
<div class="rid-hero-video-wrap" aria-hidden="true">
    <video class="rid-hero-bg-video" autoplay loop muted playsinline preload="auto">
        <source src="https://res.cloudinary.com/pfaousij/video/upload/v1784703429/banners/plijjvsg4ylfkiz9acsb.mp4" type="video/mp4">
    </video>
    <div class="rid-hero-video-overlay"></div>
</div>
`;

['views/home.ejs', 'index.html'].forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Add CSS link if not present
  if (!content.includes('/css/hero-video.css')) {
    content = content.replace('</head>', '    <link rel="stylesheet" href="/css/hero-video.css">\n</head>');
    console.log(`Added /css/hero-video.css to ${filePath}`);
  }

  // 2. Add video snippet after data-id="b1f2161" container open tag
  if (!content.includes('rid-hero-video-wrap')) {
    const target = 'data-id="b1f2161" data-lzl-bg="" data-settings=\'{"background_background":"classic","_ha_eqh_enable":false}\'>';
    if (content.includes(target)) {
      content = content.replace(target, target + videoSnippet);
      console.log(`Successfully inserted video markup into ${filePath}`);
    } else {
      console.warn(`Target not found in ${filePath}`);
    }
  } else {
    console.log(`Video markup already present in ${filePath}`);
  }

  fs.writeFileSync(filePath, content, 'utf8');
});
