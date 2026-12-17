"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = __importDefault(require("express"));
const uuid_1 = require("uuid");
const admin_1 = require("./admin");
const eventStore_1 = require("./eventStore");
const recovery_1 = require("./recovery");
const history_1 = require("./history");
const backup_1 = require("./backup");
const metering_1 = require("./metering");
const tenantService_1 = require("./tenantService");
const audit_1 = require("./audit");
exports.router = express_1.default.Router();
/**
 * WRITE EVENT
 */
exports.router.post("/write", (req, res) => {
    const tenantId = req.tenant.tenantId;
    if (!req.body.key) {
        return res.status(400).json({
            success: false,
            message: "key is required",
        });
    }
    const event = {
        id: (0, uuid_1.v4)(),
        key: `${tenantId}:${req.body.key}`,
        type: req.body.type || "update",
        data: req.body.value,
        timestamp: Date.now(),
    };
    console.log("📩 WRITE API HIT");
    (0, eventStore_1.appendWAL)(event);
    (0, audit_1.logAudit)(tenantId, "system", "WRITE", {
        key: event.key,
        eventId: event.id,
    });
    (0, metering_1.trackWrite)(tenantId);
    return res.json({
        success: true,
        eventId: event.id,
    });
});
/**
 * READ STATE
 */
exports.router.get("/state/:key", (req, res) => {
    const tenantId = req.tenant.tenantId;
    const key = `${tenantId}:${req.params.key}`;
    const result = (0, recovery_1.rebuildState)(key);
    (0, metering_1.trackRead)(tenantId);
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
exports.router.get("/history/:key", (req, res) => {
    const tenantId = req.tenant.tenantId;
    const key = `${tenantId}:${req.params.key}`;
    const history = (0, history_1.getHistory)(key);
    (0, metering_1.trackRead)(tenantId);
    return res.json({
        key,
        versions: history.length,
        history,
    });
});
/**
 * GET SPECIFIC VERSION
 */
exports.router.get("/version/:key/:version", (req, res) => {
    const tenantId = req.tenant.tenantId;
    const key = `${tenantId}:${req.params.key}`;
    const version = Number(req.params.version);
    const result = (0, history_1.getVersion)(key, version);
    (0, metering_1.trackRead)(tenantId);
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
exports.router.post("/rollback/:key/:version", (req, res) => {
    const tenantId = req.tenant.tenantId;
    const key = `${tenantId}:${req.params.key}`;
    const version = Number(req.params.version);
    const oldVersion = (0, history_1.getVersion)(key, version);
    if (!oldVersion) {
        return res.status(404).json({
            success: false,
            message: "Version not found",
        });
    }
    const rollbackEvent = {
        id: (0, uuid_1.v4)(),
        key,
        type: "update",
        data: oldVersion.data,
        timestamp: Date.now(),
    };
    (0, eventStore_1.appendWAL)(rollbackEvent);
    (0, audit_1.logAudit)(tenantId, "system", "ROLLBACK", {
        key,
        version,
    });
    (0, metering_1.trackWrite)(tenantId);
    return res.json({
        success: true,
        message: `Rolled back to version ${version}`,
        state: oldVersion.data,
    });
});
/**
 * USAGE
 */
exports.router.get("/usage", (req, res) => {
    const tenantId = req.tenant.tenantId;
    return res.json({
        tenantId,
        usage: (0, metering_1.getUsage)(tenantId),
    });
});
/**
 * CREATE BACKUP
 */
exports.router.post("/backup", (req, res) => {
    const location = (0, backup_1.createBackup)();
    (0, audit_1.logAudit)("system", "admin", "BACKUP_CREATED", {
        location,
    });
    res.json({
        success: true,
        backup: location,
    });
});
/**
 * LIST BACKUPS
 */
exports.router.get("/backups", (req, res) => {
    res.json({
        backups: (0, backup_1.listBackups)(),
    });
});
/**
 * RESTORE BACKUP
 */
exports.router.post("/restore", (req, res) => {
    try {
        (0, backup_1.restoreBackup)(req.body.name);
        (0, audit_1.logAudit)("system", "admin", "BACKUP_RESTORED", {
            backup: req.body.name,
        });
        res.json({
            success: true,
            restored: req.body.name,
        });
    }
    catch (err) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
});
/**
 * ADMIN DASHBOARD
 */
exports.router.get("/admin/dashboard", (_req, res) => {
    res.json((0, admin_1.getDashboardStats)());
});
/**
 * TENANTS
 */
exports.router.get("/admin/tenants", (_req, res) => {
    res.json((0, tenantService_1.getTenants)());
});
exports.router.post("/admin/tenants", (req, res) => {
    const result = (0, tenantService_1.createTenant)(req.body.tenantId, req.body.name);
    (0, audit_1.logAudit)("system", "admin", "TENANT_CREATED", {
        tenantId: req.body.tenantId,
        name: req.body.name,
    });
    res.json(result);
});
/**
 * AUDIT LOGS
 */
exports.router.get("/admin/audit", (_req, res) => {
    res.json({
        logs: (0, audit_1.getAuditLogs)(),
    });
});
