import type { Metadata } from "next";
import ManualCheckClient from "./ManualCheckClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Manual SEO Check",
  description:
    "Draft and validate meta titles and descriptions before publishing, with live character and keyword feedback.",
  path: "/manual-check",
});

export default function Page() {
  return <ManualCheckClient />;
}
