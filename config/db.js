/**
 * config/db.js
 * Production-ready MongoDB connection manager using Mongoose with auto-reconnect retries.
 */

const dns = require('dns');
// Use Google & Cloudflare DNS to reliably resolve MongoDB Atlas SRV records on Windows
try {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
    // DNS override fallback
}

const mongoose = require('mongoose');

// Disable query buffering so requests fall back instantly without waiting when DB is connecting
mongoose.set('bufferCommands', false);

let isConnected = false;
let retryInterval = null;
let retryAttempts = 0;

async function connectDB() {
    if (isConnected || mongoose.connection.readyState === 1) {
        return;
    }

    const uri = (process.env.MONGO_URI || '').trim();
    if (!uri) {
        console.warn('⚠️ MONGO_URI not found in environment variables. Running in offline/static mode.');
        return;
    }

    try {
        const conn = await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });

        isConnected = true;
        if (retryInterval) {
            clearInterval(retryInterval);
            retryInterval = null;
        }

        console.log(`===============================================`);
        console.log(`🍃 MongoDB Connected: ${conn.connection.host}`);
        console.log(`📦 Database Name: ${conn.connection.name}`);
        console.log(`===============================================`);
    } catch (error) {
        const isIpWhitelistError = error.message.includes('whitelist') || 
                                   error.message.includes('Could not connect to any servers') ||
                                   (error.cause && JSON.stringify(error.cause).includes('SSL alert number 80'));

        if (isIpWhitelistError) {
            console.log(`-----------------------------------------------`);
            console.log(`⚠️  MongoDB Atlas IP Whitelist Notice:`);
            console.log(`👉 Aapka current IP MongoDB Atlas me whitelisted nahi hai.`);
            console.log(`👉 MongoDB Atlas -> Network Access me jaakar "+ Add IP Address" karein`);
            console.log(`👉 "Allow Access from Anywhere (0.0.0.0/0)" select karein.`);
            console.log(`🔄 System background me auto-reconnect karega (Jaise hi IP add hogi, connect ho jayega).`);
            console.log(`-----------------------------------------------`);
        } else {
            console.error('❌ MongoDB Connection Error:', error.message);
        }

        // Start background retry loop quietly without spamming the console
        if (!retryInterval) {
            retryInterval = setInterval(async () => {
                if (mongoose.connection.readyState !== 1) {
                    retryAttempts++;
                    try {
                        const conn = await mongoose.connect(uri, {
                            serverSelectionTimeoutMS: 4000,
                            socketTimeoutMS: 45000,
                        });
                        isConnected = true;
                        clearInterval(retryInterval);
                        retryInterval = null;
                        console.log(`\n===============================================`);
                        console.log(`🍃 MongoDB Connected Successfully! (${conn.connection.host})`);
                        console.log(`===============================================\n`);
                    } catch (e) {
                        // Silent retry - prevents repetitive OpenSSL stack trace spam
                    }
                } else {
                    isConnected = true;
                    clearInterval(retryInterval);
                    retryInterval = null;
                }
            }, 15000);
        }
    }

    // Suppress repetitive OpenSSL / SSL alert noise during background retries
    mongoose.connection.on('error', (err) => {
        if (isConnected) {
            console.error('❌ MongoDB Runtime Error:', err.message);
        }
    });

    mongoose.connection.on('disconnected', () => {
        if (isConnected) {
            console.warn('⚠️ MongoDB Disconnected.');
            isConnected = false;
        }
    });

    mongoose.connection.on('reconnected', () => {
        console.log('🍃 MongoDB Reconnected successfully.');
        isConnected = true;
    });
}

function getStatus() {
    return {
        isConnected: mongoose.connection.readyState === 1,
        readyState: mongoose.connection.readyState,
        dbName: mongoose.connection.name || null,
        host: mongoose.connection.host || null
    };
}

module.exports = { connectDB, getStatus };
