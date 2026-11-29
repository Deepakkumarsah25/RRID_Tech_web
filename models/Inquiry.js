const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
    id: {
        type: String,
        default: () => 'INQ-' + Date.now()
    },
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        trim: true,
        default: ''
    },
    service: {
        type: String,
        default: 'General Inquiry',
        trim: true
    },
    message: {
        type: String,
        required: [true, 'Message is required'],
        trim: true
    },
    source: {
        type: String,
        default: 'contact_page'
    },
    status: {
        type: String,
        enum: ['new', 'contacted', 'in_progress', 'resolved', 'archived'],
        default: 'new'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);
