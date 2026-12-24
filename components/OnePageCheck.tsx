"use client";

import type { AiResult, AiSuggestion } from "@/lib/ai-types";
import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import {
  Activity,
  AlertCircle,
  AlignLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  KeyRound,
  ListTree,
  Loader2,
  PenLine,
  ScanSearch,
  Type,
} from "lucide-react";

import { Form } from "./ui/form";
import FormFields from "./FormFields";
import { Button } from "./ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { calculateOverallSeoPercentage, analyzeHeadings } from "@/lib/helper";
import type { HeadingEntry } from "@/lib/helper";
import { RadialChart } from "./RadialChart";
import OnePageResult from "./OnePageResult";
import ScorePlaceholder from "./ScorePlaceholder";
import WorkbenchIntro from "./WorkbenchIntro";

interface OnePageCheckProps {
  generativeAi: (
    titleAI: string,
    descriptionAI: string,
    keywordAI?: string
  ) => Promise<AiResult>;
  initialUrl?: string;
}

const formSchema = z.object({
  url: z.string().url({ message: "Enter a valid URL, including https://" }),
  keyword: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const SIGNALS = [
  {
    icon: Type,
    label: "Title tag",
    detail: "50–60 character sweet spot",
    tone: "bg-primary/10 text-primary",
  },
  {
    icon: AlignLeft,
    label: "Meta description",
    detail: "120–160 characters with keyword",
    tone: "bg-cat-teal/10 text-cat-teal",
  },
  {
    icon: ListTree,
    label: "Heading structure",
    detail: "One H1, no skipped levels",
    tone: "bg-warning/10 text-warning",
  },
  {
    icon: KeyRound,
    label: "Keyword usage",
    detail: "Placement and density check",
    tone: "bg-cat-orange/10 text-cat-orange",
  },
];

export default function OnePageCheck({
  generativeAi,
  initialUrl = "",
}: OnePageCheckProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [canonicalLink, setCanonicalLink] = useState("");
  const [bodyWordCount, setBodyWordCount] = useState(0);
  const [headings, setHeadings] = useState<HeadingEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiContentLoading, setAiContentLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AiSuggestion | null>(null);
  const [aiError, setAiError] = useState("");
  const [hasScanned, setHasScanned] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: initialUrl,
      keyword: "",
    },
  });

  const keyword = useWatch({ control: form.control, name: "keyword" }) ?? "";
  const url = useWatch({ control: form.control, name: "url" }) ?? "";

  const headingAnalysis = useMemo(
    () => (headings.length > 0 ? analyzeHeadings(headings) : null),
    [headings]
  );

  const runAudit = useCallback(async (urlValue: string) => {
    try {
      setLoading(true);
      setError("");
      setHasScanned(false);
      setResult(null);
      setAiError("");

      const response = await fetch("/api/title-description-checker", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: urlValue }),
      });

      const data = (await response.json()) as {
        message?: string;
        title?: string;
        description?: string;
        canonicalLink?: string;
        bodyWordCount?: number;
        headings?: HeadingEntry[];
      };

      if (!response.ok) {
        throw new Error(data.message ?? "Failed to fetch the URL");
      }

      setTitle(data.title ?? "");
      setDescription(data.description ?? "");
      setCanonicalLink(data.canonicalLink ?? "");
      setBodyWordCount(data.bodyWordCount ?? 0);
      setHeadings(data.headings ?? []);
      setHasScanned(true);
    } catch (err) {
      console.error(err);
      const message =
        err instanceof Error &&
        err.message &&
        !/failed to fetch/i.test(err.message)
          ? err.message
          : "We couldn't reach that page. Check the URL and try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const candidate = initialUrl.trim();
    if (!candidate) return;

    form.setValue("url", candidate, { shouldValidate: true });
    if (!formSchema.safeParse({ url: candidate, keyword: "" }).success) {
      return;
    }

    // Defer so the initial paint settles before the request kicks off.
    const timer = window.setTimeout(() => {
      void runAudit(candidate);
    }, 50);

    return () => window.clearTimeout(timer);
  }, [form, initialUrl, runAudit]);

  const onSubmit = async (values: FormValues) => {
    await runAudit(values.url);
  };

  const seopercentage = calculateOverallSeoPercentage(
    title,
    description,
    keyword || undefined,
    headingAnalysis?.score
  );

  const handleGenerate = async () => {
    setAiContentLoading(true);
    setAiError("");

    try {
      const response = await generativeAi(title, description, keyword);

      if (response.ok) {
        setResult(response.suggestion);
      } else {
        setResult(null);
        setAiError(response.error);
      }
    } catch {
      setResult(null);
      setAiError("Could not reach the AI service. Please try again.");
    } finally {
      setAiContentLoading(false);
    }
  };

  return (
    <div className="relative isolate">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/15 blur-[110px]" />
        <div className="absolute -left-24 top-1/2 h-80 w-80 rounded-full bg-cat-teal/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14 md:pb-28">
        <WorkbenchIntro
          eyebrow="Live URL scanner"
          icon={ScanSearch}
          title={
            <>
              Audit any page&apos;s{" "}
              <span className="relative inline-block">
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-[0.04em] -z-10 h-[0.13em] -rotate-1 rounded-full bg-primary"
                />
                search signals.
              </span>
            </>
          }
          description="Paste a live URL and get an instant breakdown of its title tag, meta description, headings, keyword usage, and more — with AI rewrites when you need them."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start xl:gap-8">
          <section className="overflow-hidden rounded-[28px] border border-border bg-card shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 px-5 py-5 sm:px-7 sm:py-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <ScanSearch className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                    Run a URL audit
                  </h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Extract and evaluate SEO metadata straight from a live page.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-success motion-safe:animate-pulse-soft" />
                Live fetch
              </span>
            </div>

            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr]">
                    <FormFields
                      name="url"
                      control={form.control}
                      label="Website URL"
                      placeholder="https://example.com/your-page"
                      icon={Globe2}
                      autocomplete="url"
                    />
                    <FormFields
                      name="keyword"
                      control={form.control}
                      label="Target keyword (optional)"
                      placeholder="e.g. Next.js SEO"
                      icon={KeyRound}
                    />
                  </div>

                  <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                      We only fetch public pages — private and local addresses
                      are blocked for safety.
                    </p>
                    <Button
                      type="submit"
                      disabled={loading}
                      size="lg"
                      className="group h-12 shrink-0 rounded-2xl bg-primary px-6 text-sm font-extrabold text-primary-foreground shadow-[0_14px_30px_-14px_hsl(var(--primary))] transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:hover:translate-y-0"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Scanning page...
                        </>
                      ) : (
                        <>
                          Run audit
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </Form>

              {error && (
                <Alert
                  variant="destructive"
                  className="mt-5 rounded-2xl border-destructive/25 bg-destructive/5 p-4"
                >
                  <AlertCircle className="h-4 w-4 text-destructive" />
                  <AlertTitle className="font-bold text-destructive">
                    Analysis failed
                  </AlertTitle>
                  <AlertDescription className="text-destructive/90">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              {hasScanned && (
                <div className="mt-8 border-t border-border/70 pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-success/10 text-success">
                        <CheckCircle2 className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-extrabold tracking-tight text-foreground">
                          Audit results
                        </h3>
                        <p
                          className="max-w-[260px] truncate text-sm text-muted-foreground sm:max-w-md"
                          title={url}
                        >
                          {url}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success/10 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-success">
                      <span className="h-1.5 w-1.5 rounded-full bg-success" />
                      Page scanned
                    </span>
                  </div>

                  <div className="mt-6">
                    <OnePageResult
                      title={title}
                      description={description}
                      canonicalLink={canonicalLink}
                      bodyWordCount={bodyWordCount}
                      headings={headings}
                      result={result}
                      aiError={aiError}
                      setTitle={setTitle}
                      setDescription={setDescription}
                      keyword={keyword || undefined}
                      handleGenerate={handleGenerate}
                      aiContentLoading={aiContentLoading}
                      showForm={true}
                      showExtras={true}
                      url={url}
                    />
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-border bg-muted/40 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-sm ring-1 ring-border">
                    <PenLine className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-extrabold tracking-tight text-foreground">
                      No live URL yet?
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      Draft and polish your metadata in the Meta Lab.
                    </p>
                  </div>
                </div>
                <Link
                  href="/manual-check"
                  className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-foreground shadow-sm transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Open Meta Lab
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </section>

          <aside className="space-y-5 lg:sticky lg:top-24">
            {hasScanned ? (
              <RadialChart
                seoPercentage={seopercentage}
                footerDescription={
                  headings.length > 0
                    ? "Weighted across title, description, keyword usage, and headings."
                    : keyword.trim()
                      ? "Weighted across title, description, and keyword usage."
                      : "Based on title and description analysis."
                }
              />
            ) : (
              <ScorePlaceholder
                loading={loading}
                icon={Activity}
                title={loading ? "Reading the page..." : "Awaiting a URL"}
                description={
                  loading
                    ? "Fetching metadata, parsing headings, and checking keyword usage."
                    : "Enter a URL and run the audit to see your SEO score."
                }
              />
            )}

            <div className="rounded-[24px] border border-border bg-card/70 p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                What gets checked
              </p>
              <ul className="mt-4 space-y-3.5">
                {SIGNALS.map((signal) => (
                  <li key={signal.label} className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${signal.tone}`}
                    >
                      <signal.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-foreground">
                        {signal.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {signal.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
