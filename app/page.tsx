import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Eye,
  Gauge,
  Globe,
  Link2,
  ListTree,
  PenLine,
  ScanSearch,
  Sparkles,
  Type,
  WandSparkles,
} from "lucide-react";

import HeroScanner from "@/components/HeroScanner";
import { Button } from "@/components/ui/button";
import { SITE_DESCRIPTION } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Validator — SEO title, description & heading checker",
  description: SITE_DESCRIPTION,
  path: "/",
});

const RING_RADIUS = 48;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const RING_OFFSET = RING_CIRCUMFERENCE * (1 - 0.92);

const TICKER_ITEMS = [
  "Title tag length",
  "Meta descriptions",
  "Heading hierarchy",
  "Keyword usage",
  "Canonical links",
  "Body word count",
  "SERP preview",
  "Gemini rewrites",
];

const STEPS = [
  {
    icon: Link2,
    title: "Bring the page",
    description:
      "Drop in any public URL, or start typing a title in the Meta Lab if you're still drafting.",
  },
  {
    icon: Gauge,
    title: "Read the signals",
    description:
      "Get an instant score with exact character counts, keyword usage, heading structure, and a live SERP preview.",
  },
  {
    icon: WandSparkles,
    title: "Ship the rewrite",
    description:
      "Apply one-click AI suggestions for your title and meta description, then publish with confidence.",
  },
];

function HeroAuditPreview() {
  return (
    <div className="relative z-10 mx-auto w-full min-w-0 max-w-[540px] px-3 pb-9 pt-5 sm:px-5 lg:px-0">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/10 sm:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 hidden h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-foreground/10 sm:block"
      />

      <div
        aria-hidden
        className="absolute inset-x-5 bottom-1 top-6 rotate-[2.4deg] rounded-[32px] bg-primary sm:inset-x-4"
      />

      <div className="relative rounded-[28px] border border-foreground/10 bg-card p-4 shadow-soft sm:p-5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex shrink-0 gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning" />
            <span className="h-2.5 w-2.5 rounded-full bg-success" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-border bg-background/70 px-3 py-1.5 font-mono text-[10px] text-muted-foreground">
            <Globe className="h-3 w-3 shrink-0" />
            <span className="truncate">acme.co/journal/search-intent</span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success motion-safe:animate-pulse-soft" />
            Live
          </span>
        </div>

        <div className="mt-5 flex items-center gap-4 rounded-[22px] border border-border bg-background/60 p-4 sm:gap-5">
          <div className="relative flex h-28 w-28 shrink-0 items-center justify-center sm:h-32 sm:w-32">
            <svg
              viewBox="0 0 120 120"
              className="absolute inset-0 h-full w-full -rotate-90"
              role="img"
              aria-label="SEO score 92 out of 100"
            >
              <defs>
                <linearGradient id="hero-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--cat-teal))" />
                </linearGradient>
              </defs>
              <circle
                cx="60"
                cy="60"
                r={RING_RADIUS}
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r={RING_RADIUS}
                fill="none"
                stroke="url(#hero-ring)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_OFFSET}
              />
            </svg>
            <div className="relative text-center">
              <span className="block text-3xl font-extrabold tracking-tight text-foreground sm:text-[2.1rem]">
                92
                <span className="text-base font-bold text-muted-foreground">%</span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                score
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Audit snapshot
            </p>
            <p className="mt-1 text-lg font-extrabold tracking-tight text-foreground">
              Strong signal.
            </p>
            <ul className="mt-3 space-y-1.5 text-xs">
              {[
                ["Title tag", "57 / 60"],
                ["Meta description", "148 / 160"],
                ["Heading structure", "1 × H1"],
              ].map(([label, value]) => (
                <li key={label} className="flex items-center justify-between gap-2">
                  <span className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-success" />
                    <span className="truncate">{label}</span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-bold text-foreground">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 rounded-[22px] border border-border bg-background/60 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              SERP preview
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
              <Sparkles className="h-3 w-3 text-primary" />
              Keyword found ×2
            </span>
          </div>
          <div className="rounded-2xl border border-border bg-card p-3.5 shadow-sm sm:p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-extrabold text-primary-foreground">
                A
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-xs font-semibold text-serp-title">acme.co</p>
                <p className="truncate text-[11px] text-serp-url">
                  https://acme.co › journal › search-intent
                </p>
              </div>
            </div>
            <p className="mt-2.5 text-[17px] font-medium leading-snug text-serp-link sm:text-[19px]">
              Search intent: the complete guide for 2026
            </p>
            <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-serp-text sm:text-[13px]">
              Learn how to read search intent and turn every query into content
              that ranks, converts, and keeps readers coming back.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -right-1 -top-3 z-20 flex rotate-3 items-center gap-2.5 rounded-2xl border border-foreground/10 bg-card px-3.5 py-2.5 shadow-lift motion-safe:animate-float sm:-right-5 sm:-top-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-success/10 text-success">
          <Check className="h-4 w-4" strokeWidth={3} />
        </span>
        <span className="leading-tight">
          <span className="block font-mono text-[11px] font-bold text-foreground">
            57 / 60
          </span>
          <span className="block text-[10px] text-muted-foreground">
            Title in sweet spot
          </span>
        </span>
      </div>

      <div className="absolute -bottom-2 -left-1 z-20 flex -rotate-2 items-center gap-2.5 rounded-2xl bg-foreground px-3.5 py-2.5 text-background shadow-lift motion-safe:animate-float motion-safe:[animation-delay:1.5s] sm:-bottom-4 sm:-left-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-bold">AI rewrite ready</span>
          <span className="block text-[10px] text-background/65">
            Gemini · one click
          </span>
        </span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-80 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 top-24 -z-10 h-80 w-80 rounded-full bg-cat-teal/10 blur-[100px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary/15 blur-[110px]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-24">
          <div className="relative z-10 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-success opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Search visibility, without the guesswork
            </div>

            <h1 className="mt-6 text-balance text-[2.75rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[4.4rem] xl:text-[4.9rem]">
              Make every search result{" "}
              <span className="relative inline-block">
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-[0.04em] -z-10 h-[0.13em] -rotate-1 rounded-full bg-primary"
                />
                work harder.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Paste any URL for an instant audit of your title, meta
              description, headings, and keywords — then let AI rewrite what&apos;s
              holding you back.
            </p>

            <HeroScanner />
          </div>

          <HeroAuditPreview />
        </div>
      </section>

      {/* Capability ticker */}
      <div className="relative border-y border-border bg-card/60 py-4">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
          <div className="flex w-max shrink-0 items-center motion-safe:animate-marquee">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                {TICKER_ITEMS.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="mx-5 inline-flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:mx-7 sm:text-xs"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Toolkit bento */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              The toolkit
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl">
              Everything between your page and page one.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Five sharp tools, one clean workbench. No bloated dashboards — just
            the signals that decide whether someone clicks.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
          {/* URL audit */}
          <Link
            href="/url-check"
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-7 md:col-span-7"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl opacity-70 transition-opacity duration-500 group-hover:opacity-100"
            />
            <div className="relative flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ScanSearch className="h-4 w-4" />
                </span>
                01 / URL audit
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <h3 className="relative mt-6 max-w-md text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Paste a link. Get the whole picture.
            </h3>
            <p className="relative mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              We fetch the live page and check title, meta description,
              canonical, word count, headings, and keyword usage against proven
              limits.
            </p>

            <div className="relative mt-auto pt-7">
              <div className="rounded-2xl border border-border bg-background/80 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[11px] text-muted-foreground">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-extrabold text-primary-foreground">
                      A
                    </span>
                    <span className="truncate">acme.co › journal › search-intent</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    200 OK
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    { label: "Title", value: "57", max: "60" },
                    { label: "Meta", value: "148", max: "160" },
                    { label: "H1 tags", value: "1", max: "✓" },
                  ].map((tile) => (
                    <div
                      key={tile.label}
                      className="rounded-xl border border-border bg-card p-2.5 sm:p-3"
                    >
                      <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        <Type className="h-3.5 w-3.5 text-primary" />
                        {tile.label}
                      </p>
                      <p className="mt-2 font-mono text-sm font-extrabold text-foreground">
                        {tile.value}
                        <span className="ml-1 text-[11px] font-semibold text-muted-foreground/70">
                          / {tile.max}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Link>

          {/* Meta lab */}
          <Link
            href="/manual-check"
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-transparent bg-inverse p-6 text-inverse-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-7 md:col-span-5"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-grid-inverse opacity-50"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full bg-inverse-accent/25 blur-3xl"
            />

            <div className="relative flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-inverse-muted-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-inverse-muted text-inverse-accent">
                  <PenLine className="h-4 w-4" />
                </span>
                02 / Meta lab
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-inverse-foreground text-inverse transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <h3 className="relative mt-6 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Write it right, before you publish.
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed text-inverse-muted-foreground sm:text-base">
              Draft titles and descriptions in a distraction-free editor with
              live character budgets, keyword checks, and a real-time SERP
              preview.
            </p>

            <div className="relative mt-auto pt-7">
              <div className="rounded-2xl border border-inverse-foreground/10 bg-inverse-muted/70 p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-inverse-muted-foreground">Title tag</span>
                  <span className="font-mono text-inverse-accent">57 / 60</span>
                </div>
                <div className="mt-2 rounded-xl border border-inverse-foreground/10 bg-inverse/60 px-3 py-2.5 text-sm font-semibold text-inverse-foreground">
                  Search intent: the complete guide for 2026
                </div>
                <div className="mt-3.5 flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-inverse-muted-foreground">
                    Meta description
                  </span>
                  <span className="font-mono text-inverse-accent">148 / 160</span>
                </div>
                <div className="mt-2 space-y-1.5 rounded-xl border border-inverse-foreground/10 bg-inverse/60 px-3 py-2.5">
                  <div className="h-1.5 w-full rounded-full bg-inverse-foreground/25" />
                  <div className="h-1.5 w-5/6 rounded-full bg-inverse-foreground/20" />
                  <div className="h-1.5 w-1/2 rounded-full bg-inverse-foreground/15" />
                </div>
              </div>
            </div>
          </Link>

          {/* Heading map */}
          <Link
            href="/url-check"
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cat-teal/40 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-7 md:col-span-4"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cat-teal/15 opacity-80 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />

            <div className="relative flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cat-teal/10 text-cat-teal">
                  <ListTree className="h-4 w-4" />
                </span>
                03 / Heading map
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <h3 className="relative mt-6 text-2xl font-extrabold tracking-tight text-foreground sm:text-[1.7rem] sm:leading-tight">
              See the skeleton of your page.
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
              Spot missing H1s, skipped levels, and empty headings before a
              crawler has to guess.
            </p>

            <div className="relative mt-auto pt-7">
              <div className="space-y-2 rounded-2xl border border-cat-teal/20 bg-cat-teal/[0.06] p-3.5">
                {[
                  { tag: "H1", text: "How search engines read a page", indent: "" },
                  { tag: "H2", text: "Crawling & indexing", indent: "ml-4" },
                  { tag: "H3", text: "What gets indexed first", indent: "ml-8" },
                  { tag: "H2", text: "Ranking signals", indent: "ml-4" },
                ].map((row) => (
                  <div
                    key={row.text}
                    className={`flex items-center gap-2 ${row.indent}`}
                  >
                    <span
                      className={
                        row.tag === "H1"
                          ? "shrink-0 rounded-md bg-cat-teal px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-primary-foreground"
                          : "shrink-0 rounded-md bg-cat-teal/10 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-cat-teal"
                      }
                    >
                      {row.tag}
                    </span>
                    <span className="truncate text-xs font-semibold text-foreground">
                      {row.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Link>

          {/* SERP preview */}
          <Link
            href="/url-check"
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-7 md:col-span-4"
          >
            <div className="relative flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cat-teal/10 text-cat-teal">
                  <Eye className="h-4 w-4" />
                </span>
                04 / SERP preview
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <h3 className="relative mt-6 text-2xl font-extrabold tracking-tight sm:text-[1.7rem] sm:leading-tight">
              Preview the snippet before Google does.
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
              Every edit updates a realistic search result, so you know exactly
              what earns the click.
            </p>

            <div className="relative mt-auto pt-7">
              <div className="rounded-2xl border border-border bg-background/80 p-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-extrabold text-primary-foreground">
                    A
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-xs font-semibold text-serp-title">
                      acme.co
                    </p>
                    <p className="truncate text-[11px] text-serp-url">
                      https://acme.co › journal › search-intent
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 text-base font-medium leading-snug text-serp-link">
                  Search intent: the complete guide for 2026
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-serp-text">
                  Learn how to read search intent and turn every query into
                  content that ranks, converts, and keeps readers coming back.
                </p>
              </div>
            </div>
          </Link>

          {/* Gemini co-writer */}
          <Link
            href="/url-check"
            className="group relative flex flex-col overflow-hidden rounded-[28px] border border-transparent bg-primary p-6 text-primary-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:p-7 md:col-span-4"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-[16px] border-primary-foreground/15"
            />

            <div className="relative flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/90">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-foreground/15 text-primary-foreground">
                  <Sparkles className="h-4 w-4" />
                </span>
                05 / Gemini co-writer
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <h3 className="relative mt-6 text-2xl font-extrabold tracking-tight sm:text-[1.7rem] sm:leading-tight">
              A fresh angle, on demand.
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed text-primary-foreground/90">
              Not feeling your title? Generate keyword-aware rewrites and apply
              them with one click.
            </p>

            <div className="relative mt-auto pt-7">
              <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4">
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/90">
                  <Sparkles className="h-3.5 w-3.5" />
                  Gemini suggests
                </div>
                <p className="mt-2.5 text-sm font-bold leading-snug">
                  Search intent: how to read a query and win the click
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-primary-foreground px-3 py-1 text-[11px] font-bold text-primary">
                  <Check className="h-3 w-3" />
                  Apply suggestion
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 md:grid-cols-[0.85fr_1.15fr] md:py-28">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              How it works
            </p>
            <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
              From question mark to page-one ready in three moves.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
              No dashboards to learn, no audits to export. Just open it, check
              it, and ship the stronger version.
            </p>
            <Link
              href="/url-check"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Start with a URL
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ol className="divide-y divide-border">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="group flex gap-4 py-6 first:pt-0 last:pb-0 sm:gap-6"
              >
                <span className="pt-1 font-mono text-sm font-bold text-primary">
                  0{index + 1}
                </span>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-card text-foreground shadow-sm transition-colors duration-300 group-hover:border-transparent group-hover:bg-primary group-hover:text-primary-foreground sm:h-12 sm:w-12">
                  <step.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="relative overflow-hidden rounded-[36px] border border-foreground/10 bg-inverse px-6 py-12 text-inverse-foreground shadow-soft sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-grid-inverse opacity-60"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-inverse-accent/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-cat-teal/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-16 -right-12 hidden h-56 w-56 rounded-full border-[22px] border-inverse-accent/25 lg:block"
          />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-inverse-muted-foreground/25 bg-inverse-muted/70 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-inverse-accent">
                <Sparkles className="h-3.5 w-3.5" />
                Gemini-powered rewrites
              </span>
              <h2 className="mt-6 max-w-2xl text-balance text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-5xl lg:text-[3.5rem]">
                Your next click is waiting in the{" "}
                <span className="text-inverse-accent">snippet.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-inverse-muted-foreground sm:text-lg">
                Audit a page in seconds, fix what&apos;s holding it back, and
                let AI draft the version that earns the click.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                asChild
                size="lg"
                className="group h-14 rounded-2xl bg-primary px-7 text-base font-extrabold text-primary-foreground shadow-[0_18px_40px_-16px_hsl(var(--primary)/0.9)] transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                <Link href="/url-check">
                  Scan your URL
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 rounded-2xl border-inverse-muted-foreground/30 bg-transparent px-7 text-base font-bold text-inverse-foreground shadow-none hover:bg-inverse-muted hover:text-inverse-foreground"
              >
                <Link href="/manual-check">
                  <PenLine className="h-4 w-4" />
                  Open the Meta Lab
                </Link>
              </Button>
              <p className="mt-1 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-inverse-muted-foreground">
                Free to use · No account needed
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
