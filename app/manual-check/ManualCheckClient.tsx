"use client";

import OnePageResult from "@/components/OnePageResult";
import { RadialChart } from "@/components/RadialChart";
import { Keyboard, PenTool } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { generativeAi } from "@/lib/generativeAi";
import { calculateOverallSeoPercentage } from "@/lib/helper";
import type { AiSuggestion } from "@/lib/ai-types";
import { useState } from "react";

export default function ManualCheckClient() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<AiSuggestion | null>(null);
  const [keyword, setKeyword] = useState("");
  const [aiContentLoading, setAiContentLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  
  const seopercentage = keyword 
    ? calculateOverallSeoPercentage(title, description, keyword)
    : calculateOverallSeoPercentage(title, description);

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
    <div className="container mx-auto px-4 py-12 md:py-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
          <PenTool className="w-4 h-4" />
          Pre-Publish Validator
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight mb-4">
          Manual SEO Check
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Drafting new content? Validate your SEO strategy before you hit publish. 
          Manually input titles and descriptions to ensure they meet standards.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
        <Card className="flex-1 border-border shadow-xl dark:shadow-2xl bg-card overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <CardHeader className="border-b border-border/50 bg-muted/50 pb-6">
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              Optimization Editor
            </CardTitle>
            <CardDescription className="text-base">
              Fine-tune your tags and see real-time SERP previews
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-6">
            <div className="mb-6 space-y-3 bg-primary/5 p-4 rounded-xl border border-primary/20">
              <label className="flex items-center gap-2 text-sm font-bold text-primary">
                <Keyboard className="w-4 h-4" /> Focus Keyword (Optional)
              </label>
              <input
                value={keyword}
                placeholder="e.g. Next.js SEO"
                onChange={(e) => setKeyword(e.target.value)}
                className="w-full p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none transition-all shadow-sm font-medium text-foreground"
              />
              <p className="text-xs text-primary/70 font-medium">
                Add a target keyword to check density in your title and description.
              </p>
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
          </CardContent>
        </Card>

        <div className="lg:w-[350px] w-full shrink-0 space-y-6">
          <div className="sticky top-24">
            {(title || description) ? (
              <RadialChart seoPercentage={seopercentage} />
            ) : (
              <div className="bg-muted/50 border border-dashed border-border rounded-xl p-8 text-center h-[350px] flex flex-col items-center justify-center text-muted-foreground shadow-sm">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <PenTool className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="font-bold text-foreground text-lg">Scorecard</p>
                <p className="text-sm mt-2">Start typing a title or description to see your SEO score.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
