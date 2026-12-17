"use strict";
// import fs from "fs";
// import path from "path";
// import { trimWAL } from "./eventStore";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyEvent = applyEvent;
exports.getSnapshot = getSnapshot;
exports.getAllSnapshots = getAllSnapshots;
// console.log("🔥 SNAPSHOT STORE LOADED");
// const SNAP_FILE = path.join(process.cwd(), "snapshot.json");
// const CHECKPOINT_FILE = path.join(process.cwd(), "checkpoint.json");
// /**
//  * In-memory state
//  */
// let snapshotCache: Record<string, any> = loadSnapshot();
// let eventCount = loadCheckpoint();
// /**
//  * LOAD SNAPSHOT FROM DISK
//  */
// function loadSnapshot() {
//   try {
//     if (!fs.existsSync(SNAP_FILE)) return {};
//     const data = fs.readFileSync(SNAP_FILE, "utf8");
//     return JSON.parse(data);
//   } catch (err) {
//     console.log("⚠️ Failed to load snapshot");
//     return {};
//   }
// }
// /**
//  * LOAD CHECKPOINT COUNTER
//  */
// function loadCheckpoint() {
//   try {
//     if (!fs.existsSync(CHECKPOINT_FILE)) return 0;
//     const data = fs.readFileSync(CHECKPOINT_FILE, "utf8");
//     return JSON.parse(data);
//   } catch (err) {
//     console.log("⚠️ Failed to load checkpoint");
//     return 0;
//   }
// }
// /**
//  * SAVE SNAPSHOT TO DISK
//  */
// function persistSnapshot() {
//   fs.writeFileSync(
//     SNAP_FILE,
//     JSON.stringify(snapshotCache, null, 2),
//     "utf8"
//   );
//   console.log("💾 SNAPSHOT WRITTEN →", SNAP_FILE);
// }
// /**
//  * SAVE CHECKPOINT
//  */
// function saveCheckpoint() {
//   fs.writeFileSync(
//     CHECKPOINT_FILE,
//     JSON.stringify(eventCount, null, 2),
//     "utf8"
//   );
//   console.log("💾 CHECKPOINT WRITTEN →", CHECKPOINT_FILE);
// }
// /**
//  * CORE ENGINE → APPLY EVENT
//  */
// export function applyEvent(event: any) {
//   console.log("🔥 APPLY EVENT CALLED");
//   if (!event?.key) {
//     console.log("⚠️ Invalid event (missing key)");
//     return;
//   }
//   if (!snapshotCache[event.key]) {
//     snapshotCache[event.key] = {};
//   }
//   // UPDATE
//   if (event.type === "update") {
//     snapshotCache[event.key] = {
//       ...snapshotCache[event.key],
//       ...event.data,
//     };
//   }
//   // DELETE
//   if (event.type === "delete") {
//     if (event.data?.field) {
//       delete snapshotCache[event.key][event.data.field];
//     }
//   }
//   // increment event counter
//   eventCount++;
//   console.log("📊 EVENT COUNT =", eventCount);
//   // 💥 CHECKPOINT LOGIC
//   if (eventCount % 5 === 0) {
//     console.log("📌 CHECKPOINT TRIGGERED");
//     persistSnapshot();
//     saveCheckpoint();
//     // 🧹 WAL TRIMMING (important)
//     trimWAL();
//   }
// }
// /**
//  * GET SINGLE SNAPSHOT
//  */
// export function getSnapshot(key: string) {
//   return snapshotCache[key] || null;
// }
// /**
//  * GET ALL SNAPSHOTS
//  */
// export function getAllSnapshots() {
//   return snapshotCache;
// }
// import fs from "fs";
// import path from "path";
// import { trimWAL } from "./eventStore";
// console.log("🔥 SNAPSHOT STORE LOADED");
// const SNAP_FILE = path.join(process.cwd(), "snapshot.json");
// const CHECKPOINT_FILE = path.join(process.cwd(), "checkpoint.json");
// /**
//  * STATE
//  */
// let snapshotCache: Record<string, any> = loadSnapshot();
// let eventCount = loadCheckpoint();
// /**
//  * LOAD SNAPSHOT
//  */
// function loadSnapshot() {
//   try {
//     if (!fs.existsSync(SNAP_FILE)) return {};
//     return JSON.parse(fs.readFileSync(SNAP_FILE, "utf8"));
//   } catch {
//     return {};
//   }
// }
// /**
//  * LOAD CHECKPOINT (just event counter)
//  */
// function loadCheckpoint() {
//   try {
//     if (!fs.existsSync(CHECKPOINT_FILE)) return 0;
//     return JSON.parse(fs.readFileSync(CHECKPOINT_FILE, "utf8"));
//   } catch {
//     return 0;
//   }
// }
// /**
//  * SAVE SNAPSHOT
//  */
// function persistSnapshot() {
//   fs.writeFileSync(
//     SNAP_FILE,
//     JSON.stringify(snapshotCache, null, 2),
//     "utf8"
//   );
//   console.log("💾 SNAPSHOT SAVED");
// }
// /**
//  * SAVE CHECKPOINT
//  */
// function saveCheckpoint() {
//   fs.writeFileSync(
//     CHECKPOINT_FILE,
//     JSON.stringify(eventCount),
//     "utf8"
//   );
// }
// /**
//  * APPLY EVENT
//  */
// export function applyEvent(event: any) {
//   if (!event?.key) return;
//   if (!snapshotCache[event.key]) {
//     snapshotCache[event.key] = {};
//   }
//   if (event.type === "update") {
//     snapshotCache[event.key] = {
//       ...snapshotCache[event.key],
//       ...event.data,
//     };
//   }
//   if (event.type === "delete") {
//     if (event.data?.field) {
//       delete snapshotCache[event.key][event.data.field];
//     }
//   }
//   eventCount++;
//   console.log("📊 EVENT COUNT:", eventCount);
//   /**
//    * CHECKPOINT EVERY 5 EVENTS
//    */
//   if (eventCount % 5 === 0) {
//     console.log("📌 CHECKPOINT TRIGGERED");
//     persistSnapshot();
//     saveCheckpoint();
//     trimWAL();
//   }
// }
// /**
//  * GET SNAPSHOT
//  */
// export function getSnapshot(key: string) {
//   return snapshotCache[key] || null;
// }
// /**
//  * GET ALL
//  */
// export function getAllSnapshots() {
//   return snapshotCache;
// }
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const eventStore_1 = require("./eventStore");
console.log("🔥 SNAPSHOT STORE LOADED");
const SNAP_FILE = path_1.default.join(process.cwd(), "snapshot.json");
const CHECKPOINT_FILE = path_1.default.join(process.cwd(), "checkpoint.json");
let snapshotCache = loadSnapshot();
let eventCount = loadCheckpoint();
function loadSnapshot() {
    try {
        if (!fs_1.default.existsSync(SNAP_FILE))
            return {};
        return JSON.parse(fs_1.default.readFileSync(SNAP_FILE, "utf8"));
    }
    catch {
        return {};
    }
}
function loadCheckpoint() {
    try {
        if (!fs_1.default.existsSync(CHECKPOINT_FILE))
            return 0;
        return JSON.parse(fs_1.default.readFileSync(CHECKPOINT_FILE, "utf8"));
    }
    catch {
        return 0;
    }
}
function persistSnapshot() {
    fs_1.default.writeFileSync(SNAP_FILE, JSON.stringify(snapshotCache, null, 2), "utf8");
    console.log("💾 SNAPSHOT SAVED");
}
function saveCheckpoint() {
    fs_1.default.writeFileSync(CHECKPOINT_FILE, JSON.stringify(eventCount, null, 2), "utf8");
    console.log("📌 CHECKPOINT SAVED");
}
function applyEvent(event) {
    if (!event?.key)
        return;
    if (!snapshotCache[event.key]) {
        snapshotCache[event.key] = {};
    }
    if (event.type === "update") {
        if (Array.isArray(event.data)) {
            snapshotCache[event.key] = event.data;
        }
        else {
            snapshotCache[event.key] = {
                ...snapshotCache[event.key],
                ...event.data,
            };
        }
    }
    if (event.type === "delete") {
        if (event.data?.field &&
            !Array.isArray(snapshotCache[event.key])) {
            delete snapshotCache[event.key][event.data.field];
        }
    }
    eventCount++;
    console.log("📊 EVENT COUNT:", eventCount);
    // Save on every event
    persistSnapshot();
    saveCheckpoint();
    // Trim WAL every 5 events
    if (eventCount % 5 === 0) {
        console.log("🧹 WAL TRIM TRIGGERED");
        (0, eventStore_1.trimWAL)();
    }
}
function getSnapshot(key) {
    return snapshotCache[key] || null;
}
function getAllSnapshots() {
    return snapshotCache;
}
