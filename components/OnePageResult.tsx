import {
  getKeywordUsage,
  isDescriptionSeoFriendly,
  isTitleSeoFriendly,
  SEO_LIMITS,
} from "../lib/helper";
import type { HeadingEntry } from "../lib/helper";

import ToolTipComponent from "./ToolTipComponent";
import HeadingAnalysis from "./HeadingAnalysis";
import { Keyboard, TicketCheck, TicketX, Sparkles, Globe, Link as LinkIcon, FileText, Heading, AlertCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import type { AiSuggestion } from "@/lib/ai-types";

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
      <div className="flex items-center gap-1 text-success font-medium">
        <Keyboard className="w-4 h-4" /> Keyword present ({usage.count})
      </div>
    );
  }

  if (usage.status === "overused") {
    return (
      <ToolTipComponent
        text={`Keyword used ${usage.count} times; recommended ${usage.min}-${usage.max}`}
      >
        <div className="flex items-center gap-1 text-destructive font-medium">
          <Keyboard className="w-4 h-4" /> Keyword overused ({usage.count})
        </div>
      </ToolTipComponent>
    );
  }

  return (
    <ToolTipComponent
      text={`Recommended to use ${usage.min}-${usage.max} keyword${
        usage.max === 1 ? "" : "s"
      }`}
    >
      <div className="flex items-center gap-1 text-warning font-medium">
        <Keyboard className="w-4 h-4" /> Missing keyword
      </div>
    </ToolTipComponent>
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
  const recommendedTitleLength = SEO_LIMITS.title;
  const recommendedDescriptionLength = SEO_LIMITS.description;

  const titleLength = title?.length || 0;
  const descriptionLength = description?.length || 0;

  const getProgressColor = (length: number, max: number, min: number) => {
    if (length === 0) return "bg-muted-foreground/20";
    if (length < min) return "bg-warning";
    if (length > max) return "bg-destructive";
    return "bg-success";
  };

  const getTitleProgressWidth = () => Math.min((titleLength / 70) * 100, 100);
  const getDescProgressWidth = () => Math.min((descriptionLength / 170) * 100, 100);

  return (
    <div className="w-full">
      {(title || description || showForm) && (
        <div className="mt-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

          {/* SERP Preview */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-sm transition-all hover:shadow-md">
            <div className="max-w-[600px]">
              <div className="flex items-center gap-2 text-[14px] text-serp-title mb-1">
                <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center border border-border">
                  <Globe className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-normal truncate max-w-[280px] md:max-w-full">  {url
                    ? url.replace(/^https?:\/\/(www\.)?/, "")
                    : "Your Website"}</span>
                  <span className="text-[12px] text-serp-url truncate max-w-[280px] md:max-w-full">
                    {url ? url : "https://example.com "} <span className="text-muted-foreground">›</span> your-page
                  </span>
                </div>
              </div>
              <div className="text-[20px] leading-[1.3] text-serp-link hover:underline cursor-pointer mb-1 truncate">
                {title || "Please enter a title to see the preview"}
              </div>
              <div className="text-[14px] leading-[1.58] text-serp-text line-clamp-2">
                {description || "Please enter a meta description to see how it will appear in search engine results."}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {/* Title Section */}
            <div className="space-y-3 bg-muted/50 p-5 rounded-xl border border-border relative shadow-sm">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-foreground">Title Tag</h3>
                <div className={`text-xs font-bold px-2 py-1 rounded-md ${titleLength > recommendedTitleLength.max || (titleLength > 0 && titleLength < recommendedTitleLength.min)
                  ? 'bg-destructive/10 text-destructive'
                  : titleLength === 0
                    ? 'bg-muted text-muted-foreground'
                    : 'bg-success/10 text-success'
                  }`}>
                  {titleLength} / {recommendedTitleLength.max}
                </div>
              </div>

              {title || showForm ? (
                <input
                  value={title}
                  placeholder="Enter Title"
                  onChange={(e) => setTitle && setTitle(e.target.value)}
                  className="w-full p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm font-medium text-foreground"
                />
              ) : (
                <div className="p-3 bg-muted rounded-lg text-muted-foreground">No title found</div>
              )}

              <div className="h-2 w-full bg-muted-foreground/20 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${getProgressColor(titleLength, recommendedTitleLength.max, recommendedTitleLength.min)}`}
                  style={{ width: `${getTitleProgressWidth()}%` }}
                />
              </div>

              <div className="flex flex-wrap gap-2 items-center text-sm text-muted-foreground pt-1">
                {!isTitleSeoFriendly(title) ? (
                  titleLength > recommendedTitleLength.max ? (
                    <ToolTipComponent text="Title character is greater than Recommended limit">
                      <div className="flex items-center gap-1 text-destructive font-medium"><TicketX className="w-4 h-4" /> Too long</div>
                    </ToolTipComponent>
                  ) : (
                    <ToolTipComponent text="Title character is less than Recommended limit">
                      <div className="flex items-center gap-1 text-warning font-medium"><TicketX className="w-4 h-4" /> Too short</div>
                    </ToolTipComponent>
                  )
                ) : (
                  <ToolTipComponent text="Title is SEO friendly">
                    <div className="flex items-center gap-1 text-success font-medium"><TicketCheck className="w-4 h-4" /> Optimal length</div>
                  </ToolTipComponent>
                )}

                {keyword && (
                  <>
                    <span className="text-border px-1">|</span>
                    <KeywordStatusBadge text={title} keyword={keyword} type="title" />
                  </>
                )}
              </div>
            </div>

            {/* Description Section */}
            <div className="space-y-3 bg-muted/50 p-5 rounded-xl border border-border relative shadow-sm">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-foreground">Meta Description</h3>
                <div className={`text-xs font-bold px-2 py-1 rounded-md ${descriptionLength > recommendedDescriptionLength.max || (descriptionLength > 0 && descriptionLength < recommendedDescriptionLength.min)
                  ? 'bg-destructive/10 text-destructive'
                  : descriptionLength === 0
                    ? 'bg-muted text-muted-foreground'
                    : 'bg-success/10 text-success'
                  }`}>
                  {descriptionLength} / {recommendedDescriptionLength.max}
                </div>
              </div>

              {description || showForm ? (
                <textarea
                  value={description}
                  placeholder="Enter Description"
                  rows={3}
                  onChange={(e) => setDescription && setDescription(e.target.value)}
                  className="w-full p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm resize-none text-foreground"
                />
              ) : (
                <div className="p-3 bg-muted rounded-lg text-muted-foreground">No description found</div>
              )}

              <div className="h-2 w-full bg-muted-foreground/20 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${getProgressColor(descriptionLength, recommendedDescriptionLength.max, recommendedDescriptionLength.min)}`}
                  style={{ width: `${getDescProgressWidth()}%` }}
                />
              </div>

              <div className="flex flex-wrap gap-2 items-center text-sm text-muted-foreground pt-1">
                {!isDescriptionSeoFriendly(description) ? (
                  descriptionLength > recommendedDescriptionLength.max ? (
                    <ToolTipComponent text="Description character is greater than Recommended limit">
                      <div className="flex items-center gap-1 text-destructive font-medium"><TicketX className="w-4 h-4" /> Too long</div>
                    </ToolTipComponent>
                  ) : (
                    <ToolTipComponent text="Description character is less than Recommended limit">
                      <div className="flex items-center gap-1 text-warning font-medium"><TicketX className="w-4 h-4" /> Too short</div>
                    </ToolTipComponent>
                  )
                ) : (
                  <ToolTipComponent text="Description is SEO friendly">
                    <div className="flex items-center gap-1 text-success font-medium"><TicketCheck className="w-4 h-4" /> Optimal length</div>
                  </ToolTipComponent>
                )}

                {keyword && (
                  <>
                    <span className="text-border px-1">|</span>
                    <KeywordStatusBadge
                      text={description}
                      keyword={keyword}
                      type="description"
                    />
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Extras (Canonical & Word Count) */}
          {showExtras && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              <div className="flex flex-col items-start bg-primary/5 border border-primary/20 rounded-xl p-4 shadow-sm relative overflow-hidden group hover:border-primary/40 transition-colors">
                <div className="absolute top-0 right-0 p-3 opacity-10 dark:opacity-20 group-hover:scale-110 transition-transform">
                  <LinkIcon className="w-12 h-12 text-primary" />
                </div>
                <h3 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2 relative z-10">
                  <LinkIcon className="w-4 h-4" />
                  Canonical Link
                </h3>
                <p className="text-foreground text-sm font-medium truncate w-full relative z-10" title={canonicalLink}>
                  {canonicalLink ? (
                    canonicalLink
                  ) : (
                    <span className="italic text-muted-foreground">Not found or not set</span>
                  )}
                </p>
              </div>

              <div className="flex flex-col items-start bg-cat-emerald/5 border border-cat-emerald/20 rounded-xl p-4 shadow-sm relative overflow-hidden group hover:border-cat-emerald/40 transition-colors">
                <div className="absolute top-0 right-0 p-3 opacity-10 dark:opacity-20 group-hover:scale-110 transition-transform">
                  <FileText className="w-12 h-12 text-cat-emerald" />
                </div>
                <h3 className="text-sm font-semibold text-cat-emerald mb-2 flex items-center gap-2 relative z-10">
                  <FileText className="w-4 h-4" />
                  Body Word Count
                </h3>
                <p className="text-foreground text-2xl font-bold relative z-10">
                  {typeof bodyWordCount === "number" ? (
                    bodyWordCount.toLocaleString()
                  ) : (
                    <span className="italic text-muted-foreground text-sm font-medium">N/A</span>
                  )}
                  {typeof bodyWordCount === "number" && <span className="text-sm font-medium text-muted-foreground ml-1">words</span>}
                </p>
              </div>
            </div>
          )}

          {/* Heading Analysis */}
          {showExtras && headings && headings.length > 0 && (
            <div className="flex flex-col items-start bg-primary/5 border border-primary/20 rounded-xl p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2">
                <Heading className="w-4 h-4" />
                Heading Structure Analysis
              </h3>
              <HeadingAnalysis headings={headings} />
            </div>
          )}

          {/* Generate Button & AI Result */}
          <div className="mt-8 space-y-6">
            <Button
              onClick={() => {
                void handleGenerate?.();
              }}
              disabled={aiContentLoading || !handleGenerate}
              size="lg"
              className="w-full h-14 bg-foreground hover:bg-foreground/90 text-background font-bold rounded-xl transition duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              {aiContentLoading ? (
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary animate-pulse" />
                  Generating AI Magic...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-warning dark:text-primary" />
                  Optimize with Gemini AI
                </div>
              )}
            </Button>

            {aiError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>AI generation failed</AlertTitle>
                <AlertDescription>{aiError}</AlertDescription>
              </Alert>
            )}

            {result && (
              <div className="relative p-6 bg-inverse rounded-2xl border border-inverse-muted shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-cat-teal"></div>
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-32 h-32 bg-cat-teal/20 rounded-full blur-2xl pointer-events-none"></div>

                <h3 className="text-lg font-bold text-inverse-foreground flex items-center gap-2 mb-5">
                  <Sparkles className="w-5 h-5 text-warning" />
                  AI Generated Suggestions
                </h3>

                <div className="space-y-4 relative z-10">
                  <div className="bg-inverse-muted/50 p-4 rounded-xl border border-inverse-muted/50 shadow-inner">
                    <p className="text-xs font-bold text-inverse-accent uppercase tracking-wider mb-2">Suggested Title</p>
                    <p className="text-inverse-foreground font-medium text-lg leading-snug">
                      {result.title}
                    </p>
                    {setTitle && (
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        className="mt-3"
                        onClick={() => setTitle(result.title)}
                      >
                        Use this title
                      </Button>
                    )}
                  </div>

                  <div className="bg-inverse-muted/50 p-4 rounded-xl border border-inverse-muted/50 shadow-inner">
                    <p className="text-xs font-bold text-inverse-accent uppercase tracking-wider mb-2">Suggested Description</p>
                    <p className="text-inverse-muted-foreground leading-relaxed">
                      {result.description}
                    </p>
                    {setDescription && (
                      <Button
                        type="button"
                        size="sm"
                        variant="secondary"
                        className="mt-3"
                        onClick={() => setDescription(result.description)}
                      >
                        Use this description
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
