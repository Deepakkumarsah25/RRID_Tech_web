/**
 * middleware/security.js
 * Production security middleware for RID Tech Web:
 *  - HTTP security headers (clickjacking, MIME sniffing, referrer, HSTS, etc.)
 *  - NoSQL injection & prototype-pollution input sanitization
 *  - In-memory IP rate limiting for APIs & form submissions
 *  - Timing-safe admin/sync key verification
 *  - Safe error handler (prevents stack trace leaks)
 */

const crypto = require('crypto');

const BLOCKED_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

/**
 * Recursively sanitize objects/arrays to prevent NoSQL operator injection ($gt, $where, etc.),
 * prototype pollution (__proto__, constructor, prototype), and null-byte injection.
 */
function sanitizeValue(val, depth) {
    if (depth > 10) return val;
    if (typeof val === 'string') {
        return val.replace(/\0/g, '');
    }
    if (Array.isArray(val)) {
        return val.map((item) => sanitizeValue(item, depth + 1));
    }
    if (val && typeof val === 'object') {
        const clean = {};
        for (const key of Object.keys(val)) {
            if (BLOCKED_KEYS.has(key) || key.startsWith('$') || key.includes('.')) {
                continue;
            }
            clean[key] = sanitizeValue(val[key], depth + 1);
        }
        return clean;
    }
    return val;
}

function sanitizeRequest(req, res, next) {
    if (req.body && typeof req.body === 'object') {
        req.body = sanitizeValue(req.body, 0);
    }
    if (req.query && typeof req.query === 'object') {
        req.query = sanitizeValue(req.query, 0);
    }
    if (req.params && typeof req.params === 'object') {
        req.params = sanitizeValue(req.params, 0);
    }
    next();
}

/**
 * Set essential HTTP security headers on every response.
 */
function securityHeaders(req, res, next) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    const isHttps = req.secure || req.headers['x-forwarded-proto'] === 'https';
    if (isHttps) {
        res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
}

/**
 * Constant-time string comparison to prevent timing side-channel attacks on secret keys.
 */
function safeCompare(a, b) {
    const bufA = Buffer.from(String(a || ''), 'utf8');
    const bufB = Buffer.from(String(b || ''), 'utf8');
    if (bufA.length !== bufB.length || bufA.length === 0) {
        return false;
    }
    return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Protect internal/admin endpoints (e.g. /api/inquiries, /api/cms/refresh).
 */
function requireSyncOrAdminKey(req, res, next) {
    const expectedKey = process.env.CMS_SYNC_KEY || 'ridtech-cms-sync-2026';
    const providedKey = req.headers['x-cms-key'] || req.headers['x-admin-key'] || '';
    if (!safeCompare(providedKey, expectedKey)) {
        return res.status(403).json({
            success: false,
            message: 'Forbidden: valid authorization key required.'
        });
    }
    next();
}

/**
 * Lightweight in-memory IP rate limiter with automatic cleanup.
 */
function createRateLimiter({ windowMs = 15 * 60 * 1000, max = 60, message = 'Too many requests. Please try again later.' } = {}) {
    const hits = new Map();

    const cleanupTimer = setInterval(() => {
        const now = Date.now();
        for (const [ip, record] of hits.entries()) {
            if (now > record.resetAt) {
                hits.delete(ip);
            }
        }
    }, Math.min(windowMs, 5 * 60 * 1000));
    if (cleanupTimer.unref) cleanupTimer.unref();

    return function rateLimiter(req, res, next) {
        const ip = req.ip || req.socket?.remoteAddress || 'unknown';
        const now = Date.now();
        let record = hits.get(ip);

        if (!record || now > record.resetAt) {
            record = { count: 0, resetAt: now + windowMs };
            hits.set(ip, record);
        }

        record.count += 1;
        const remaining = Math.max(0, max - record.count);
        res.setHeader('X-RateLimit-Limit', String(max));
        res.setHeader('X-RateLimit-Remaining', String(remaining));

        if (record.count > max) {
            const retryAfterSec = Math.ceil((record.resetAt - now) / 1000);
            res.setHeader('Retry-After', String(Math.max(1, retryAfterSec)));
            return res.status(429).json({
                success: false,
                message
            });
        }
        next();
    };
}

/**
 * Global error handler that prevents leaking stack traces or internal paths.
 */
function safeErrorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err && err.type === 'entity.too.large') {
        return res.status(413).json({
            success: false,
            message: 'Uploaded payload exceeds the maximum allowed size.'
        });
    }

    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: 'Malformed JSON request body.'
        });
    }

    console.error('[Security ErrorHandler]', err && err.message ? err.message : err);
    if (req.path.startsWith('/api/')) {
        return res.status(500).json({
            success: false,
            message: 'An internal server error occurred.'
        });
    }

    return res.status(500).send('Something went wrong. Please try again later.');
}

module.exports = {
    securityHeaders,
    sanitizeRequest,
    requireSyncOrAdminKey,
    createRateLimiter,
    safeCompare,
    safeErrorHandler
};
