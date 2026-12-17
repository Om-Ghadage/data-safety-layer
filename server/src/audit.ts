import fs from "fs";
import path from "path";
import crypto from "crypto";

const AUDIT_FILE = path.join(
  process.cwd(),
  "audit.json"
);

function ensureAuditFile() {
  if (!fs.existsSync(AUDIT_FILE)) {
    fs.writeFileSync(
      AUDIT_FILE,
      "[]",
      "utf8"
    );
  }
}

export function logAudit(
  tenantId: string,
  user: string,
  action: string,
  details: any = {}
) {
  ensureAuditFile();

  const logs = JSON.parse(
    fs.readFileSync(AUDIT_FILE, "utf8")
  );

  logs.push({
    id: crypto.randomUUID(),
    tenantId,
    user,
    action,
    details,
    timestamp: Date.now(),
  });

  fs.writeFileSync(
    AUDIT_FILE,
    JSON.stringify(logs, null, 2),
    "utf8"
  );
}

export function getAuditLogs() {
  ensureAuditFile();

  return JSON.parse(
    fs.readFileSync(AUDIT_FILE, "utf8")
  );
}