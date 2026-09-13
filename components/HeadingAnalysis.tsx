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
  if (severity === "error") return <AlertTriangle className="w-4 h-4 text-destructive shrink-0" />;
  if (severity === "warning") return <Info className="w-4 h-4 text-warning shrink-0" />;
  return <CheckCircle2 className="w-4 h-4 text-success shrink-0" />;
}

export default function HeadingAnalysis({ headings }: HeadingAnalysisProps) {
  const analysis: HeadingAnalysisResult = analyzeHeadings(headings);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Heading Counts */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {(["h1", "h2", "h3", "h4", "h5", "h6"] as const).map((tag) => {
          const Icon = TAG_ICONS[tag];
          const count = analysis.counts[tag] ?? 0;
          return (
            <div
              key={tag}
              className={cn(
                "flex flex-col items-center gap-1 p-3 rounded-xl border text-center transition-all",
                TAG_COLORS[tag]
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-lg font-bold leading-none">{count}</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider opacity-70">
                {tag}
              </span>
            </div>
          );
        })}
      </div>

      {/* Issues List */}
      <div className="space-y-2">
        {analysis.issues.map((issue, i) => {
          const bgClass =
            issue.severity === "error"
              ? "bg-destructive/5 border-destructive/20"
              : issue.severity === "warning"
                ? "bg-warning/5 border-warning/20"
                : "bg-success/5 border-success/20";

          return (
            <div
              key={i}
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg border text-sm",
                bgClass
              )}
            >
              <IssueIcon severity={issue.severity} />
              <span className="text-muted-foreground leading-relaxed">
                {issue.message}
              </span>
            </div>
          );
        })}
      </div>

      {/* Heading Hierarchy Tree */}
      {headings.length > 0 && (
        <div className="bg-muted/50 border border-border rounded-xl p-4">
          <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
            <ListTree className="w-3.5 h-3.5" />
            Heading Hierarchy
          </h4>
          <ul className="space-y-0.5">
            {headings.map((h, i) => {
              const indent = TAG_INDENT[h.tag] ?? 0;
              return (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm"
                  style={{ paddingLeft: `${indent * 20}px` }}
                >
                  <span
                    className={cn(
                      "shrink-0 mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase border",
                      TAG_COLORS[h.tag]
                    )}
                  >
                    {h.tag}
                  </span>
                  <span className="text-muted-foreground break-all leading-snug">
                    {h.text || <span className="italic text-muted-foreground/60">empty heading</span>}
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
