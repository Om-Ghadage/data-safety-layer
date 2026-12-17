"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.trackWrite = trackWrite;
exports.trackRead = trackRead;
exports.getUsage = getUsage;
exports.getAllUsage = getAllUsage;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const METER_FILE = path_1.default.join(process.cwd(), "metering.json");
let usage = loadUsage();
function loadUsage() {
    try {
        if (!fs_1.default.existsSync(METER_FILE)) {
            return {};
        }
        return JSON.parse(fs_1.default.readFileSync(METER_FILE, "utf8"));
    }
    catch {
        return {};
    }
}
function persist() {
    fs_1.default.writeFileSync(METER_FILE, JSON.stringify(usage, null, 2), "utf8");
}
function trackWrite(tenantId) {
    if (!usage[tenantId]) {
        usage[tenantId] = {
            writes: 0,
            reads: 0,
        };
    }
    usage[tenantId].writes++;
    persist();
}
function trackRead(tenantId) {
    if (!usage[tenantId]) {
        usage[tenantId] = {
            writes: 0,
            reads: 0,
        };
    }
    usage[tenantId].reads++;
    persist();
}
function getUsage(tenantId) {
    return (usage[tenantId] || {
        writes: 0,
        reads: 0,
    });
}
function getAllUsage() {
    return usage;
}
