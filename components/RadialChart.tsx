"use client";

import { useId } from "react";
import { AlertTriangle, Gauge, Minus, TrendingUp } from "lucide-react";

import { cn } from "@/lib/utils";

interface RadialChartProps {
  seoPercentage: number;
  showHeader?: boolean;
  showFooter?: boolean;
  sizeConfig?: boolean;
  footerDescription?: string;
}

const RADIUS = 82;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function getScoreTone(score: number) {
  if (score >= 80) {
    return {
      tag: "Strong",
      message: "Great SEO score — keep it sharp.",
      chip: "border-success/20 bg-success/10 text-success",
      text: "text-success",
      from: "hsl(var(--cat-teal))",
      to: "hsl(var(--success))",
      icon: TrendingUp,
    };
  }

  if (score >= 50) {
    return {
      tag: "Fair",
      message: "Solid foundation, room to grow.",
      chip: "border-warning/20 bg-warning/10 text-warning",
      text: "text-warning",
      from: "hsl(var(--warning))",
      to: "hsl(var(--cat-orange))",
      icon: Minus,
    };
  }

  return {
    tag: "Low",
    message: "Needs attention before you publish.",
    chip: "border-destructive/20 bg-destructive/10 text-destructive",
    text: "text-destructive",
    from: "hsl(var(--cat-rose))",
    to: "hsl(var(--destructive))",
    icon: AlertTriangle,
  };
}

export function RadialChart({
  seoPercentage,
  showHeader = true,
  showFooter = true,
  sizeConfig = false,
  footerDescription,
}: RadialChartProps) {
  const gradientId = `seo-ring-${useId().replace(/:/g, "")}`;
  const clamped = Math.max(0, Math.min(100, Math.round(seoPercentage)));
  const tone = getScoreTone(clamped);
  const ToneIcon = tone.icon;
  const dashOffset = CIRCUMFERENCE * (1 - clamped / 100);

  return (
    <div
      className={cn(
        "flex flex-col rounded-[28px] border border-border bg-card text-card-foreground",
        sizeConfig ? "w-60 border-none shadow-none" : "w-full shadow-soft"
      )}
    >
      {showHeader && (
        <div className="flex items-start justify-between gap-3 p-5 pb-0 sm:p-6 sm:pb-0">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Gauge className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-extrabold tracking-tight text-foreground">
                SEO Score
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Live health check
              </p>
            </div>
          </div>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em]",
              tone.chip
            )}
          >
            <ToneIcon className="h-3 w-3" />
            {tone.tag}
          </span>
        </div>
      )}

      <div className={cn("px-5 sm:px-6", showHeader ? "pt-3" : "pt-5 sm:pt-6")}>
        <div className="relative mx-auto aspect-square w-full max-w-[236px]">
          <svg
            viewBox="0 0 200 200"
            className="h-full w-full"
            role="img"
            aria-label={`SEO score ${clamped} out of 100`}
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={tone.from} />
                <stop offset="100%" stopColor={tone.to} />
              </linearGradient>
            </defs>

            <circle
              cx="100"
              cy="100"
              r="93"
              fill="none"
              stroke="hsl(var(--border))"
              strokeWidth="1.5"
              strokeDasharray="2 7"
            />
            <circle
              cx="100"
              cy="100"
              r={RADIUS}
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="14"
            />
            <circle
              cx="100"
              cy="100"
              r={RADIUS}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 100 100)"
              className="transition-[stroke-dashoffset] duration-700 ease-out"
            />
          </svg>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className="flex items-start justify-center">
              <span className="text-[3.4rem] font-extrabold leading-none tracking-[-0.05em] text-foreground tabular-nums">
                {clamped}
              </span>
              <span className="mt-2 text-lg font-bold text-muted-foreground">%</span>
            </div>
            <span className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              out of 100
            </span>
          </div>
        </div>
      </div>

      {showFooter && (
        <div className="p-5 pt-2 sm:p-6 sm:pt-2">
          <div className="rounded-2xl border border-border bg-muted/40 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-foreground">
              <ToneIcon className={cn("h-4 w-4", tone.text)} />
              {tone.message}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {footerDescription || "Based on title and description analysis"}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
