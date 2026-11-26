import { describe, expect, it } from "vitest";
import { buildPageMetadata, buildRootMetadata } from "./seo";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

describe("buildRootMetadata", () => {
  it("sets a metadata base, title template, and canonical root", () => {
    const metadata = buildRootMetadata();

    expect(String(metadata.metadataBase)).toBe(`${SITE_URL}/`);
    expect(metadata.title).toMatchObject({
      template: `%s | ${SITE_NAME}`,
    });
    expect(metadata.description).toBe(SITE_DESCRIPTION);
    expect(metadata.alternates?.canonical).toBe("/");
  });

  it("adds an OpenGraph image", () => {
    const metadata = buildRootMetadata();
    const images = metadata.openGraph?.images;

    expect(Array.isArray(images)).toBe(true);
    expect(images).toContainEqual(
      expect.objectContaining({ url: "/opengraph-image" })
    );
  });
});

describe("buildPageMetadata", () => {
  it("sets a page title, description, and canonical path", () => {
    const metadata = buildPageMetadata({
      title: "URL SEO Checker",
      description: "Analyze a live URL.",
      path: "/url-check",
    });

    expect(metadata.title).toBe("URL SEO Checker");
    expect(metadata.description).toBe("Analyze a live URL.");
    expect(metadata.alternates?.canonical).toBe("/url-check");
    expect(metadata.openGraph?.siteName).toBe(SITE_NAME);
    expect(metadata.openGraph).toMatchObject({ type: "website" });
  });
});
