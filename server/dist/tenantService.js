"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTenants = getTenants;
exports.createTenant = createTenant;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const FILE = path_1.default.join(process.cwd(), "tenants.json");
function getTenants() {
    if (!fs_1.default.existsSync(FILE)) {
        return [];
    }
    return JSON.parse(fs_1.default.readFileSync(FILE, "utf8"));
}
function createTenant(tenantId, name) {
    const tenants = getTenants();
    tenants.push({
        tenantId,
        name,
        createdAt: Date.now(),
    });
    fs_1.default.writeFileSync(FILE, JSON.stringify(tenants, null, 2));
    return tenants;
}
