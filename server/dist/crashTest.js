"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const BASE_URL = "http://localhost:3001";
function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
}
async function run() {
    console.log("🧪 CRASH TEST START");
    const write = await axios_1.default.post(`${BASE_URL}/data/write`, {
        sessionId: "test",
        key: "doc1",
        value: { text: "CRASH_TEST" }
    });
    console.log("📝 WRITE DONE:", write.data);
    await sleep(1000);
    console.log("💥 NOW KILL SERVER (CTRL + C)");
    await sleep(10000);
    try {
        const res = await axios_1.default.get(`${BASE_URL}/data/state/doc1`);
        console.log("📦 RECOVERY RESULT:");
        console.log(res.data);
        if (res.data.state?.text === "CRASH_TEST") {
            console.log("🎉 CRASH RECOVERY SUCCESS!");
        }
        else {
            console.log("❌ DATA LOST");
        }
    }
    catch (e) {
        console.log("❌ ERROR:", e.message);
    }
}
run();
