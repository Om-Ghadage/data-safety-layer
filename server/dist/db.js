"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
exports.db = new sqlite3_1.default.Database("events.db");
exports.db.serialize(() => {
    exports.db.run(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      sessionId TEXT,
      key TEXT,
      type TEXT,
      data TEXT,
      timestamp INTEGER
    )
  `);
    exports.db.run(`
    CREATE TABLE IF NOT EXISTS snapshots (
      key TEXT PRIMARY KEY,
      state TEXT,
      version INTEGER,
      timestamp INTEGER
    )
  `);
});
