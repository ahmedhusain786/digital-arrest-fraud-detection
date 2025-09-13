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
    .optional()
    .describe('The text of the scam report to summarize.'),
  audioDataUri: z
    .string()
    .optional()
    .describe("An audio file of the scam report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
  videoDataUri: z
    .string()
    .optional()
    .describe("A video file of the scam report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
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

  Please summarize the following scam report, which may include text, audio, or video. Extract the type of scam, key phrases used by the scammer, and potential financial or data loss. The summary should be concise and easy to understand.

  Scam Report:
  {{#if reportText}}
  Text: {{{reportText}}}
  {{/if}}
  {{#if audioDataUri}}
  Audio: {{media url=audioDataUri}}
  {{/if}}
  {{#if videoDataUri}}
  Video: {{media url=videoDataUri}}
  {{/if}}`,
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
