const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
    skills: { type: String, default: '', trim: true, maxlength: 120 }
}, { _id: false });

const hackathonRegistrationSchema = new mongoose.Schema({
    teamId: {
        type: String,
        required: true,
        unique: true,
        index: true,
        trim: true
    },
    teamName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },
    leaderName: {
        type: String,
        required: true,
        trim: true,
        maxlength: 80
    },
    leaderEmail: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        index: true,
        maxlength: 120
    },
    leaderMobile: {
        type: String,
        required: true,
        trim: true,
        maxlength: 15
    },
    institute: {
        type: String,
        required: true,
        trim: true,
        index: true,
        maxlength: 140
    },
    department: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100
    },
    teamSize: {
        type: Number,
        required: true,
        min: 1,
        max: 3
    },
    members: [memberSchema],
    registrationStatus: {
        type: String,
        enum: ['registered', 'confirmed', 'cancelled'],
        default: 'registered'
    },
    agreedToRules: {
        type: Boolean,
        required: true,
        default: true
    }
}, {
    timestamps: true
});

hackathonRegistrationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('HackathonRegistration', hackathonRegistrationSchema);
