'use server';

/**
 * @fileOverview This file defines a Genkit flow for summarizing uploaded Excel data using AI.
 *
 * - summarizeData - A function that takes Excel data as input and returns a summary of key trends and insights.
 * - SummarizeDataInput - The input type for the summarizeData function, which includes the Excel data as a string.
 * - SummarizeDataOutput - The return type for the summarizeData function, which is a string containing the summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDataInputSchema = z.object({
  excelData: z
    .string()
    .describe('The Excel data as a string.'),
});
export type SummarizeDataInput = z.infer<typeof SummarizeDataInputSchema>;

const SummarizeDataOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the key trends and insights from the Excel data.'),
});
export type SummarizeDataOutput = z.infer<typeof SummarizeDataOutputSchema>;

export async function summarizeData(input: SummarizeDataInput): Promise<SummarizeDataOutput> {
  return summarizeDataFlow(input);
}

const summarizeDataPrompt = ai.definePrompt({
  name: 'summarizeDataPrompt',
  input: {schema: SummarizeDataInputSchema},
  output: {schema: SummarizeDataOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing key trends and insights from Excel data.

  Analyze the following Excel data and provide a concise summary of its significance. The summary should highlight the most important trends, patterns, and outliers in the data.
  \n  Excel Data: {{{excelData}}}`,
});

const summarizeDataFlow = ai.defineFlow(
  {
    name: 'summarizeDataFlow',
    inputSchema: SummarizeDataInputSchema,
    outputSchema: SummarizeDataOutputSchema,
  },
  async input => {
    const {output} = await summarizeDataPrompt(input);
    return output!;
  }
);
