import * as cheerio from "cheerio";
import type { HeadingEntry } from "./helper";

export interface ExtractedPageMetadata {
  title: string;
  description: string | undefined;
  canonicalLink: string | undefined;
  bodyWordCount: number;
  headings: HeadingEntry[];
  headingsTruncated: boolean;
}

const MAX_HEADINGS = 500;

export function extractPageMetadata(html: string): ExtractedPageMetadata {
  const $ = cheerio.load(html);

  const title = $("title").text().trim();
  const description =
    $('meta[property="og:description"]').attr("content") ||
    $('meta[name="description"]').attr("content") ||
    undefined;
  const canonicalLink =
    $('link[rel="canonical"]').attr("href") || undefined;

  const bodyText = $("body").text().replace(/\s+/g, " ").trim();
  const bodyWordCount = bodyText
    ? bodyText.split(" ").filter((word) => word.length > 0).length
    : 0;

  const headings: HeadingEntry[] = [];
  let headingsTruncated = false;

  $("h1, h2, h3, h4, h5, h6").each((_, element) => {
    if (headings.length >= MAX_HEADINGS) {
      headingsTruncated = true;
      return false;
    }

    const tag = ((($(element).prop("tagName") as string) ?? "").toLowerCase());
    if (!tag) return;

    headings.push({ tag, text: $(element).text().trim() });
  });

  return {
    title,
    description,
    canonicalLink,
    bodyWordCount,
    headings,
    headingsTruncated,
  };
}
