"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHistory = getHistory;
exports.getVersion = getVersion;
const eventStore_1 = require("./eventStore");
function getHistory(key) {
    const events = (0, eventStore_1.getEvents)(key);
    return events.map((event, index) => ({
        version: index + 1,
        eventId: event.id,
        timestamp: event.timestamp,
        type: event.type,
        data: event.data,
    }));
}
function getVersion(key, version) {
    const events = (0, eventStore_1.getEvents)(key);
    if (version < 1 || version > events.length) {
        return null;
    }
    return events[version - 1];
}
