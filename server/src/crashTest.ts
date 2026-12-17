import axios from "axios";

const BASE_URL = "http://localhost:3001";

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  console.log("🧪 CRASH TEST START");

  const write = await axios.post(`${BASE_URL}/data/write`, {
    sessionId: "test",
    key: "doc1",
    value: { text: "CRASH_TEST" }
  });

  console.log("📝 WRITE DONE:", write.data);

  await sleep(1000);

  console.log("💥 NOW KILL SERVER (CTRL + C)");
  await sleep(10000);

  try {
    const res = await axios.get(`${BASE_URL}/data/state/doc1`);

    console.log("📦 RECOVERY RESULT:");
    console.log(res.data);

    if (res.data.state?.text === "CRASH_TEST") {
      console.log("🎉 CRASH RECOVERY SUCCESS!");
    } else {
      console.log("❌ DATA LOST");
    }
  } catch (e: any) {
    console.log("❌ ERROR:", e.message);
  }
}

run();