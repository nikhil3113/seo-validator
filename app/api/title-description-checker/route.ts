import { NextRequest, NextResponse } from "next/server";
import { fetchPageHtml, PageFetchError } from "@/lib/fetch-page";
import { extractPageMetadata } from "@/lib/metadata";
import { UnsafeUrlError } from "@/lib/url-guard";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON body" }, { status: 400 });
  }

  const url =
    typeof body === "object" && body !== null && "url" in body
      ? (body as { url?: unknown }).url
      : undefined;

  if (typeof url !== "string" || url.trim() === "") {
    return NextResponse.json(
      { message: "Invalid URL provided" },
      { status: 400 }
    );
  }

  try {
    const page = await fetchPageHtml(url.trim());
    return NextResponse.json(extractPageMetadata(page.html), { status: 200 });
  } catch (error) {
    if (error instanceof UnsafeUrlError) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    if (error instanceof PageFetchError) {
      const status =
        error.code === "timeout"
          ? 504
          : error.code === "too_large"
            ? 413
            : error.code === "unsupported_content"
              ? 422
              : 502;

      return NextResponse.json({ message: error.message }, { status });
    }

    console.error(
      "URL check failed:",
      error instanceof Error ? error.message : "unknown error"
    );
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
