"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveLocal = saveLocal;
exports.getLocal = getLocal;
exports.getAllLocal = getAllLocal;
const store = new Map();
function saveLocal(key, value) {
    store.set(key, value);
}
function getLocal(key) {
    return store.get(key);
}
function getAllLocal() {
    return store;
}
