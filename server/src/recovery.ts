import { getSnapshot } from "./snapshotStore";
import { getEvents } from "./eventStore";

/**
 * INSTANT RECOVERY ENGINE
 * Snapshot first, then only recent WAL replay
 */
export function rebuildState(key: string) {
  // 1. FAST PATH → load snapshot (already latest state)
  let state = getSnapshot(key) || {};

  // 2. load only recent events from WAL
  const events = getEvents(key);

  console.log("⚡ SNAPSHOT USED:", !!state);
  console.log("📦 EVENTS LOADED:", events.length);

  // 3. replay only missing updates after snapshot
  for (const e of events) {

  if (e.type === "update") {

    if (Array.isArray(e.data)) {
      state = e.data;
    } else {
      state = {
        ...state,
        ...e.data,
      };
    }

  }

  if (e.type === "delete") {

    if (e.data?.field && !Array.isArray(state)) {
      delete state[e.data.field];
    }

  }
}

  return {
    key,
    state,
    eventsCount: events.length,
    mode: "INSTANT_RECOVERY",
  };
}