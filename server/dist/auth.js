"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateApiKey = validateApiKey;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const API_KEYS_FILE = path_1.default.join(process.cwd(), "apiKeys.json");
function validateApiKey(apiKey) {
    if (!fs_1.default.existsSync(API_KEYS_FILE)) {
        return null;
    }
    const keys = JSON.parse(fs_1.default.readFileSync(API_KEYS_FILE, "utf8"));
    return keys[apiKey] || null;
}
