import { lookup } from "node:dns/promises";
import ipaddr from "ipaddr.js";

export type UrlGuardErrorCode = "invalid" | "scheme" | "credentials" | "host";

export class UnsafeUrlError extends Error {
  constructor(
    public readonly code: UrlGuardErrorCode,
    message: string
  ) {
    super(message);
    this.name = "UnsafeUrlError";
  }
}

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "metadata",
  "metadata.google.internal",
  "instance-data",
]);

const BLOCKED_SUFFIXES = [".localhost", ".local", ".internal", ".home.arpa"];

export type HostResolver = (hostname: string) => Promise<string[]>;

export const dnsResolver: HostResolver = async (hostname) => {
  const records = await lookup(hostname, { all: true, verbatim: true });
  return records.map((record) => record.address);
};

function normalizeHost(hostname: string): string {
  return hostname
    .toLowerCase()
    .replace(/^\[|\]$/g, "")
    .replace(/\.$/, "");
}

/**
 * True only for globally routable unicast addresses. Everything else —
 * private, loopback, link-local, CGNAT, multicast, reserved, IPv4-mapped
 * private addresses — is rejected.
 */
export function isPublicIp(address: string): boolean {
  if (!ipaddr.isValid(address)) return false;
  const parsed = ipaddr.process(address);
  return parsed.range() === "unicast";
}

/** Synchronous validation of the URL itself (no DNS). */
export function assertSafeUrl(raw: string): URL {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new UnsafeUrlError("invalid", "Enter a valid URL.");
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new UnsafeUrlError("scheme", "Only http and https URLs are supported.");
  }

  if (url.username || url.password) {
    throw new UnsafeUrlError(
      "credentials",
      "URLs containing credentials are not allowed."
    );
  }

  const host = normalizeHost(url.hostname);
  if (!host) {
    throw new UnsafeUrlError("host", "The URL does not contain a hostname.");
  }

  if (
    BLOCKED_HOSTNAMES.has(host) ||
    BLOCKED_SUFFIXES.some((suffix) => host.endsWith(suffix))
  ) {
    throw new UnsafeUrlError("host", "This host is not allowed.");
  }

  if (ipaddr.isValid(host) && !isPublicIp(host)) {
    throw new UnsafeUrlError(
      "host",
      "Private, local, and link-local addresses are not allowed."
    );
  }

  return url;
}

/**
 * DNS validation. Every address the hostname resolves to must be public.
 * Call this again for every redirect hop.
 */
export async function assertResolvedHostIsPublic(
  url: URL,
  resolve: HostResolver = dnsResolver
): Promise<void> {
  const host = normalizeHost(url.hostname);

  if (ipaddr.isValid(host)) {
    if (!isPublicIp(host)) {
      throw new UnsafeUrlError(
        "host",
        "Private, local, and link-local addresses are not allowed."
      );
    }
    return;
  }

  let addresses: string[];
  try {
    addresses = await resolve(host);
  } catch {
    throw new UnsafeUrlError("host", "Could not resolve this host.");
  }

  if (addresses.length === 0) {
    throw new UnsafeUrlError("host", "Could not resolve this host.");
  }

  if (addresses.some((address) => !isPublicIp(address))) {
    throw new UnsafeUrlError(
      "host",
      "This hostname resolves to a private or local address."
    );
  }
}
