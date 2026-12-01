/**
 * contactModel.js
 * Dynamic data model for the Contact Us Page and Inquiries handler with MongoDB integration.
 */

const fs = require('fs');
const path = require('path');
const Inquiry = require('./Inquiry');

const inquiriesFilePath = path.join(__dirname, '..', 'inquiries.json');

// Initialize inquiries array from local file cache
let inquiries = [];

try {
    if (fs.existsSync(inquiriesFilePath)) {
        const fileData = fs.readFileSync(inquiriesFilePath, 'utf8');
        inquiries = JSON.parse(fileData);
    }
} catch (err) {
    console.error('Error loading inquiries file:', err);
    inquiries = [];
}

const contactModel = {
    hero: {
        badge: '',
        title: 'Let’s Build Your Next Big Software Product',
        subtitle: ''
    },

    channels: [
        {
            icon: 'phone',
            title: 'Phone Consultation',
            value: '+91- 9202707903',
            sub: 'Mon - Sat: 9:00 AM - 7:00 PM IST',
            actionText: 'Call Now',
            actionUrl: 'tel:+919202707903'
        },
        {
            icon: 'message',
            title: 'WhatsApp Chat',
            value: '+91- 9202707903',
            sub: 'Instant reply for quick inquiries',
            actionText: 'Chat on WhatsApp',
            actionUrl: 'https://wa.me/919202707903?text=Hello%20RID%20Tech%20team%2C%20I%20have%20a%20project%20inquiry.'
        },
        {
            icon: 'mail',
            title: 'Email Us',
            value: 'ridorg.in@gmail.com',
            sub: 'Detailed scope & RFP submissions',
            actionText: 'Send Email',
            actionUrl: 'mailto:ridorg.in@gmail.com'
        },
        {
            icon: 'map-pin',
            title: 'Headquarters',
            value: '51 Indrapuri, Sector C. Jubali Gate, Near Croma, Bhel, Bhopal, Huzur, Madhya Pradesh, India, (402022)',
            sub: 'Global remote & on-premise solutions',
            actionText: 'Get Directions',
            actionUrl: 'https://maps.google.com/?q=51+Indrapuri,+Sector+C,+Jubali+Gate,+Near+Croma,+Bhel,+Bhopal,+Madhya+Pradesh+402022'
        }
    ],

    servicesList: [
        'Enterprise Web Application Development',
        'Mobile Application Development (iOS & Android)',
        'Cloud SaaS Platform Engineering',
        'AI & Workflow Automation Systems',
        'Custom API & Microservices Integration',
        'UI/UX Design & Frontend Engineering',
        'Technical Audit & DevOps Consulting'
    ],

    /**
     * Validate and save an inquiry into MongoDB Atlas (with local JSON backup)
     * @param {Object} data { name, email, phone, service, message }
     * @returns {Promise<Object>} { success: boolean, message: string, inquiry?: Object }
     */
    saveInquiry: async function(data) {
        const { name, email, phone, service, message } = data;

        if (!name || !email || !message) {
            return {
                success: false,
                message: 'Please fill in all required fields (Name, Email, Message).'
            };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return {
                success: false,
                message: 'Please provide a valid email address.'
            };
        }

        const newInquiry = {
            id: 'INQ-' + Date.now(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            phone: (phone || '').trim(),
            service: service || 'General Inquiry',
            message: message.trim(),
            source: 'contact_page',
            createdAt: new Date()
        };

        // 1. Save to MongoDB Atlas
        let dbSaved = false;
        try {
            const doc = await Inquiry.create(newInquiry);
            if (doc) dbSaved = true;
            console.log(`🍃 Inquiry saved to MongoDB Atlas [ID: ${newInquiry.id}, Client: ${newInquiry.name}]`);
        } catch (dbErr) {
            console.warn('⚠️ MongoDB save failed, relying on local backup:', dbErr.message);
        }

        // 2. Save to local inquiries.json backup
        try {
            inquiries.unshift({
                ...newInquiry,
                createdAt: newInquiry.createdAt.toISOString()
            });
            fs.writeFileSync(inquiriesFilePath, JSON.stringify(inquiries, null, 2), 'utf8');
        } catch (fileErr) {
            console.error('Failed to update local inquiries.json file:', fileErr.message);
        }

        return {
            success: true,
            message: 'Thank you! Your project inquiry has been received. Our solutions team will contact you within 24 hours.',
            inquiry: newInquiry,
            storage: dbSaved ? 'mongodb_atlas' : 'local_backup'
        };
    },

    /**
     * Get inquiries from MongoDB (or fallback to local file)
     */
    getInquiries: async function() {
        try {
            const dbList = await Inquiry.find({}).sort({ createdAt: -1 }).lean();
            if (dbList && dbList.length > 0) return dbList;
        } catch (e) {
            console.warn('Could not read inquiries from MongoDB:', e.message);
        }
        return inquiries;
    }
};

module.exports = contactModel;
