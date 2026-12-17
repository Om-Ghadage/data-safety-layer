import fs from "fs";
import path from "path";

const WAL_FILE = path.join(process.cwd(), "wal.log");

/**
 * Append event to WAL (crash-safe write)
 */
export function appendWAL(event: any) {
  const line = JSON.stringify(event) + "\n";
  fs.appendFileSync(WAL_FILE, line, "utf8");
}

/**
 * Read all events from WAL
 */
export function readWAL(): any[] {
  if (!fs.existsSync(WAL_FILE)) return [];

  const data = fs.readFileSync(WAL_FILE, "utf8").trim();
  if (!data) return [];

  return data.split("\n").map((line) => JSON.parse(line));
}

/**
 * Clear WAL (used after snapshot)
 */
export function clearWAL() {
  fs.writeFileSync(WAL_FILE, "");
}