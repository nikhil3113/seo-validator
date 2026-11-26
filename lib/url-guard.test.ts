import { describe, expect, it } from "vitest";
import {
  assertResolvedHostIsPublic,
  assertSafeUrl,
  isPublicIp,
  UnsafeUrlError,
} from "./url-guard";

const blockedUrls = [
  "http://localhost/",
  "http://localhost:3000/admin",
  "http://127.0.0.1/",
  "http://127.1.2.3/",
  "http://10.0.0.1/",
  "http://172.16.0.1/",
  "http://192.168.0.1/",
  "http://169.254.169.254/latest/meta-data/",
  "http://100.64.0.1/",
  "http://0.0.0.0/",
  "http://[::1]/",
  "http://[fe80::1]/",
  "http://[fc00::1]/",
  "http://metadata.google.internal/",
  "http://foo.local/",
  "http://foo.internal/",
  "https://user:pass@example.com/",
  "ftp://example.com/",
  "javascript:alert(1)",
  "file:///etc/passwd",
];

const allowedUrls = [
  "https://example.com/",
  "http://example.com/",
  "https://sub.example.com/path?q=1#section",
  "http://93.184.216.34/",
  "http://example.com./",
];

describe("assertSafeUrl", () => {
  it.each(blockedUrls)("rejects %s", (url) => {
    expect(() => assertSafeUrl(url)).toThrow(UnsafeUrlError);
  });

  it.each(allowedUrls)("accepts %s", (url) => {
    expect(() => assertSafeUrl(url)).not.toThrow();
  });
});

describe("isPublicIp", () => {
  it.each(["8.8.8.8", "1.1.1.1", "2606:4700:4700::1111"])(
    "accepts public address %s",
    (address) => {
      expect(isPublicIp(address)).toBe(true);
    }
  );

  it.each([
    "10.0.0.1",
    "127.0.0.1",
    "169.254.169.254",
    "192.168.1.1",
    "::1",
    "fe80::1",
    "fc00::1",
    "::ffff:127.0.0.1",
    "not-an-ip",
  ])("rejects %s", (address) => {
    expect(isPublicIp(address)).toBe(false);
  });
});

describe("assertResolvedHostIsPublic", () => {
  it("rejects a public hostname that resolves to a private address", async () => {
    await expect(
      assertResolvedHostIsPublic(new URL("https://example.com/"), async () => [
        "10.0.0.5",
      ])
    ).rejects.toBeInstanceOf(UnsafeUrlError);
  });

  it("accepts a public hostname that resolves to public addresses", async () => {
    await expect(
      assertResolvedHostIsPublic(new URL("https://example.com/"), async () => [
        "93.184.216.34",
      ])
    ).resolves.toBeUndefined();
  });

  it("catches decimal and hex IPv4 forms after DNS resolution", async () => {
    await expect(
      assertResolvedHostIsPublic(new URL("http://2130706433/"), async () => [
        "127.0.0.1",
      ])
    ).rejects.toBeInstanceOf(UnsafeUrlError);
  });
});
