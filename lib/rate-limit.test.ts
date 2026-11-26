import { describe, expect, it } from "vitest";
import { consume } from "./rate-limit";

describe("consume", () => {
  it("allows up to the capacity and then blocks", () => {
    const key = "capacity-test";
    expect(consume(key, { capacity: 2, refillPerMinute: 60, now: 0 }).allowed).toBe(true);
    expect(consume(key, { capacity: 2, refillPerMinute: 60, now: 0 }).allowed).toBe(true);

    const blocked = consume(key, { capacity: 2, refillPerMinute: 60, now: 0 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("refills over time", () => {
    const key = "refill-test";
    consume(key, { capacity: 1, refillPerMinute: 60, now: 0 });
    expect(consume(key, { capacity: 1, refillPerMinute: 60, now: 0 }).allowed).toBe(false);
    expect(consume(key, { capacity: 1, refillPerMinute: 60, now: 1_000 }).allowed).toBe(true);
  });

  it("isolates keys", () => {
    consume("key-a", { capacity: 1, refillPerMinute: 60, now: 0 });
    expect(consume("key-b", { capacity: 1, refillPerMinute: 60, now: 0 }).allowed).toBe(true);
  });
});
