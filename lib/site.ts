export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "SEO Validator";

export const SITE_DESCRIPTION =
  "Check meta titles, descriptions, headings, and page signals for any URL — or draft SEO metadata before you publish.";
