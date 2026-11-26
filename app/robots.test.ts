import { describe, expect, it } from "vitest";
import robots from "./robots";
import { SITE_URL } from "@/lib/site";

describe("robots", () => {
  it("allows public pages and points at the sitemap", () => {
    const result = robots();

    expect(result.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    expect(result.rules).toMatchObject([
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/signin", "/signup"],
      },
    ]);
  });
});
