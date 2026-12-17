"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = login;
exports.verifyToken = verifyToken;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const USERS_FILE = path_1.default.join(process.cwd(), "users.json");
const SECRET = "SUPER_SECRET_KEY";
function login(email, password) {
    const users = JSON.parse(fs_1.default.readFileSync(USERS_FILE, "utf8"));
    const user = users.find((u) => u.email === email);
    if (!user) {
        return null;
    }
    const valid = bcryptjs_1.default.compareSync(password, user.password);
    if (!valid) {
        return null;
    }
    const token = jsonwebtoken_1.default.sign({
        id: user.id,
        tenantId: user.tenantId,
        role: user.role,
    }, SECRET, {
        expiresIn: "24h",
    });
    return token;
}
function verifyToken(token) {
    try {
        return jsonwebtoken_1.default.verify(token, SECRET);
    }
    catch {
        return null;
    }
}
