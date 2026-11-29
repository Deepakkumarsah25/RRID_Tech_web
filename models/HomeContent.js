const mongoose = require('mongoose');

const homeContentSchema = new mongoose.Schema({
    hero: mongoose.Schema.Types.Mixed,
    tickerItems: [String],
    goalCards: [mongoose.Schema.Types.Mixed],
    platformSection: mongoose.Schema.Types.Mixed,
    stats: mongoose.Schema.Types.Mixed,
    testimonials: mongoose.Schema.Types.Mixed,
    faqs: mongoose.Schema.Types.Mixed
}, {
    strict: false,
    timestamps: true
});

module.exports = mongoose.models.HomeContent || mongoose.model('HomeContent', homeContentSchema);
