import { describe, expect, it } from "vitest";
import { extractPageMetadata } from "./metadata";

const fixture = `<!doctype html>
<html>
  <head>
    <title>  Test Page  </title>
    <meta property="og:description" content="OG description" />
    <meta name="description" content="Fallback description" />
    <link rel="canonical" href="https://example.com/page" />
  </head>
  <body>
    <h1>Hello</h1>
    <h2></h2>
    <p>one two three</p>
  </body>
</html>`;

describe("extractPageMetadata", () => {
  it("extracts title, OG description, canonical, word count, and headings", () => {
    const result = extractPageMetadata(fixture);

    expect(result.title).toBe("Test Page");
    expect(result.description).toBe("OG description");
    expect(result.canonicalLink).toBe("https://example.com/page");
    expect(result.bodyWordCount).toBe(4);
    expect(result.headings).toEqual([
      { tag: "h1", text: "Hello" },
      { tag: "h2", text: "" },
    ]);
    expect(result.headingsTruncated).toBe(false);
  });

  it("returns safe defaults for an empty document", () => {
    const result = extractPageMetadata("");

    expect(result.title).toBe("");
    expect(result.description).toBeUndefined();
    expect(result.canonicalLink).toBeUndefined();
    expect(result.bodyWordCount).toBe(0);
    expect(result.headings).toEqual([]);
  });

  it("caps the number of headings", () => {
    const manyHeadings = `<body>${"<h2>x</h2>".repeat(501)}</body>`;
    const result = extractPageMetadata(manyHeadings);

    expect(result.headings).toHaveLength(500);
    expect(result.headingsTruncated).toBe(true);
  });
});
