import { describe, expect, it } from "vitest";
import { fetchPageHtml, PageFetchError, type FetchLike } from "./fetch-page";

const publicResolver = async () => ["93.184.216.34"];

function htmlResponse(body = "<html><title>Hi</title></html>", init: ResponseInit = {}) {
  return new Response(body, {
    status: 200,
    ...init,
    headers: {
      "content-type": "text/html; charset=utf-8",
      ...(init.headers as Record<string, string> | undefined),
    },
  });
}

describe("fetchPageHtml", () => {
  it("returns the HTML, final URL, and status", async () => {
    const fetchImpl: FetchLike = async () => htmlResponse();
    const page = await fetchPageHtml("https://example.com/", {
      fetchImpl,
      resolveHost: publicResolver,
    });

    expect(page.html).toContain("<title>Hi</title>");
    expect(page.statusCode).toBe(200);
    expect(page.finalUrl).toBe("https://example.com/");
  });

  it("revalidates redirects and blocks a redirect to localhost", async () => {
    const fetchImpl: FetchLike = async () =>
      new Response(null, {
        status: 302,
        headers: { location: "http://127.0.0.1/admin" },
      });

    await expect(
      fetchPageHtml("https://example.com/", {
        fetchImpl,
        resolveHost: publicResolver,
      })
    ).rejects.toMatchObject({ name: "UnsafeUrlError" });
  });

  it("stops after the redirect limit", async () => {
    const fetchImpl: FetchLike = async () =>
      new Response(null, {
        status: 302,
        headers: { location: "/next" },
      });

    await expect(
      fetchPageHtml("https://example.com/", {
        fetchImpl,
        resolveHost: publicResolver,
        maxRedirects: 2,
      })
    ).rejects.toMatchObject({ code: "too_many_redirects" });
  });

  it("rejects non-HTML responses", async () => {
    const fetchImpl: FetchLike = async () =>
      new Response("pdf", {
        status: 200,
        headers: { "content-type": "application/pdf" },
      });

    await expect(
      fetchPageHtml("https://example.com/", {
        fetchImpl,
        resolveHost: publicResolver,
      })
    ).rejects.toMatchObject({ code: "unsupported_content" });
  });

  it("rejects a declared content length above the cap", async () => {
    const fetchImpl: FetchLike = async () =>
      new Response("<html></html>", {
        status: 200,
        headers: {
          "content-type": "text/html",
          "content-length": "5000",
        },
      });

    await expect(
      fetchPageHtml("https://example.com/", {
        fetchImpl,
        resolveHost: publicResolver,
        maxBytes: 100,
      })
    ).rejects.toMatchObject({ code: "too_large" });
  });

  it("rejects a streamed body above the cap", async () => {
    const fetchImpl: FetchLike = async () =>
      new Response("x".repeat(500), {
        status: 200,
        headers: { "content-type": "text/html" },
      });

    await expect(
      fetchPageHtml("https://example.com/", {
        fetchImpl,
        resolveHost: publicResolver,
        maxBytes: 100,
      })
    ).rejects.toMatchObject({ code: "too_large" });
  });

  it("maps an aborted request to a timeout", async () => {
    const fetchImpl: FetchLike = async () => {
      throw new DOMException("The operation was aborted.", "TimeoutError");
    };

    await expect(
      fetchPageHtml("https://example.com/", {
        fetchImpl,
        resolveHost: publicResolver,
      })
    ).rejects.toMatchObject({ code: "timeout" });
  });

  it("maps a non-2xx response to an upstream error", async () => {
    const fetchImpl: FetchLike = async () =>
      new Response("not found", {
        status: 404,
        headers: { "content-type": "text/html" },
      });

    await expect(
      fetchPageHtml("https://example.com/", {
        fetchImpl,
        resolveHost: publicResolver,
      })
    ).rejects.toBeInstanceOf(PageFetchError);
  });
});
