'use server';

/**
 * @fileOverview Summarizes a scam report, extracting key details such as scam type, key phrases, and potential losses.
 *
 * - summarizeScamReport - A function that summarizes the scam report.
 * - SummarizeScamReportInput - The input type for the summarizeScamReport function.
 * - SummarizeScamReportOutput - The return type for the summarizeScamReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeScamReportInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text of the scam report to summarize.'),
});
export type SummarizeScamReportInput = z.infer<typeof SummarizeScamReportInputSchema>;

const SummarizeScamReportOutputSchema = z.object({
  summary: z.string().describe('A summary of the scam report, including the type of scam, key phrases used, and potential financial or data loss.'),
});
export type SummarizeScamReportOutput = z.infer<typeof SummarizeScamReportOutputSchema>;

export async function summarizeScamReport(input: SummarizeScamReportInput): Promise<SummarizeScamReportOutput> {
  return summarizeScamReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeScamReportPrompt',
  input: {schema: SummarizeScamReportInputSchema},
  output: {schema: SummarizeScamReportOutputSchema},
  prompt: `You are an AI assistant designed to summarize scam reports.

  Please summarize the following scam report, extracting the type of scam, key phrases used by the scammer, and potential financial or data loss. The summary should be concise and easy to understand.

  Scam Report:
  {{reportText}}`,
});

const summarizeScamReportFlow = ai.defineFlow(
  {
    name: 'summarizeScamReportFlow',
    inputSchema: SummarizeScamReportInputSchema,
    outputSchema: SummarizeScamReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
