import type { Metadata } from "next";
import OnePageCheck from "@/components/OnePageCheck";
import { generativeAi } from "@/lib/generativeAi";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "URL SEO Checker",
  description:
    "Analyze any public URL for title tag, meta description, canonical link, word count, and heading structure.",
  path: "/url-check",
});

export default async function Page() {
  return (
    <div className="mx-auto ">
      <OnePageCheck generativeAi={generativeAi} />
    </div>
  );
}
