import { Activity, Loader2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ScorePlaceholderProps {
  title: string;
  description: string;
  loading?: boolean;
  icon?: LucideIcon;
}

export default function ScorePlaceholder({
  title,
  description,
  loading = false,
  icon: Icon = Activity,
}: ScorePlaceholderProps) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-border bg-card p-6 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          SEO score
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <span
            className={
              loading
                ? "h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse-soft"
                : "h-1.5 w-1.5 rounded-full bg-muted-foreground/50"
            }
          />
          {loading ? "Scanning" : "Waiting"}
        </span>
      </div>

      <div className="relative mx-auto my-5 flex h-48 w-48 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-dashed border-border" />
        <div className="absolute inset-[22px] rounded-full border border-border/80" />
        <div className="absolute inset-[42px] rounded-full border border-border/60 bg-muted/30" />

        {loading && (
          <div className="absolute inset-0 motion-safe:animate-radar">
            <div className="absolute left-1/2 top-0 h-1/2 w-px origin-bottom bg-gradient-to-t from-primary to-transparent" />
          </div>
        )}

        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
        <span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-cat-emerald ring-2 ring-cat-emerald/30" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-cat-teal" />
        <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cat-orange" />

        <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-border bg-card shadow-inner">
          {loading ? (
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
          ) : (
            <Icon className="h-7 w-7 text-muted-foreground" />
          )}
        </div>
      </div>

      <div className="text-center">
        <p className="text-lg font-bold text-foreground">{title}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}
