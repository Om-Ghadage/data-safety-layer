import { getAllLocal } from "./localStore";
import { Client } from "./client";

export async function recover(client: Client) {
  const localData = getAllLocal();

  for (const [key, value] of localData.entries()) {
    await client.request("/data/write", {
      method: "POST",
      body: JSON.stringify({ key, value }),
    });
  }
}