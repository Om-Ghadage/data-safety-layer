"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireJwt = requireJwt;
const authService_1 = require("./authService");
function requireJwt(req, res, next) {
    const auth = req.headers.authorization;
    if (!auth) {
        return res.status(401).json({
            success: false,
            message: "Missing token",
        });
    }
    const token = auth.replace("Bearer ", "");
    const payload = (0, authService_1.verifyToken)(token);
    if (!payload) {
        return res.status(401).json({
            success: false,
            message: "Invalid token",
        });
    }
    req.user = payload;
    next();
}
