const fs = require('fs');

const extracted = fs.readFileSync('scratch/extracted_from_scratch_matched_transcript_line_8_json.txt', 'utf8');
console.log('Extracted length:', extracted.length);
console.log('Starts with:\n', extracted.substring(0, 300));
console.log('Ends with:\n', extracted.substring(extracted.length - 300));

const endMarker = '<div class="has_eae_slider elementor-element elementor-element-7b47743 e-flex e-con-boxed e-con e-parent" data-e-type="container" data-eae-slider="82928" data-element_type="container" data-id="7b47743" data-settings=\'{"_ha_eqh_enable":false}\' id="our_projects">';
const endIdx = extracted.indexOf(endMarker);
console.log('End marker index in extracted:', endIdx);

if (endIdx !== -1) {
    const originalSection = extracted.substring(0, endIdx);
    fs.writeFileSync('scratch/original_why_choose_section.html', originalSection, 'utf8');
    console.log('Successfully saved scratch/original_why_choose_section.html! Length:', originalSection.length);
} else {
    // Check if </section> is near the end
    const lastSectionClose = extracted.lastIndexOf('</section>');
    console.log('Last </section> index:', lastSectionClose);
    if (lastSectionClose !== -1) {
        const originalSection = extracted.substring(0, lastSectionClose + '</section>'.length);
        fs.writeFileSync('scratch/original_why_choose_section.html', originalSection, 'utf8');
        console.log('Saved until last </section>! Length:', originalSection.length);
    }
}
