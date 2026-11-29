const fs = require('fs');

['views/home.ejs', 'index.html'].forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  const targetStr = '<div class="has_eae_slider elementor-element elementor-element-840e10f';
  const beforeTarget = '</div>\r\n</div>\r\n</div>\r\n' + targetStr;
  const fixedTarget = '</div>\r\n</div>\r\n</div>\r\n</div>\r\n' + targetStr;

  if (content.includes(beforeTarget)) {
    content = content.replace(beforeTarget, fixedTarget);
    fs.writeFileSync(f, content, 'utf8');
    console.log(`Successfully fixed closing </div> in ${f}`);
  } else {
    // Check with LF
    const beforeTargetLF = '</div>\n</div>\n</div>\n' + targetStr;
    const fixedTargetLF = '</div>\n</div>\n</div>\n</div>\n' + targetStr;
    if (content.includes(beforeTargetLF)) {
      content = content.replace(beforeTargetLF, fixedTargetLF);
      fs.writeFileSync(f, content, 'utf8');
      console.log(`Successfully fixed closing </div> (LF) in ${f}`);
    } else {
      console.warn(`Pattern not found in ${f}`);
    }
  }
});
