import { getEvents } from "./eventStore";

export function getHistory(key: string) {
  const events = getEvents(key);

  return events.map((event: any, index: number) => ({
    version: index + 1,
    eventId: event.id,
    timestamp: event.timestamp,
    type: event.type,
    data: event.data,
  }));
}

export function getVersion(key: string, version: number) {
  const events = getEvents(key);

  if (version < 1 || version > events.length) {
    return null;
  }

  return events[version - 1];
}