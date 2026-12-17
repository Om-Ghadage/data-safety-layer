"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logAudit = logAudit;
exports.getAuditLogs = getAuditLogs;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const crypto_1 = __importDefault(require("crypto"));
const AUDIT_FILE = path_1.default.join(process.cwd(), "audit.json");
function ensureAuditFile() {
    if (!fs_1.default.existsSync(AUDIT_FILE)) {
        fs_1.default.writeFileSync(AUDIT_FILE, "[]", "utf8");
    }
}
function logAudit(tenantId, user, action, details = {}) {
    ensureAuditFile();
    const logs = JSON.parse(fs_1.default.readFileSync(AUDIT_FILE, "utf8"));
    logs.push({
        id: crypto_1.default.randomUUID(),
        tenantId,
        user,
        action,
        details,
        timestamp: Date.now(),
    });
    fs_1.default.writeFileSync(AUDIT_FILE, JSON.stringify(logs, null, 2), "utf8");
}
function getAuditLogs() {
    ensureAuditFile();
    return JSON.parse(fs_1.default.readFileSync(AUDIT_FILE, "utf8"));
}
