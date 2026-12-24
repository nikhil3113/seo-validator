import Link from "next/link";
import { ArrowUpRight, ScanSearch } from "lucide-react";

const FOOTER_LINKS = [
  { href: "/url-check", label: "URL audit" },
  { href: "/manual-check", label: "Meta lab" },
  { href: "/", label: "Home" },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/70 bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ScanSearch className="h-4 w-4" strokeWidth={2.4} />
            </span>
            <div>
              <p className="text-sm font-extrabold tracking-tight text-foreground">
                SEO Validator
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Built for the click
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 SEO Validator. All signal, no noise.</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
            URL audits · SERP previews · Gemini rewrites
          </p>
        </div>
      </div>
    </footer>
  );
}
