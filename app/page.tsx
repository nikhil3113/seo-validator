import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle2, Zap, Search, Globe } from "lucide-react";
import { SITE_DESCRIPTION } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO Validator — SEO title, description & heading checker",
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-hidden selection:bg-primary/10 selection:text-primary">


      <main className="flex-grow">
        <div className="container mx-auto px-4 relative">
          <div className="pt-32 pb-20 md:pt-40 md:pb-32 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-sm font-medium mb-8 animate-fade-in-up">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Make your site fully crawlable for better indexing
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 text-foreground drop-shadow-sm">
              Master Your <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-cat-teal">
                SEO Performance
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-xl text-muted-foreground mb-10 leading-relaxed">
              The all-in-one validator to analyze, optimize, and dominate search
              rankings. Real-time insights for{" "}
              <span className="text-primary font-semibold">
                developers
              </span>{" "}
              and{" "}
              <span className="text-cat-teal font-semibold">
                Seo Masters
              </span>
              .
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/url-check" passHref>
                <Button
                  size="lg"
                  className="rounded-full h-12 px-8 text-base bg-foreground text-background hover:bg-foreground/90 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  Start Analyzing <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/manual-check" passHref>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full h-12 px-8 text-base border-border hover:bg-muted backdrop-blur-sm"
                >
                  Manual Check
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 space-y-32 mb-32">
          <div className="group relative">
            <div className="absolute -inset-y-6 -inset-x-4 bg-muted/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative flex flex-col md:flex-row items-center gap-16">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-sm bg-card">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-cat-teal/10 pointer-events-none mix-blend-overlay" />
                  <div className="w-full aspect-[4/3] bg-muted rounded-xl p-4 md:p-6 flex flex-col gap-4 transform transition-transform duration-700 group-hover:scale-105 shadow-inner border border-border">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-destructive"></div>
                      <div className="w-3 h-3 rounded-full bg-warning"></div>
                      <div className="w-3 h-3 rounded-full bg-success"></div>
                      <div className="ml-4 flex-1 h-6 bg-background rounded-md border border-border flex items-center px-2">
                        <div className="w-3 h-3 text-muted-foreground mr-2"><Search className="w-3 h-3" /></div>
                        <div className="h-1.5 w-1/2 bg-muted-foreground/30 rounded"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 flex-1">
                      <div className="col-span-2 bg-card rounded-lg p-4 border border-border flex flex-col justify-center items-center gap-3 shadow-sm">
                        <div className="text-5xl font-extrabold text-success tracking-tighter">98<span className="text-3xl">%</span></div>
                        <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                          <div className="h-full w-[98%] bg-success rounded-full"></div>
                        </div>
                        <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">SEO Score</div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border border-border flex flex-col gap-3 shadow-sm">
                        <div className="h-2 w-16 bg-primary/20 rounded"></div>
                        <div className="h-4 w-3/4 bg-muted-foreground/20 rounded"></div>
                        <div className="flex gap-1 mt-auto">
                          <div className="h-2 w-2 rounded-full bg-success"></div>
                          <div className="h-2 w-2 rounded-full bg-muted-foreground/20"></div>
                        </div>
                      </div>
                      <div className="bg-card rounded-lg p-4 border border-border flex flex-col gap-3 shadow-sm">
                        <div className="h-2 w-20 bg-cat-teal/20 rounded"></div>
                        <div className="h-4 w-full bg-muted-foreground/20 rounded"></div>
                        <div className="h-4 w-1/2 bg-muted-foreground/20 rounded"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-primary/10 text-primary">
                  <Search className="h-6 w-6" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Instant URL Analysis
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Stop guessing. Paste any URL and get a comprehensive breakdown
                  of title tags, meta descriptions, and keyword density. Our
                  percentage-based scoring system tells you exactly what to fix.
                </p>
                <ul className="space-y-3">
                  {[
                    "Live meta-tag validation",
                    "Keyword density visualization",
                    "Status code verification",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-muted-foreground"
                    >
                      <CheckCircle2 className="h-5 w-5 text-success" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="relative flex flex-col md:flex-row-reverse items-center gap-16">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-sm bg-card">
                  <div className="absolute inset-0 bg-gradient-to-bl from-cat-orange/10 to-cat-pink/10 pointer-events-none mix-blend-overlay" />
                  <div className="w-full aspect-[4/3] bg-muted rounded-xl p-4 md:p-6 flex flex-col gap-3 transform transition-transform duration-700 group-hover:scale-105 shadow-inner border border-border overflow-hidden">
                    <div className="flex justify-between items-center mb-2">
                      <div className="h-6 w-32 bg-muted-foreground/20 rounded-md"></div>
                      <div className="flex gap-2">
                        <div className="h-6 w-16 bg-primary/20 rounded-md"></div>
                        <div className="h-6 w-20 bg-cat-orange/20 rounded-md"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-2 px-3 py-3 bg-muted rounded-t-lg">
                      <div className="col-span-1 h-3 w-4 bg-muted-foreground/30 rounded"></div>
                      <div className="col-span-6 h-3 w-20 bg-muted-foreground/30 rounded"></div>
                      <div className="col-span-2 h-3 w-10 bg-muted-foreground/30 rounded"></div>
                      <div className="col-span-3 h-3 w-16 bg-muted-foreground/30 rounded"></div>
                    </div>

                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={`bulk-${i}`} className="grid grid-cols-12 gap-2 px-3 py-3 bg-card border border-border rounded-lg items-center shadow-sm">
                        <div className="col-span-1 flex items-center justify-start">
                          <div className={`h-4 w-4 rounded-full ${i === 2 ? 'bg-warning' : i === 4 ? 'bg-destructive' : 'bg-success'}`}></div>
                        </div>
                        <div className="col-span-6"><div className="h-2.5 w-3/4 bg-muted-foreground/20 rounded"></div></div>
                        <div className="col-span-2"><div className="h-5 w-10 bg-muted rounded-full flex items-center justify-center"><div className="h-1.5 w-5 bg-muted-foreground/30 rounded"></div></div></div>
                        <div className="col-span-3 flex gap-1 items-center">
                          <div className="h-1.5 w-1/3 bg-primary rounded-l-full"></div>
                          <div className={`h-1.5 w-1/3 ${i === 4 ? 'bg-muted-foreground/20' : 'bg-cat-orange'}`}></div>
                          <div className={`h-1.5 w-1/3 ${i === 2 || i === 4 ? 'bg-muted-foreground/20' : 'bg-success'} rounded-r-full`}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-cat-orange/10 text-cat-orange">
                  <Zap className="h-6 w-6" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Bulk Power Processing
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Managing a large site? Validate dozens of URLs simultaneously.
                  Perfect for agencies and enterprise migrations where speed and
                  accuracy are non-negotiable.
                </p>
                <Link href="/url-check" passHref>
                  <Button
                    variant="ghost"
                    className="group text-cat-orange hover:text-cat-orange/80 pl-0 hover:bg-transparent"
                  >
                    Try Bulk Check{" "}
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute -inset-y-6 -inset-x-4 bg-muted/50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative flex flex-col md:flex-row items-center gap-16">
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden border border-border shadow-sm bg-card">
                  <div className="absolute inset-0 bg-gradient-to-tr from-success/10 to-cat-teal/10 pointer-events-none mix-blend-overlay" />
                  <div className="w-full aspect-[4/3] bg-muted rounded-xl p-4 md:p-6 flex flex-col gap-6 transform transition-transform duration-700 group-hover:scale-105 shadow-inner border border-border relative overflow-hidden">
                    <div className="space-y-5 w-full md:w-3/4 z-10">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="h-3 w-16 bg-muted-foreground/30 rounded"></div>
                          <div className="h-4 w-14 bg-success/10 rounded text-[10px] text-success flex items-center justify-center font-bold">55 / 60</div>
                        </div>
                        <div className="h-10 w-full bg-card border border-border rounded-md p-3 flex items-center shadow-sm">
                          <div className="h-2.5 w-3/4 bg-muted-foreground/60 rounded"></div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="h-3 w-24 bg-muted-foreground/30 rounded"></div>
                          <div className="h-4 w-16 bg-warning/10 rounded text-[10px] text-warning flex items-center justify-center font-bold">150 / 160</div>
                        </div>
                        <div className="h-20 w-full bg-card border border-border rounded-md p-3 flex flex-col gap-3 shadow-sm">
                          <div className="h-2.5 w-full bg-muted-foreground/50 rounded"></div>
                          <div className="h-2.5 w-5/6 bg-muted-foreground/50 rounded"></div>
                          <div className="h-2.5 w-1/2 bg-muted-foreground/50 rounded"></div>
                        </div>
                      </div>
                    </div>

                    <div className="absolute right-[-5%] bottom-[-5%] w-[85%] bg-card rounded-xl p-5 border border-border shadow-2xl transform rotate-[-3deg] transition-transform duration-500 group-hover:rotate-[-1deg]">
                      <div className="text-xs text-muted-foreground mb-2 flex items-center gap-2 font-medium">
                        <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center"><Globe className="w-3 h-3 text-muted-foreground" /></div>
                        https://example.com <span className="text-muted-foreground">&rsaquo;</span> my-awesome-page
                      </div>
                      <div className="text-primary text-xl font-medium hover:underline mb-2 w-full truncate">
                        This is a Perfect SEO Title Tag - Example
                      </div>
                      <div className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        Learn how to optimize your website with the best tools available. Improve your search engine rankings and dominate your niche with our advanced validator.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-cat-teal/10 text-cat-teal">
                  <span className="text-xl">✍️</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Pre-Publish Validation
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Drafting new content? Validate your SEO strategy before you
                  even hit publish. Manually input titles and descriptions to
                  ensure they meet search engine standards.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 mb-32">
          <div className="relative rounded-3xl overflow-hidden bg-card px-6 py-20 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-2xl border border-border transition-colors duration-300">
            {/* Soft background glows for light mode & dark mode */}
            <div className="absolute top-0 left-0 -translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-cat-teal/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-cat-pink/10 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>

            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border shadow-sm transition-all hover:shadow-md">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary to-cat-teal">
                  Powered by Gemini
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
                Supercharge with <br className="sm:hidden" />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-cat-teal drop-shadow-sm">
                  AI Insights
                </span>
              </h2>

              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Don&apos;t just validate—optimize. Let our AI generate
                high-converting title tags and meta descriptions tailored to
                your specific keywords.
              </p>

              <div className="pt-4">
                <Link href={"/url-check"} prefetch={true}>
                  <Button
                    size="lg"
                    className="rounded-full h-14 px-10 text-lg bg-foreground text-background hover:bg-foreground/90 dark:border-background/10 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group border border-transparent"
                  >
                    <Sparkles className="mr-2 h-5 w-5 text-warning dark:text-primary group-hover:animate-pulse" />
                    Unlock AI Analysis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
