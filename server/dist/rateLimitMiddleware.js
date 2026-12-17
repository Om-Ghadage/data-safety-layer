"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rateLimitMiddleware = rateLimitMiddleware;
const rateLimiter_1 = require("./rateLimiter");
function rateLimitMiddleware(req, res, next) {
    const tenantId = req.tenant?.tenantId;
    if (!tenantId) {
        return res.status(401).json({
            success: false,
            message: "Tenant not found",
        });
    }
    const result = (0, rateLimiter_1.checkRateLimit)(tenantId);
    if (!result.allowed) {
        return res.status(429).json({
            success: false,
            message: "Rate limit exceeded",
            resetAt: new Date(result.resetTime),
        });
    }
    next();
}
