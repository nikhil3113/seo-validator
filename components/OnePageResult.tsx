import {
  getKeywordUsage,
  SEO_LIMITS,
} from "../lib/helper";
import type { HeadingEntry } from "../lib/helper";

import ToolTipComponent from "./ToolTipComponent";
import HeadingAnalysis from "./HeadingAnalysis";
import {
  AlertCircle,
  AlignLeft,
  Check,
  CheckCircle2,
  Eye,
  FileText,
  Keyboard,
  Layers,
  Link as LinkIcon,
  ListTree,
  Loader2,
  PenLine,
  Search,
  Sparkles,
  TicketCheck,
  TicketX,
  Type,
  WandSparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "./ui/button";
import type { AiSuggestion } from "@/lib/ai-types";
import { cn } from "@/lib/utils";

interface OnePageResultProps {
  title: string;
  description: string;
  canonicalLink?: string;
  bodyWordCount?: number;
  headings?: HeadingEntry[];
  result?: AiSuggestion | null;
  aiError?: string;
  setTitle?: (title: string) => void;
  setDescription?: (description: string) => void;
  keyword?: string | undefined;
  setKeyword?: (keyword: string) => void;
  showForm?: boolean;
  handleGenerate?: () => void | Promise<void>;
  aiContentLoading?: boolean;
  showExtras?: boolean;
  url?: string;
}

type LengthState = "empty" | "short" | "optimal" | "long";

const LENGTH_STYLES: Record<
  LengthState,
  {
    badge: string;
    bar: string;
    pill: string;
    label: string;
    icon: LucideIcon;
  }
> = {
  empty: {
    badge: "border-border bg-muted text-muted-foreground",
    bar: "bg-muted-foreground/25",
    pill: "border-border bg-muted/60 text-muted-foreground",
    label: "Awaiting copy",
    icon: PenLine,
  },
  short: {
    badge: "border-warning/20 bg-warning/10 text-warning",
    bar: "bg-warning",
    pill: "border-warning/20 bg-warning/10 text-warning",
    label: "Too short",
    icon: TicketX,
  },
  optimal: {
    badge: "border-success/20 bg-success/10 text-success",
    bar: "bg-success",
    pill: "border-success/20 bg-success/10 text-success",
    label: "Optimal length",
    icon: TicketCheck,
  },
  long: {
    badge: "border-destructive/20 bg-destructive/10 text-destructive",
    bar: "bg-destructive",
    pill: "border-destructive/20 bg-destructive/10 text-destructive",
    label: "Too long",
    icon: TicketX,
  },
};

function getLengthState(
  length: number,
  limits: { min: number; max: number }
): LengthState {
  if (length === 0) return "empty";
  if (length < limits.min) return "short";
  if (length > limits.max) return "long";
  return "optimal";
}

function getLengthTooltip(
  state: LengthState,
  type: "title" | "description",
  limits: { min: number; max: number }
) {
  const noun = type === "title" ? "Title" : "Description";
  if (state === "short") {
    return `${noun} is shorter than the recommended ${limits.min}–${limits.max} characters.`;
  }
  if (state === "long") {
    return `${noun} is longer than the recommended ${limits.min}–${limits.max} characters and may get cut off.`;
  }
  if (state === "optimal") {
    return `${noun} is within the recommended ${limits.min}–${limits.max} characters.`;
  }
  return `Start typing to measure your ${type}.`;
}

function getSerpLocation(url?: string) {
  if (!url) {
    return { host: "yourwebsite.com", breadcrumb: ["your-page"], initial: "Y" };
  }

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "") || "yourwebsite.com";
    const breadcrumb = parsed.pathname.split("/").filter(Boolean).slice(0, 3);
    return {
      host,
      breadcrumb,
      initial: host.charAt(0).toUpperCase() || "Y",
    };
  } catch {
    return { host: "yourwebsite.com", breadcrumb: ["your-page"], initial: "Y" };
  }
}

function KeywordStatusBadge({
  text,
  keyword,
  type,
}: {
  text: string;
  keyword: string;
  type: "title" | "description";
}) {
  const usage = getKeywordUsage(text, keyword, type);

  if (usage.status === "optimal") {
    return (
      <ToolTipComponent
        text={`Keyword appears ${usage.count} ${
          usage.count === 1 ? "time" : "times"
        } — right in the sweet spot.`}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
          <Keyboard className="h-3.5 w-3.5" />
          Keyword present ({usage.count})
        </span>
      </ToolTipComponent>
    );
  }

  if (usage.status === "overused") {
    return (
      <ToolTipComponent
        text={`Keyword used ${usage.count} times; recommended ${usage.min}–${usage.max}`}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-destructive/20 bg-destructive/10 px-2.5 py-1 text-xs font-semibold text-destructive">
          <Keyboard className="h-3.5 w-3.5" />
          Keyword overused ({usage.count})
        </span>
      </ToolTipComponent>
    );
  }

  return (
    <ToolTipComponent
      text={`Recommended to use ${usage.min}–${usage.max} keyword${
        usage.max === 1 ? "" : "s"
      }`}
    >
      <span className="inline-flex items-center gap-1.5 rounded-full border border-warning/20 bg-warning/10 px-2.5 py-1 text-xs font-semibold text-warning">
        <Keyboard className="h-3.5 w-3.5" />
        Missing keyword
      </span>
    </ToolTipComponent>
  );
}

function SerpPreview({
  title,
  description,
  keyword,
  url,
}: {
  title: string;
  description: string;
  keyword: string;
  url?: string;
}) {
  const location = getSerpLocation(url);
  const query = keyword || title.trim() || "your target keyword";

  return (
    <section className="overflow-hidden rounded-[24px] border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b border-border/70 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cat-teal/10 text-cat-teal">
            <Eye className="h-4 w-4" />
          </span>
          <h3 className="text-sm font-extrabold tracking-tight text-foreground">
            SERP preview
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-success motion-safe:animate-pulse-soft" />
          Live preview
        </span>
      </div>

      <div className="bg-muted/30 px-4 py-5 sm:px-6 sm:py-6">
        <div className="mx-auto max-w-[640px]">
          <div className="mb-4 flex items-center gap-2.5 rounded-full border border-border bg-card px-4 py-2.5 shadow-sm">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="truncate text-sm text-foreground/80">{query}</span>
            <span className="ml-auto hidden shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:inline">
              Search preview
            </span>
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
                {location.initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold text-serp-title">
                  {location.host}
                </p>
                <p className="truncate text-xs text-serp-url">
                  https://{location.host}
                  {location.breadcrumb.length > 0 && (
                    <>
                      {" "}
                      <span className="text-muted-foreground">›</span>{" "}
                      {location.breadcrumb.join(" › ")}
                    </>
                  )}
                </p>
              </div>
            </div>

            <p
              className={cn(
                "mt-3 line-clamp-2 text-[19px] leading-snug sm:text-[20px]",
                title ? "text-serp-link" : "italic text-muted-foreground/70"
              )}
            >
              {title || "Your title tag will appear here"}
            </p>
            <p
              className={cn(
                "mt-1.5 line-clamp-2 text-sm leading-relaxed",
                description
                  ? "text-serp-text"
                  : "italic text-muted-foreground/70"
              )}
            >
              {description ||
                "Write a meta description to see how your page could look in search results."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContentEditor({
  type,
  value,
  showInput,
  onChange,
  keyword,
  limits,
}: {
  type: "title" | "description";
  value: string;
  showInput: boolean;
  onChange?: (value: string) => void;
  keyword: string;
  limits: { min: number; max: number };
}) {
  const isTitle = type === "title";
  const length = value.length;
  const state = getLengthState(length, limits);
  const style = LENGTH_STYLES[state];
  const StatusIcon = style.icon;
  const label = isTitle ? "Title tag" : "Meta description";
  const inputId = isTitle ? "seo-title-input" : "seo-description-input";
  const progress = Math.min(100, (length / limits.max) * 100);
  const Icon = isTitle ? Type : AlignLeft;

  return (
    <div className="rounded-[24px] border border-border bg-card p-5 shadow-sm transition-shadow duration-300 hover:shadow-lift sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",
              isTitle
                ? "bg-primary/10 text-primary"
                : "bg-cat-teal/10 text-cat-teal"
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
          <div>
            <label
              htmlFor={inputId}
              className="text-sm font-extrabold tracking-tight text-foreground"
            >
              {label}
            </label>
            <p className="text-xs text-muted-foreground">
              Aim for {limits.min}–{limits.max} characters
            </p>
          </div>
        </div>

        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-xs font-bold tabular-nums",
            style.badge
          )}
        >
          {length}
          <span className="opacity-60">/ {limits.max}</span>
        </span>
      </div>

      <div className="mt-4">
        {showInput ? (
          isTitle ? (
            <input
              id={inputId}
              value={value}
              placeholder="Enter a compelling title tag"
              onChange={(event) => onChange?.(event.target.value)}
              readOnly={!onChange}
              className="h-12 w-full rounded-xl border border-border bg-background px-3.5 text-[15px] font-semibold text-foreground shadow-sm transition-all placeholder:font-normal placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
            />
          ) : (
            <textarea
              id={inputId}
              value={value}
              placeholder="Write a meta description that earns the click"
              rows={3}
              onChange={(event) => onChange?.(event.target.value)}
              readOnly={!onChange}
              className="min-h-[112px] w-full resize-none rounded-xl border border-border bg-background px-3.5 py-3 text-sm leading-relaxed text-foreground shadow-sm transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
            />
          )
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-dashed border-border bg-muted/40 px-3.5 py-3 text-sm italic text-muted-foreground">
            <AlertCircle className="h-4 w-4 shrink-0 text-warning" />
            {isTitle
              ? "No title tag found on this page."
              : "No meta description found on this page."}
          </div>
        )}
      </div>

      <div className="mt-3.5 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={`${label} character count`}
          aria-valuemin={0}
          aria-valuemax={limits.max}
          aria-valuenow={Math.min(length, limits.max)}
          className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500 ease-out",
              style.bar
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="hidden shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:inline">
          Target {limits.min}–{limits.max}
        </span>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <ToolTipComponent text={getLengthTooltip(state, type, limits)}>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold",
              style.pill
            )}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            {style.label}
          </span>
        </ToolTipComponent>

        {keyword && (
          <KeywordStatusBadge text={value} keyword={keyword} type={type} />
        )}
      </div>
    </div>
  );
}

function PageSignals({
  canonicalLink,
  bodyWordCount,
  headings,
}: {
  canonicalLink?: string;
  bodyWordCount?: number;
  headings?: HeadingEntry[];
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Layers className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-sm font-extrabold tracking-tight text-foreground">
            Page signals
          </h3>
          <p className="text-xs text-muted-foreground">
            What else crawlers read on this page.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="group relative overflow-hidden rounded-[22px] border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary/40">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <LinkIcon className="h-3.5 w-3.5" />
              </span>
              Canonical link
            </span>
            {canonicalLink ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0 text-warning" />
            )}
          </div>
          <p
            className="mt-4 truncate text-sm font-semibold text-foreground"
            title={canonicalLink}
          >
            {canonicalLink ? (
              canonicalLink
            ) : (
              <span className="font-normal italic text-muted-foreground">
                Not set — add a canonical URL
              </span>
            )}
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-[22px] border border-border bg-card p-5 shadow-sm transition-colors hover:border-cat-emerald/40">
          <div className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cat-emerald/10 text-cat-emerald">
                <FileText className="h-3.5 w-3.5" />
              </span>
              Body word count
            </span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
              Content
            </span>
          </div>
          <p className="mt-3.5 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold tracking-tight text-foreground tabular-nums">
              {typeof bodyWordCount === "number"
                ? bodyWordCount.toLocaleString()
                : "N/A"}
            </span>
            {typeof bodyWordCount === "number" && (
              <span className="text-sm font-medium text-muted-foreground">
                words
              </span>
            )}
          </p>
        </div>
      </div>

      {headings && headings.length > 0 && (
        <div className="rounded-[24px] border border-border bg-card p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cat-teal/10 text-cat-teal">
              <ListTree className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-extrabold tracking-tight text-foreground">
                Heading structure
              </h3>
              <p className="text-xs text-muted-foreground">
                How your H1–H6 outline reads to crawlers.
              </p>
            </div>
          </div>
          <HeadingAnalysis headings={headings} />
        </div>
      )}
    </section>
  );
}

function AiPanel({
  result,
  aiError,
  aiContentLoading,
  handleGenerate,
  setTitle,
  setDescription,
}: {
  result?: AiSuggestion | null;
  aiError?: string;
  aiContentLoading?: boolean;
  handleGenerate?: () => void | Promise<void>;
  setTitle?: (title: string) => void;
  setDescription?: (description: string) => void;
}) {
  return (
    <section className="relative overflow-hidden rounded-[26px] border border-transparent bg-inverse p-5 text-inverse-foreground shadow-soft sm:p-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-inverse opacity-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-inverse-accent/25 blur-3xl"
      />

      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-inverse-muted text-inverse-accent ring-1 ring-inverse-foreground/10">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-extrabold tracking-tight text-inverse-foreground">
                Need a sharper snippet?
              </h3>
              <span className="rounded-full border border-inverse-accent/30 bg-inverse-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-inverse-accent">
                Gemini AI
              </span>
            </div>
            <p className="mt-1.5 max-w-md text-sm leading-relaxed text-inverse-muted-foreground">
              Let AI rewrite your title and description around your focus
              keyword — then apply either one with a click.
            </p>
          </div>
        </div>

        <Button
          type="button"
          onClick={() => {
            void handleGenerate?.();
          }}
          disabled={aiContentLoading || !handleGenerate}
          size="lg"
          className="h-12 shrink-0 rounded-full bg-primary px-6 text-sm font-extrabold text-primary-foreground shadow-[0_14px_30px_-14px_hsl(var(--primary)/0.9)] transition-all hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-inverse"
        >
          {aiContentLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <WandSparkles className="h-4 w-4" />
              {result ? "Regenerate with AI" : "Generate with AI"}
            </>
          )}
        </Button>
      </div>

      {aiError && (
        <div
          role="alert"
          className="relative mt-5 flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <div>
            <p className="font-bold text-inverse-foreground">
              AI generation failed
            </p>
            <p className="mt-0.5 leading-relaxed text-inverse-muted-foreground">
              {aiError}
            </p>
          </div>
        </div>
      )}

      {result && (
        <div className="relative mt-6 space-y-3 border-t border-inverse-foreground/10 pt-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-inverse-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-inverse-accent" />
            Fresh suggestions
          </div>

          <div className="rounded-2xl border border-inverse-foreground/10 bg-inverse-muted/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-inverse-accent">
                Suggested title
              </p>
              <span className="rounded-full bg-inverse-foreground/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-inverse-muted-foreground">
                {result.title.length} chars
              </span>
            </div>
            <p className="mt-2 text-base font-bold leading-snug text-inverse-foreground sm:text-lg">
              {result.title}
            </p>
            {setTitle && (
              <Button
                type="button"
                size="sm"
                onClick={() => setTitle(result.title)}
                className="mt-3 h-9 rounded-full bg-inverse-foreground px-4 text-xs font-bold text-inverse shadow-none hover:bg-inverse-foreground/90"
              >
                <Check className="h-3.5 w-3.5" />
                Use this title
              </Button>
            )}
          </div>

          <div className="rounded-2xl border border-inverse-foreground/10 bg-inverse-muted/60 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-inverse-accent">
                Suggested description
              </p>
              <span className="rounded-full bg-inverse-foreground/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-inverse-muted-foreground">
                {result.description.length} chars
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-inverse-foreground/90">
              {result.description}
            </p>
            {setDescription && (
              <Button
                type="button"
                size="sm"
                onClick={() => setDescription(result.description)}
                className="mt-3 h-9 rounded-full bg-inverse-foreground px-4 text-xs font-bold text-inverse shadow-none hover:bg-inverse-foreground/90"
              >
                <Check className="h-3.5 w-3.5" />
                Use this description
              </Button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default function OnePageResult({
  title = "",
  description = "",
  canonicalLink,
  bodyWordCount,
  headings,
  result,
  setTitle,
  setDescription,
  keyword,
  showForm = false,
  showExtras = false,
  url,
  handleGenerate,
  aiContentLoading,
  aiError,
}: OnePageResultProps) {
  const trimmedKeyword = keyword?.trim() ?? "";

  if (!(title || description || showForm)) {
    return null;
  }

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 space-y-6 duration-500">
      <SerpPreview
        title={title}
        description={description}
        keyword={trimmedKeyword}
        url={url}
      />

      <div className="grid grid-cols-1 gap-5">
        <ContentEditor
          type="title"
          value={title}
          showInput={Boolean(title || showForm)}
          onChange={setTitle}
          keyword={trimmedKeyword}
          limits={SEO_LIMITS.title}
        />
        <ContentEditor
          type="description"
          value={description}
          showInput={Boolean(description || showForm)}
          onChange={setDescription}
          keyword={trimmedKeyword}
          limits={SEO_LIMITS.description}
        />
      </div>

      {showExtras && (
        <PageSignals
          canonicalLink={canonicalLink}
          bodyWordCount={bodyWordCount}
          headings={headings}
        />
      )}

      <AiPanel
        result={result}
        aiError={aiError}
        aiContentLoading={aiContentLoading}
        handleGenerate={handleGenerate}
        setTitle={setTitle}
        setDescription={setDescription}
      />
    </div>
  );
}
