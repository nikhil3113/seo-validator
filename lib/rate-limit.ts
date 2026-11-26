export interface RateLimitOptions {
  capacity: number;
  refillPerMinute: number;
  now?: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface Bucket {
  tokens: number;
  updatedAt: number;
}

const buckets = new Map<string, Bucket>();
const MAX_BUCKETS = 10_000;

/**
 * In-memory token bucket. Best-effort only: it is per server instance and
 * resets on deploy. Use a shared store (Redis/Upstash) for a hard guarantee
 * across instances.
 */
export function consume(
  key: string,
  options: RateLimitOptions
): RateLimitResult {
  const now = options.now ?? Date.now();
  const refillPerMs = options.refillPerMinute / 60_000;
  const existing = buckets.get(key);
  const bucket: Bucket = existing
    ? { ...existing }
    : { tokens: options.capacity, updatedAt: now };

  const elapsed = Math.max(0, now - bucket.updatedAt);
  bucket.tokens = Math.min(
    options.capacity,
    bucket.tokens + elapsed * refillPerMs
  );
  bucket.updatedAt = now;

  let allowed = false;
  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;
    allowed = true;
  }

  buckets.set(key, bucket);

  if (buckets.size > MAX_BUCKETS) {
    const entries = [...buckets.entries()].sort(
      (a, b) => a[1].updatedAt - b[1].updatedAt
    );
    for (const [oldKey] of entries.slice(0, Math.ceil(entries.length / 2))) {
      buckets.delete(oldKey);
    }
  }

  const retryAfterSeconds = allowed
    ? 0
    : Math.max(1, Math.ceil((1 - bucket.tokens) / refillPerMs / 1000));

  return {
    allowed,
    remaining: Math.floor(bucket.tokens),
    retryAfterSeconds,
  };
}
