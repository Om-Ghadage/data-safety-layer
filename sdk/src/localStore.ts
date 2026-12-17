const store = new Map<string, any>();

export function saveLocal(key: string, value: any) {
  store.set(key, value);
}

export function getLocal(key: string) {
  return store.get(key);
}

export function getAllLocal() {
  return store;
}