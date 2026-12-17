"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.appendWAL = appendWAL;
exports.readWAL = readWAL;
exports.clearWAL = clearWAL;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const WAL_FILE = path_1.default.join(process.cwd(), "wal.log");
/**
 * Append event to WAL (crash-safe write)
 */
function appendWAL(event) {
    const line = JSON.stringify(event) + "\n";
    fs_1.default.appendFileSync(WAL_FILE, line, "utf8");
}
/**
 * Read all events from WAL
 */
function readWAL() {
    if (!fs_1.default.existsSync(WAL_FILE))
        return [];
    const data = fs_1.default.readFileSync(WAL_FILE, "utf8").trim();
    if (!data)
        return [];
    return data.split("\n").map((line) => JSON.parse(line));
}
/**
 * Clear WAL (used after snapshot)
 */
function clearWAL() {
    fs_1.default.writeFileSync(WAL_FILE, "");
}
