import fs from "fs";
import path from "path";

const METER_FILE = path.join(process.cwd(), "metering.json");

let usage = loadUsage();

function loadUsage() {
  try {
    if (!fs.existsSync(METER_FILE)) {
      return {};
    }

    return JSON.parse(
      fs.readFileSync(METER_FILE, "utf8")
    );
  } catch {
    return {};
  }
}

function persist() {
  fs.writeFileSync(
    METER_FILE,
    JSON.stringify(usage, null, 2),
    "utf8"
  );
}

export function trackWrite(tenantId: string) {
  if (!usage[tenantId]) {
    usage[tenantId] = {
      writes: 0,
      reads: 0,
    };
  }

  usage[tenantId].writes++;

  persist();
}

export function trackRead(tenantId: string) {
  if (!usage[tenantId]) {
    usage[tenantId] = {
      writes: 0,
      reads: 0,
    };
  }

  usage[tenantId].reads++;

  persist();
}

export function getUsage(tenantId: string) {
  return (
    usage[tenantId] || {
      writes: 0,
      reads: 0,
    }
  );
}

export function getAllUsage() {
  return usage;
}