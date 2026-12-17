"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = require("./routes");
const authMiddleware_1 = require("./authMiddleware");
const rateLimitMiddleware_1 = require("./rateLimitMiddleware");
const authService_1 = require("./authService");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
console.log("BOOTING SERVER");
/**
 * HEALTH CHECK
 */
app.get("/", (_req, res) => {
    res.send("OK");
});
/**
 * PUBLIC LOGIN ROUTE
 * NO API KEY REQUIRED
 */
app.post("/login", (req, res) => {
    const { email, password } = req.body;
    const token = (0, authService_1.login)(email, password);
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Invalid credentials",
        });
    }
    return res.json({
        success: true,
        token,
    });
});
/**
 * PROTECTED ROUTES
 */
app.use("/data", authMiddleware_1.requireApiKey, rateLimitMiddleware_1.rateLimitMiddleware, routes_1.router);
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`SERVER RUNNING ON ${PORT}`);
});
