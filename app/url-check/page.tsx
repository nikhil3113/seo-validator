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

interface UrlCheckPageProps {
  searchParams: Promise<{ url?: string | string[] }>;
}

export default async function Page({ searchParams }: UrlCheckPageProps) {
  const params = await searchParams;
  const initialUrl =
    typeof params.url === "string" ? params.url.trim().slice(0, 2048) : "";

  return (
    <div className="mx-auto">
      <OnePageCheck generativeAi={generativeAi} initialUrl={initialUrl} />
    </div>
  );
}
