"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireApiKey = requireApiKey;
const auth_1 = require("./auth");
function requireApiKey(req, res, next) {
    const apiKey = req.header("x-api-key");
    if (!apiKey) {
        return res.status(401).json({
            success: false,
            message: "Missing API key",
        });
    }
    const tenant = (0, auth_1.validateApiKey)(apiKey);
    if (!tenant) {
        return res.status(403).json({
            success: false,
            message: "Invalid API key",
        });
    }
    req.tenant = tenant;
    next();
}
