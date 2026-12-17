"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createBackup = createBackup;
exports.listBackups = listBackups;
exports.restoreBackup = restoreBackup;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const FILES = [
    "wal.log",
    "snapshot.json",
    "checkpoint.json",
    "metering.json",
    "apiKeys.json",
];
function createBackup() {
    const timestamp = Date.now();
    const backupDir = path_1.default.join(process.cwd(), "backups", `backup-${timestamp}`);
    fs_1.default.mkdirSync(backupDir, { recursive: true });
    for (const file of FILES) {
        const source = path_1.default.join(process.cwd(), file);
        if (fs_1.default.existsSync(source)) {
            fs_1.default.copyFileSync(source, path_1.default.join(backupDir, file));
        }
    }
    return backupDir;
}
function listBackups() {
    const dir = path_1.default.join(process.cwd(), "backups");
    if (!fs_1.default.existsSync(dir)) {
        return [];
    }
    return fs_1.default.readdirSync(dir);
}
function restoreBackup(name) {
    const backupDir = path_1.default.join(process.cwd(), "backups", name);
    if (!fs_1.default.existsSync(backupDir)) {
        throw new Error("Backup not found");
    }
    for (const file of FILES) {
        const backupFile = path_1.default.join(backupDir, file);
        if (fs_1.default.existsSync(backupFile)) {
            fs_1.default.copyFileSync(backupFile, path_1.default.join(process.cwd(), file));
        }
    }
    return true;
}
