"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, Link2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

function normalizeUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const hasProtocol = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed);
  const candidate = hasProtocol ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return null;
    }
    if (!parsed.hostname.includes(".")) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export default function HeroScanner() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalized = normalizeUrl(url);

    if (!normalized) {
      setError("Enter a full page URL, like https://example.com/page");
      return;
    }

    setError("");
    router.push(`/url-check?url=${encodeURIComponent(normalized)}`);
  };

  return (
    <div className="mt-8 max-w-xl">
      <form onSubmit={handleSubmit} noValidate>
        <div
          className={cn(
            "flex flex-col gap-2 rounded-[22px] border-2 bg-card p-2 shadow-lift transition-all duration-200 sm:flex-row sm:items-center",
            error
              ? "border-destructive/60"
              : "border-border focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10"
          )}
        >
          <div className="flex flex-1 items-center gap-2.5 px-3">
            <Link2 className="h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              value={url}
              onChange={(event) => {
                setUrl(event.target.value);
                if (error) setError("");
              }}
              placeholder="https://your-site.com/page"
              aria-label="Page URL to audit"
              aria-invalid={Boolean(error)}
              inputMode="url"
              autoComplete="url"
              spellCheck={false}
              className="h-12 w-full bg-transparent text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground/70 sm:text-base"
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="group h-12 shrink-0 rounded-2xl bg-foreground px-5 text-sm font-bold text-background shadow-none transition-all hover:bg-foreground/90 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Audit this page
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>

        {error ? (
          <p
            role="alert"
            className="mt-3 text-sm font-semibold text-destructive"
          >
            {error}
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              No signup
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              Live SERP preview
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              AI rewrites included
            </span>
          </div>
        )}
      </form>

      <p className="mt-5 text-sm text-muted-foreground">
        Prefer to write from scratch?{" "}
        <Link
          href="/manual-check"
          className="group inline-flex items-center gap-1 font-bold text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Open the Meta Lab
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </p>
    </div>
  );
}
