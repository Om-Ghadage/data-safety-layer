import sqlite3 from "sqlite3";

export const db = new sqlite3.Database("events.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      sessionId TEXT,
      key TEXT,
      type TEXT,
      data TEXT,
      timestamp INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS snapshots (
      key TEXT PRIMARY KEY,
      state TEXT,
      version INTEGER,
      timestamp INTEGER
    )
  `);
});