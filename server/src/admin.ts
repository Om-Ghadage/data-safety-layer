import fs from "fs";
import path from "path";

export function getDashboardStats() {
  const meteringFile = path.join(
    process.cwd(),
    "metering.json"
  );

  let usage: any = {};

  if (fs.existsSync(meteringFile)) {
    usage = JSON.parse(
      fs.readFileSync(meteringFile, "utf8")
    );
  }

  const tenants = Object.keys(usage);

  let totalWrites = 0;
  let totalReads = 0;

  for (const tenant of tenants) {
    totalWrites += usage[tenant].writes || 0;
    totalReads += usage[tenant].reads || 0;
  }

  return {
    tenants: tenants.length,
    totalWrites,
    totalReads,
    tenantUsage: usage,
  };
}