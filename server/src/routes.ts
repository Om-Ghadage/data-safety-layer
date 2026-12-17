import express from "express";
import { v4 as uuid } from "uuid";

import { getDashboardStats } from "./admin";
import { appendWAL } from "./eventStore";
import { rebuildState } from "./recovery";

import {
  getHistory,
  getVersion,
} from "./history";

import {
  createBackup,
  listBackups,
  restoreBackup,
} from "./backup";

import {
  trackWrite,
  trackRead,
  getUsage,
} from "./metering";

import {
  getTenants,
  createTenant,
} from "./tenantService";

import {
  logAudit,
  getAuditLogs,
} from "./audit";

export const router = express.Router();

/**
 * WRITE EVENT
 */
router.post("/write", (req, res) => {
  const tenantId = (req as any).tenant.tenantId;

  if (!req.body.key) {
    return res.status(400).json({
      success: false,
      message: "key is required",
    });
  }

  const event = {
    id: uuid(),
    key: `${tenantId}:${req.body.key}`,
    type: req.body.type || "update",
    data: req.body.value,
    timestamp: Date.now(),
  };

  console.log("📩 WRITE API HIT");

  appendWAL(event);

  logAudit(
    tenantId,
    "system",
    "WRITE",
    {
      key: event.key,
      eventId: event.id,
    }
  );

  trackWrite(tenantId);

  return res.json({
    success: true,
    eventId: event.id,
  });
});

/**
 * READ STATE
 */
router.get("/state/:key", (req, res) => {
  const tenantId = (req as any).tenant.tenantId;

  const key = `${tenantId}:${req.params.key}`;

  const result = rebuildState(key);

  trackRead(tenantId);

  return res.json({
    key,
    state: result.state,
    eventsCount: result.eventsCount,
    mode: result.mode,
  });
});

/**
 * HISTORY
 */
router.get("/history/:key", (req, res) => {
  const tenantId = (req as any).tenant.tenantId;

  const key = `${tenantId}:${req.params.key}`;

  const history = getHistory(key);

  trackRead(tenantId);

  return res.json({
    key,
    versions: history.length,
    history,
  });
});

/**
 * GET SPECIFIC VERSION
 */
router.get("/version/:key/:version", (req, res) => {
  const tenantId = (req as any).tenant.tenantId;

  const key = `${tenantId}:${req.params.key}`;
  const version = Number(req.params.version);

  const result = getVersion(key, version);

  trackRead(tenantId);

  if (!result) {
    return res.status(404).json({
      success: false,
      message: "Version not found",
    });
  }

  return res.json(result);
});

/**
 * ROLLBACK
 */
router.post("/rollback/:key/:version", (req, res) => {
  const tenantId = (req as any).tenant.tenantId;

  const key = `${tenantId}:${req.params.key}`;
  const version = Number(req.params.version);

  const oldVersion = getVersion(key, version);

  if (!oldVersion) {
    return res.status(404).json({
      success: false,
      message: "Version not found",
    });
  }

  const rollbackEvent = {
    id: uuid(),
    key,
    type: "update",
    data: oldVersion.data,
    timestamp: Date.now(),
  };

  appendWAL(rollbackEvent);

  logAudit(
    tenantId,
    "system",
    "ROLLBACK",
    {
      key,
      version,
    }
  );

  trackWrite(tenantId);

  return res.json({
    success: true,
    message: `Rolled back to version ${version}`,
    state: oldVersion.data,
  });
});

/**
 * USAGE
 */
router.get("/usage", (req, res) => {
  const tenantId = (req as any).tenant.tenantId;

  return res.json({
    tenantId,
    usage: getUsage(tenantId),
  });
});

/**
 * CREATE BACKUP
 */
router.post("/backup", (req, res) => {
  const location = createBackup();

  logAudit(
    "system",
    "admin",
    "BACKUP_CREATED",
    {
      location,
    }
  );

  res.json({
    success: true,
    backup: location,
  });
});

/**
 * LIST BACKUPS
 */
router.get("/backups", (req, res) => {
  res.json({
    backups: listBackups(),
  });
});

/**
 * RESTORE BACKUP
 */
router.post("/restore", (req, res) => {
  try {
    restoreBackup(req.body.name);

    logAudit(
      "system",
      "admin",
      "BACKUP_RESTORED",
      {
        backup: req.body.name,
      }
    );

    res.json({
      success: true,
      restored: req.body.name,
    });
  } catch (err: any) {
    res.status(400).json({
      success: false,
      message: err.message,
    });
  }
});

/**
 * ADMIN DASHBOARD
 */
router.get("/admin/dashboard", (_req, res) => {
  res.json(getDashboardStats());
});

/**
 * TENANTS
 */
router.get("/admin/tenants", (_req, res) => {
  res.json(getTenants());
});

router.post("/admin/tenants", (req, res) => {
  const result = createTenant(
    req.body.tenantId,
    req.body.name
  );

  logAudit(
    "system",
    "admin",
    "TENANT_CREATED",
    {
      tenantId: req.body.tenantId,
      name: req.body.name,
    }
  );

  res.json(result);
});

/**
 * AUDIT LOGS
 */
router.get("/admin/audit", (_req, res) => {
  res.json({
    logs: getAuditLogs(),
  });
});