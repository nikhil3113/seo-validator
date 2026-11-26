import {
  assertResolvedHostIsPublic,
  assertSafeUrl,
  dnsResolver,
  type HostResolver,
} from "./url-guard";

export type PageFetchErrorCode =
  | "timeout"
  | "too_large"
  | "unsupported_content"
  | "upstream"
  | "too_many_redirects";

export class PageFetchError extends Error {
  constructor(
    public readonly code: PageFetchErrorCode,
    message: string
  ) {
    super(message);
    this.name = "PageFetchError";
  }
}

export type FetchLike = (input: URL, init: RequestInit) => Promise<Response>;

export interface FetchPageOptions {
  timeoutMs?: number;
  maxBytes?: number;
  maxRedirects?: number;
  fetchImpl?: FetchLike;
  resolveHost?: HostResolver;
}

export interface FetchedPage {
  html: string;
  finalUrl: string;
  statusCode: number;
  contentType: string;
}

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_MAX_BYTES = 2_000_000;
const DEFAULT_MAX_REDIRECTS = 5;

export async function fetchPageHtml(
  rawUrl: string,
  options: FetchPageOptions = {}
): Promise<FetchedPage> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_BYTES;
  const maxRedirects = options.maxRedirects ?? DEFAULT_MAX_REDIRECTS;
  const fetchImpl: FetchLike =
    options.fetchImpl ?? ((input, init) => fetch(input, init));
  const resolveHost = options.resolveHost ?? dnsResolver;

  const deadline = Date.now() + timeoutMs;
  let current = assertSafeUrl(rawUrl);

  for (let redirects = 0; redirects <= maxRedirects; redirects++) {
    await assertResolvedHostIsPublic(current, resolveHost);

    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      throw new PageFetchError("timeout", "The page took too long to respond.");
    }

    let response: Response;
    try {
      response = await fetchImpl(current, {
        redirect: "manual",
        credentials: "omit",
        cache: "no-store",
        signal: AbortSignal.timeout(remaining),
        headers: {
          accept: "text/html,application/xhtml+xml",
          "user-agent": "SeoValidatorBot/1.0 (metadata audit)",
        },
      });
    } catch (error) {
      if (
        error instanceof Error &&
        (error.name === "TimeoutError" || error.name === "AbortError")
      ) {
        throw new PageFetchError("timeout", "The page took too long to respond.");
      }
      throw new PageFetchError("upstream", "Could not reach the URL.");
    }

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      if (!location) {
        throw new PageFetchError(
          "upstream",
          "The URL returned a redirect without a destination."
        );
      }
      if (redirects === maxRedirects) {
        throw new PageFetchError(
          "too_many_redirects",
          "The URL redirected too many times."
        );
      }
      current = assertSafeUrl(new URL(location, current).toString());
      continue;
    }

    if (!response.ok) {
      throw new PageFetchError(
        "upstream",
        `The URL returned HTTP ${response.status}.`
      );
    }

    const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
    if (
      !contentType.includes("text/html") &&
      !contentType.includes("application/xhtml+xml")
    ) {
      throw new PageFetchError(
        "unsupported_content",
        "The URL did not return an HTML page."
      );
    }

    const declaredLength = Number(response.headers.get("content-length") ?? "0");
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      throw new PageFetchError(
        "too_large",
        "The page is too large to analyze."
      );
    }

    const reader = response.body?.getReader();
    if (!reader) {
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.byteLength > maxBytes) {
        throw new PageFetchError(
          "too_large",
          "The page is too large to analyze."
        );
      }
      return {
        html: buffer.toString("utf8"),
        finalUrl: current.toString(),
        statusCode: response.status,
        contentType,
      };
    }

    const chunks: Buffer[] = [];
    let received = 0;

    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;

      received += value.byteLength;
      if (received > maxBytes) {
        await reader.cancel().catch(() => undefined);
        throw new PageFetchError(
          "too_large",
          "The page is too large to analyze."
        );
      }
      chunks.push(Buffer.from(value));
    }

    return {
      html: Buffer.concat(chunks).toString("utf8"),
      finalUrl: current.toString(),
      statusCode: response.status,
      contentType,
    };
  }

  throw new PageFetchError(
    "too_many_redirects",
    "The URL redirected too many times."
  );
}
