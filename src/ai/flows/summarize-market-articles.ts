'use server';

/**
 * @fileOverview Summarizes market articles to provide users with quick insights.
 *
 * - summarizeMarketArticles - A function that summarizes market articles.
 * - SummarizeMarketArticlesInput - The input type for the summarizeMarketArticles function.
 * - SummarizeMarketArticlesOutput - The return type for the summarizeMarketArticles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeMarketArticlesInputSchema = z.object({
  articleTitle: z.string().describe('Title of the market article to summarize.'),
  articleContent: z.string().describe('Content of the market article to summarize.'),
});
export type SummarizeMarketArticlesInput = z.infer<typeof SummarizeMarketArticlesInputSchema>;

const SummarizeMarketArticlesOutputSchema = z.object({
  summary: z.string().describe('A brief summary of the market article.'),
  insights: z.string().describe('Key insights from the market article.'),
  disclaimer: z
    .string()
    .optional()
    .describe('A disclaimer to accompany the generated content.'),
});
export type SummarizeMarketArticlesOutput = z.infer<typeof SummarizeMarketArticlesOutputSchema>;

export async function summarizeMarketArticles(
  input: SummarizeMarketArticlesInput
): Promise<SummarizeMarketArticlesOutput> {
  return summarizeMarketArticlesFlow(input);
}

const summarizeMarketArticlesPrompt = ai.definePrompt({
  name: 'summarizeMarketArticlesPrompt',
  input: {schema: SummarizeMarketArticlesInputSchema},
  output: {schema: SummarizeMarketArticlesOutputSchema},
  prompt: `Summarize the following market article and extract key insights.\n\nTitle: {{{articleTitle}}}\nContent: {{{articleContent}}}\n\nSummary:\nInsights:`, 
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const summarizeMarketArticlesFlow = ai.defineFlow(
  {
    name: 'summarizeMarketArticlesFlow',
    inputSchema: SummarizeMarketArticlesInputSchema,
    outputSchema: SummarizeMarketArticlesOutputSchema,
  },
  async input => {
    const {output} = await summarizeMarketArticlesPrompt(input);

    // Add a disclaimer to the output
    const disclaimer = `Disclaimer: This summary is AI-generated and should not be considered financial advice. Please consult with a qualified financial advisor for investment decisions.`

    return {
      ...output,
      disclaimer,
    } as SummarizeMarketArticlesOutput; // Ensure the disclaimer is included in the output
  }
);
