import fs from "fs";
import path from "path";

const FILES = [
  "wal.log",
  "snapshot.json",
  "checkpoint.json",
  "metering.json",
  "apiKeys.json",
];

export function createBackup() {
  const timestamp = Date.now();

  const backupDir = path.join(
    process.cwd(),
    "backups",
    `backup-${timestamp}`
  );

  fs.mkdirSync(backupDir, { recursive: true });

  for (const file of FILES) {
    const source = path.join(process.cwd(), file);

    if (fs.existsSync(source)) {
      fs.copyFileSync(
        source,
        path.join(backupDir, file)
      );
    }
  }

  return backupDir;
}

export function listBackups() {
  const dir = path.join(process.cwd(), "backups");

  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs.readdirSync(dir);
}

export function restoreBackup(name: string) {
  const backupDir = path.join(
    process.cwd(),
    "backups",
    name
  );

  if (!fs.existsSync(backupDir)) {
    throw new Error("Backup not found");
  }

  for (const file of FILES) {
    const backupFile = path.join(backupDir, file);

    if (fs.existsSync(backupFile)) {
      fs.copyFileSync(
        backupFile,
        path.join(process.cwd(), file)
      );
    }
  }

  return true;
}