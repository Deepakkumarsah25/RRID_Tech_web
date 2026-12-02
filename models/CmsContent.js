const mongoose = require('mongoose');

const cmsContentSchema = new mongoose.Schema({
    key: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    data: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    }
}, {
    timestamps: true
});

module.exports = mongoose.models.CmsContent || mongoose.model('CmsContent', cmsContentSchema);
