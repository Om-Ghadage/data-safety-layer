import { UDSL } from "./index";

UDSL.init({
  baseUrl: "http://localhost:3001",
  apiKey: "test-key-123",
});

async function run() {
  await UDSL.save("doc1", { text: "Hello SDK" });

  const data = await UDSL.get("doc1");

  console.log("DATA:", data);
}

run();