import fs from "fs";
import path from "path";

const API_KEYS_FILE = path.join(process.cwd(), "apiKeys.json");

export function validateApiKey(apiKey: string) {
  if (!fs.existsSync(API_KEYS_FILE)) {
    return null;
  }

  const keys = JSON.parse(
    fs.readFileSync(API_KEYS_FILE, "utf8")
  );

  return keys[apiKey] || null;
}