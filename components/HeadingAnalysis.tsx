"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  Info,
  ListTree,
} from "lucide-react";
import type { HeadingEntry, HeadingAnalysisResult } from "@/lib/helper";
import { analyzeHeadings } from "@/lib/helper";
import { cn } from "@/lib/utils";

const TAG_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  h1: Heading1,
  h2: Heading2,
  h3: Heading3,
  h4: Heading4,
  h5: Heading5,
  h6: Heading6,
};

const TAG_COLORS: Record<string, string> = {
  h1: "bg-cat-teal/10 text-cat-teal border-cat-teal/20",
  h2: "bg-primary/10 text-primary border-primary/20",
  h3: "bg-cat-emerald/10 text-cat-emerald border-cat-emerald/20",
  h4: "bg-warning/10 text-warning border-warning/20",
  h5: "bg-cat-orange/10 text-cat-orange border-cat-orange/20",
  h6: "bg-cat-rose/10 text-cat-rose border-cat-rose/20",
};

const TAG_INDENT: Record<string, number> = {
  h1: 0,
  h2: 1,
  h3: 2,
  h4: 3,
  h5: 4,
  h6: 5,
};

interface HeadingAnalysisProps {
  headings: HeadingEntry[];
}

function IssueIcon({ severity }: { severity: string }) {
  if (severity === "error") {
    return <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />;
  }
  if (severity === "warning") {
    return <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" />;
  }
  return <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />;
}

export default function HeadingAnalysis({ headings }: HeadingAnalysisProps) {
  const analysis: HeadingAnalysisResult = analyzeHeadings(headings);

  return (
    <div className="space-y-5">
      {/* Heading Counts */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {(["h1", "h2", "h3", "h4", "h5", "h6"] as const).map((tag) => {
          const Icon = TAG_ICONS[tag];
          const count = analysis.counts[tag] ?? 0;
          return (
            <div
              key={tag}
              className={cn(
                "flex flex-col items-center gap-1 rounded-2xl border p-3 text-center transition-all",
                count > 0
                  ? TAG_COLORS[tag]
                  : "border-border bg-muted/30 text-muted-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-lg font-extrabold leading-none tabular-nums">
                {count}
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] opacity-70">
                {tag}
              </span>
            </div>
          );
        })}
      </div>

      {/* Issues List */}
      <div className="space-y-2">
        {analysis.issues.map((issue, i) => {
          const toneClass =
            issue.severity === "error"
              ? "border-destructive/20 bg-destructive/5"
              : issue.severity === "warning"
                ? "border-warning/20 bg-warning/5"
                : "border-success/20 bg-success/5";

          return (
            <div
              key={`${issue.severity}-${i}-${issue.message}`}
              className={cn(
                "flex items-start gap-3 rounded-2xl border p-3.5 text-sm",
                toneClass
              )}
            >
              <IssueIcon severity={issue.severity} />
              <span className="leading-relaxed text-foreground/85">
                {issue.message}
              </span>
            </div>
          );
        })}
      </div>

      {/* Heading Hierarchy Tree */}
      {headings.length > 0 && (
        <div className="rounded-2xl border border-border bg-muted/40 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h4 className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <ListTree className="h-3.5 w-3.5" />
              Heading hierarchy
            </h4>
            <span className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground">
              {headings.length} {headings.length === 1 ? "heading" : "headings"}
            </span>
          </div>
          <ul className="max-h-80 space-y-1 overflow-y-auto pr-2">
            {headings.map((h, i) => {
              const indent = TAG_INDENT[h.tag] ?? 0;
              return (
                <li
                  key={`${h.tag}-${i}-${h.text.slice(0, 16)}`}
                  className="flex items-start gap-2 py-0.5 text-sm"
                  style={{ paddingLeft: `${indent * 18}px` }}
                >
                  <span
                    className={cn(
                      "mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase",
                      TAG_COLORS[h.tag] ??
                        "border-border bg-muted text-muted-foreground"
                    )}
                  >
                    {h.tag}
                  </span>
                  <span className="break-words leading-snug text-foreground/75">
                    {h.text || (
                      <span className="italic text-muted-foreground/60">
                        empty heading
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
