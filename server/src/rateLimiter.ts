const requests = new Map<
  string,
  {
    count: number;
    resetTime: number;
  }
>();

const LIMIT = 100; // requests
const WINDOW = 60 * 1000; // 1 minute

export function checkRateLimit(tenantId: string) {
  const now = Date.now();

  let record = requests.get(tenantId);

  if (!record) {
    record = {
      count: 0,
      resetTime: now + WINDOW,
    };

    requests.set(tenantId, record);
  }

  if (now > record.resetTime) {
    record.count = 0;
    record.resetTime = now + WINDOW;
  }

  record.count++;

  return {
    allowed: record.count <= LIMIT,
    remaining: Math.max(0, LIMIT - record.count),
    resetTime: record.resetTime,
  };
}