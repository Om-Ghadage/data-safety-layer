"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = getDashboardStats;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
function getDashboardStats() {
    const meteringFile = path_1.default.join(process.cwd(), "metering.json");
    let usage = {};
    if (fs_1.default.existsSync(meteringFile)) {
        usage = JSON.parse(fs_1.default.readFileSync(meteringFile, "utf8"));
    }
    const tenants = Object.keys(usage);
    let totalWrites = 0;
    let totalReads = 0;
    for (const tenant of tenants) {
        totalWrites += usage[tenant].writes || 0;
        totalReads += usage[tenant].reads || 0;
    }
    return {
        tenants: tenants.length,
        totalWrites,
        totalReads,
        tenantUsage: usage,
    };
}
