// src/components/pages/market-summary/MarketSummaryForm.tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { summarizeMarketArticles, type SummarizeMarketArticlesOutput } from "@/ai/flows/summarize-market-articles";
import { Sparkles, Loader2, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


const formSchema = z.object({
  articleTitle: z.string().min(5, {
    message: "Article title must be at least 5 characters.",
  }),
  articleContent: z.string().min(50, {
    message: "Article content must be at least 50 characters.",
  }),
});

export type MarketSummaryFormValues = z.infer<typeof formSchema>;

export default function MarketSummaryForm() {
  const [summaryResult, setSummaryResult] = useState<SummarizeMarketArticlesOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<MarketSummaryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      articleTitle: "",
      articleContent: "",
    },
  });

  async function onSubmit(values: MarketSummaryFormValues) {
    setIsLoading(true);
    setError(null);
    setSummaryResult(null);
    try {
      const result = await summarizeMarketArticles(values);
      setSummaryResult(result);
    } catch (e) {
      console.error(e);
      setError("Failed to summarize the article. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <Sparkles className="mr-2 h-6 w-6 text-accent" /> AI Article Summarizer
          </CardTitle>
          <CardDescription>
            Enter the title and content of a market article to get a quick summary and key insights.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="articleTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Article Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter the article title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="articleContent"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Article Content</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Paste the article content here..."
                        className="min-h-[200px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Summarizing...
                  </>
                ) : (
                  "Get Summary"
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div>
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {summaryResult && (
          <Card className="shadow-xl animate-in fade-in duration-500">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">Generated Summary & Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-primary mb-1">Summary:</h3>
                <p className="text-foreground/90 whitespace-pre-line">{summaryResult.summary}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-primary mb-1">Key Insights:</h3>
                <p className="text-foreground/90 whitespace-pre-line">{summaryResult.insights}</p>
              </div>
            </CardContent>
            {summaryResult.disclaimer && (
              <CardFooter>
                <Alert variant="default" className="border-accent bg-accent/10">
                  <AlertTriangle className="h-4 w-4 text-accent" />
                  <AlertTitle className="text-accent">Disclaimer</AlertTitle>
                  <AlertDescription className="text-accent/80">
                    {summaryResult.disclaimer}
                  </AlertDescription>
                </Alert>
              </CardFooter>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
