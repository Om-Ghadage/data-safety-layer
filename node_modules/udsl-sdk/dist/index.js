"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UDSL = void 0;
const sync_1 = require("./sync");
let config;
exports.UDSL = {
    init(cfg) {
        config = cfg;
        sync_1.syncWrite.init(cfg);
    },
    save(key, value) {
        return sync_1.syncWrite.save(key, value);
    },
    get(key) {
        return sync_1.syncGet.get(key);
    },
};
