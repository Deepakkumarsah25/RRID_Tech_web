const mongoose = require('mongoose');

const aboutContentSchema = new mongoose.Schema({
    hero: mongoose.Schema.Types.Mixed,
    story: mongoose.Schema.Types.Mixed,
    videoShowcase: mongoose.Schema.Types.Mixed,
    missionVision: mongoose.Schema.Types.Mixed,
    capabilities: mongoose.Schema.Types.Mixed,
    process: mongoose.Schema.Types.Mixed,
    team: mongoose.Schema.Types.Mixed,
    techStack: mongoose.Schema.Types.Mixed,
    whyChooseUs: mongoose.Schema.Types.Mixed,
    cta: mongoose.Schema.Types.Mixed
}, {
    strict: false,
    timestamps: true
});

module.exports = mongoose.models.AboutContent || mongoose.model('AboutContent', aboutContentSchema);
