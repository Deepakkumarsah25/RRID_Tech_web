const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    categoryLabel: {
        type: String,
        default: ''
    },
    index: {
        type: String,
        default: '01'
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    subtitle: {
        type: String,
        default: ''
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: ''
    },
    liveUrl: {
        type: String,
        default: ''
    },
    isLive: {
        type: Boolean,
        default: true
    },
    displayUrl: {
        type: String,
        default: ''
    },
    deviceType: {
        type: String,
        default: 'browser'
    },
    tags: [{
        type: String,
        trim: true
    }],
    highlights: [{
        type: String,
        trim: true
    }],
    metrics: [{
        label: String,
        value: String
    }],
    order: {
        type: Number,
        default: 0
    },
    featured: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.models.Project || mongoose.model('Project', projectSchema);
