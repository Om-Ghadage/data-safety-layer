"use strict";
// import fs from "fs";
// import path from "path";
// import { applyEvent } from "./snapshotStore";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.appendWAL = appendWAL;
exports.getEvents = getEvents;
exports.trimWAL = trimWAL;
// /**
//  * ✅ FIXED: stable WAL path (NO process.cwd())
//  */
// const WAL_FILE = path.join(__dirname, "..", "wal.log");
// console.log("📍 WAL FILE LOCATION:", WAL_FILE);
// /**
//  * WRITE EVENT TO WAL
//  */
// export function appendWAL(event: any) {
//   console.log("🧪 appendWAL CALLED");
//   const line = JSON.stringify(event) + "\n";
//   fs.appendFileSync(WAL_FILE, line, "utf8");
//   console.log("📝 WAL WRITTEN SUCCESSFULLY");
//   console.log("📦 EVENT:", event);
//   applyEvent(event);
// }
// /**
//  * READ EVENTS FOR KEY
//  */
// export function getEvents(key: string) {
//   if (!fs.existsSync(WAL_FILE)) return [];
//   const lines = fs.readFileSync(WAL_FILE, "utf8").trim().split("\n");
//   return lines
//     .map((l) => {
//       try {
//         return JSON.parse(l);
//       } catch {
//         return null;
//       }
//     })
//     .filter(Boolean)
//     .filter((e: any) => e.key === key);
// }
// import fs from "fs";
// import path from "path";
// import { applyEvent } from "./snapshotStore";
// /**
//  * ✅ FIXED: stable WAL path (NO process.cwd())
//  */
// const WAL_FILE = path.join(__dirname, "..", "wal.log");
// console.log("📍 WAL FILE LOCATION:", WAL_FILE);
// /**
//  * WRITE EVENT TO WAL
//  */
// export function appendWAL(event: any) {
//   console.log("🧪 appendWAL CALLED");
//   const line = JSON.stringify(event) + "\n";
//   fs.appendFileSync(WAL_FILE, line, "utf8");
//   console.log("📝 WAL WRITTEN SUCCESSFULLY");
//   console.log("📦 EVENT:", event);
//   applyEvent(event);
// }
// /**
//  * READ EVENTS FOR KEY
//  */
// export function getEvents(key: string) {
//   if (!fs.existsSync(WAL_FILE)) return [];
//   const lines = fs.readFileSync(WAL_FILE, "utf8").trim().split("\n");
//   return lines
//     .map((l) => {
//       try {
//         return JSON.parse(l);
//       } catch {
//         return null;
//       }
//     })
//     .filter(Boolean)
//     .filter((e: any) => e.key === key);
// }
// /**
//  * CLEAR WAL AFTER SNAPSHOT CHECKPOINT
//  */
// export function trimWAL() {
//   try {
//     if (fs.existsSync(WAL_FILE)) {
//       fs.writeFileSync(WAL_FILE, "", "utf8");
//       console.log("🧹 WAL TRIMMED");
//     }
//   } catch (err) {
//     console.error("❌ Failed to trim WAL", err);
//   }
// }
// import fs from "fs";
// import path from "path";
// import { applyEvent } from "./snapshotStore";
// const WAL_FILE = path.join(__dirname, "..", "wal.log");
// const SNAP_FILE = path.join(process.cwd(), "snapshot.json");
// console.log("📍 WAL FILE:", WAL_FILE);
// /**
//  * APPEND EVENT TO WAL
//  */
// export function appendWAL(event: any) {
//   const line = JSON.stringify(event);
//   fs.appendFileSync(WAL_FILE, line + "\n", "utf8");
//   console.log("📝 WAL APPENDED:", event);
//   applyEvent(event);
// }
// /**
//  * READ EVENTS FOR KEY
//  */
// export function getEvents(key: string) {
//   if (!fs.existsSync(WAL_FILE)) return [];
//   return fs
//     .readFileSync(WAL_FILE, "utf8")
//     .split("\n")
//     .filter(Boolean)
//     .map((l) => {
//       try {
//         return JSON.parse(l);
//       } catch {
//         return null;
//       }
//     })
//     .filter(Boolean)
//     .filter((e: any) => e.key === key);
// }
// /**
//  * SAFE WAL TRIM (NO CHECKPOINT DEPENDENCY)
//  * Keeps only last N events to prevent file growth issues
//  */
// export function trimWAL() {
//   try {
//     if (!fs.existsSync(WAL_FILE)) return;
//     const lines = fs
//       .readFileSync(WAL_FILE, "utf8")
//       .split("\n")
//       .filter(Boolean);
//     const KEEP_LAST = 5; // 🔥 safety buffer
//     if (lines.length <= KEEP_LAST) {
//       console.log("🟡 WAL too small, skipping trim");
//       return;
//     }
//     const remaining = lines.slice(-KEEP_LAST);
//     fs.writeFileSync(
//       WAL_FILE,
//       remaining.join("\n") + "\n",
//       "utf8"
//     );
//     console.log("🧹 WAL TRIMMED SAFELY");
//     console.log("📦 Kept:", remaining.length);
//     console.log("🗑️ Removed:", lines.length - remaining.length);
//   } catch (err) {
//     console.error("❌ WAL trim failed", err);
//   }
// }
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const snapshotStore_1 = require("./snapshotStore");
const WAL_FILE = path_1.default.join(process.cwd(), "wal.log");
console.log("📍 WAL FILE:", WAL_FILE);
function appendWAL(event) {
    const line = JSON.stringify(event);
    fs_1.default.appendFileSync(WAL_FILE, line + "\n", "utf8");
    console.log("📝 WAL APPENDED:", event);
    (0, snapshotStore_1.applyEvent)(event);
}
function getEvents(key) {
    if (!fs_1.default.existsSync(WAL_FILE))
        return [];
    return fs_1.default
        .readFileSync(WAL_FILE, "utf8")
        .split("\n")
        .filter(Boolean)
        .map((line) => {
        try {
            return JSON.parse(line);
        }
        catch {
            return null;
        }
    })
        .filter(Boolean)
        .filter((e) => e.key === key);
}
function trimWAL() {
    try {
        if (!fs_1.default.existsSync(WAL_FILE))
            return;
        const lines = fs_1.default
            .readFileSync(WAL_FILE, "utf8")
            .split("\n")
            .filter(Boolean);
        const KEEP_LAST = 5;
        if (lines.length <= KEEP_LAST) {
            console.log("🟡 WAL too small, skipping trim");
            return;
        }
        const remaining = lines.slice(-KEEP_LAST);
        fs_1.default.writeFileSync(WAL_FILE, remaining.join("\n") + "\n", "utf8");
        console.log("🧹 WAL TRIMMED");
        console.log("📦 Kept:", remaining.length);
    }
    catch (err) {
        console.error("❌ WAL trim failed", err);
    }
}
