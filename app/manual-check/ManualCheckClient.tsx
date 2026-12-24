"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Circle,
  PenLine,
  Search,
  Target,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import OnePageResult from "@/components/OnePageResult";
import { RadialChart } from "@/components/RadialChart";
import ScorePlaceholder from "@/components/ScorePlaceholder";
import WorkbenchIntro from "@/components/WorkbenchIntro";
import { generativeAi } from "@/lib/generativeAi";
import {
  calculateOverallSeoPercentage,
  getKeywordUsage,
  isDescriptionSeoFriendly,
  isTitleSeoFriendly,
  SEO_LIMITS,
} from "@/lib/helper";
import type { AiSuggestion } from "@/lib/ai-types";
import { cn } from "@/lib/utils";

type ChecklistState = "ok" | "warn" | "todo" | "optional";

interface ChecklistItem {
  label: string;
  detail: string;
  value: string;
  state: ChecklistState;
}

const CHECK_STYLES: Record<
  ChecklistState,
  { icon: LucideIcon; iconClass: string; valueClass: string }
> = {
  ok: {
    icon: CheckCircle2,
    iconClass: "text-success",
    valueClass: "text-success",
  },
  warn: {
    icon: AlertTriangle,
    iconClass: "text-warning",
    valueClass: "text-warning",
  },
  todo: {
    icon: Circle,
    iconClass: "text-muted-foreground/50",
    valueClass: "text-muted-foreground",
  },
  optional: {
    icon: Circle,
    iconClass: "text-muted-foreground/40",
    valueClass: "text-muted-foreground",
  },
};

export default function ManualCheckClient() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<AiSuggestion | null>(null);
  const [keyword, setKeyword] = useState("");
  const [aiContentLoading, setAiContentLoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const trimmedKeyword = keyword.trim();
  const seopercentage = calculateOverallSeoPercentage(
    title,
    description,
    trimmedKeyword || undefined
  );
  const hasContent = Boolean(title.trim() || description.trim());

  const titleFriendly = Boolean(isTitleSeoFriendly(title));
  const descriptionFriendly = Boolean(isDescriptionSeoFriendly(description));
  const titleKeywordUsage = trimmedKeyword
    ? getKeywordUsage(title, trimmedKeyword, "title")
    : null;
  const descriptionKeywordUsage = trimmedKeyword
    ? getKeywordUsage(description, trimmedKeyword, "description")
    : null;

  const checklist: ChecklistItem[] = [
    {
      label: "Title length",
      detail: titleFriendly
        ? "Inside the 50–60 character sweet spot."
        : !title
          ? "Waiting for your title."
          : title.length < SEO_LIMITS.title.min
            ? "A little short — add specifics."
            : "A little long — Google may cut it off.",
      value: `${title.length}/${SEO_LIMITS.title.max}`,
      state: !title ? "todo" : titleFriendly ? "ok" : "warn",
    },
    {
      label: "Description length",
      detail: descriptionFriendly
        ? "Inside the 120–160 character sweet spot."
        : !description
          ? "Waiting for your description."
          : description.length < SEO_LIMITS.description.min
            ? "A little short — add the benefit."
            : "A little long — trim the tail.",
      value: `${description.length}/${SEO_LIMITS.description.max}`,
      state: !description ? "todo" : descriptionFriendly ? "ok" : "warn",
    },
    {
      label: "Keyword in title",
      detail: !trimmedKeyword
        ? "Add a focus keyword above."
        : titleKeywordUsage?.status === "optimal"
          ? "Placed in the sweet spot."
          : titleKeywordUsage?.status === "overused"
            ? "Used too often — trim it back."
            : "Mention it once or twice.",
      value: !trimmedKeyword
        ? "Optional"
        : !title
          ? "Waiting"
          : titleKeywordUsage?.status === "optimal"
            ? "Placed"
            : titleKeywordUsage?.status === "overused"
              ? "Too often"
              : "Missing",
      state: !trimmedKeyword
        ? "optional"
        : !title
          ? "todo"
          : titleKeywordUsage?.status === "optimal"
            ? "ok"
            : "warn",
    },
    {
      label: "Keyword in description",
      detail: !trimmedKeyword
        ? "Add a focus keyword above."
        : descriptionKeywordUsage?.status === "optimal"
          ? "Natural placement, right on target."
          : descriptionKeywordUsage?.status === "overused"
            ? "Too many mentions — vary the wording."
            : "Include it naturally, once or twice.",
      value: !trimmedKeyword
        ? "Optional"
        : !description
          ? "Waiting"
          : descriptionKeywordUsage?.status === "optimal"
            ? "Placed"
            : descriptionKeywordUsage?.status === "overused"
              ? "Too often"
              : "Missing",
      state: !trimmedKeyword
        ? "optional"
        : !description
          ? "todo"
          : descriptionKeywordUsage?.status === "optimal"
            ? "ok"
            : "warn",
    },
  ];

  const activeChecks = checklist.filter((item) => item.state !== "optional");
  const completedChecks = activeChecks.filter((item) => item.state === "ok").length;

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
          eyebrow="Pre-publish lab"
          icon={PenLine}
          title={
            <>
              Draft it. Polish it.{" "}
              <span className="relative inline-block">
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-[0.04em] -z-10 h-[0.13em] -rotate-1 rounded-full bg-primary"
                />
                Publish with confidence.
              </span>
            </>
          }
          description="Shape your title tag and meta description before you hit publish. Get live character budgets, keyword feedback, and a realistic SERP preview as you type."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start xl:gap-8">
          <section className="overflow-hidden rounded-[28px] border border-border bg-card shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 px-5 py-5 sm:px-7 sm:py-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <PenLine className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-foreground">
                    Optimization editor
                  </h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Fine-tune your tags and watch the SERP preview respond.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-success motion-safe:animate-pulse-soft" />
                Real-time
              </span>
            </div>

            <div className="px-5 py-6 sm:px-7 sm:py-7">
              <div className="rounded-2xl border border-border bg-muted/40 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="manual-keyword"
                    className="flex items-center gap-2.5 text-sm font-extrabold tracking-tight text-foreground"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Target className="h-4 w-4" />
                    </span>
                    Focus keyword
                  </label>
                  <span className="rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Optional
                  </span>
                </div>
                <div className="relative mt-3.5">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="manual-keyword"
                    value={keyword}
                    placeholder="e.g. Next.js SEO"
                    onChange={(event) => setKeyword(event.target.value)}
                    className="h-12 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm font-medium text-foreground shadow-sm transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
                  />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  Add the phrase you want to rank for. We&apos;ll check placement
                  and density as you type.
                </p>
              </div>

              <div className="my-7 flex items-center gap-3" aria-hidden>
                <div className="h-px flex-1 bg-border/70" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Snippet workspace
                </span>
                <div className="h-px flex-1 bg-border/70" />
              </div>

              <OnePageResult
                title={title}
                description={description}
                setTitle={setTitle}
                setDescription={setDescription}
                keyword={keyword}
                showForm={true}
                aiContentLoading={aiContentLoading}
                result={result}
                aiError={aiError}
                handleGenerate={handleGenerate}
              />
            </div>
          </section>

          <aside className="space-y-5 lg:sticky lg:top-24">
            {hasContent ? (
              <RadialChart
                seoPercentage={seopercentage}
                footerDescription={
                  trimmedKeyword
                    ? "Weighted across title, description, and keyword placement."
                    : "Based on title and description analysis."
                }
              />
            ) : (
              <ScorePlaceholder
                icon={PenLine}
                title="Your score appears here"
                description="Start typing a title or description to see live SEO feedback."
              />
            )}

            <div className="rounded-[24px] border border-border bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Live checklist
                </p>
                <span className="rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[10px] font-bold text-foreground tabular-nums">
                  {completedChecks}/{activeChecks.length}
                </span>
              </div>
              <ul className="mt-4 space-y-3.5">
                {checklist.map((item) => {
                  const style = CHECK_STYLES[item.state];
                  const Icon = style.icon;
                  return (
                    <li key={item.label} className="flex items-start gap-3">
                      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", style.iconClass)} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-bold text-foreground">
                            {item.label}
                          </p>
                          <span
                            className={cn(
                              "shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.08em]",
                              style.valueClass
                            )}
                          >
                            {item.value}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
