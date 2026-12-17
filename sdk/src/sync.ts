import { Client } from "./client";
import { saveLocal, getLocal } from "./localStore";

let client: Client;

export const syncWrite = {
  init(config: { baseUrl: string; apiKey: string }) {
    client = new Client(config.baseUrl, config.apiKey);
  },

  async save(key: string, value: any) {
    try {
      const res = await client.request("/data/write", {
        method: "POST",
        body: JSON.stringify({ key, value }),
      });

      return res;
    } catch (err) {
      // fallback to local storage
      saveLocal(key, value);
      return { offline: true };
    }
  },
};

export const syncGet = {
  async get(key: string) {
    try {
      return await client.request(`/data/state/${key}`);
    } catch {
      return getLocal(key);
    }
  },
};