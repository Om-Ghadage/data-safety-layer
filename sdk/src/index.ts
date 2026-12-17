import { syncWrite, syncGet } from "./sync";

let config: any;

export const UDSL = {
  init(cfg: { baseUrl: string; apiKey: string }) {
    config = cfg;
    syncWrite.init(cfg);
  },

  save(key: string, value: any) {
    return syncWrite.save(key, value);
  },

  get(key: string) {
    return syncGet.get(key);
  },
};