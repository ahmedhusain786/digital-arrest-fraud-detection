// This is a server-side file.
'use server';

/**
 * @fileOverview Explains why a message or call was flagged as a scam, highlighting the specific keywords,
 * sentiment, or deepfake markers that triggered the alert.
 *
 * - explainScamDetection - A function that handles the explanation of scam detection.
 * - ExplainScamDetectionInput - The input type for the explainScamDetection function.
 * - ExplainScamDetectionOutput - The return type for the explainScamDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainScamDetectionInputSchema = z.object({
  text: z.string().optional().describe('The text content of the message or call.'),
  audioDataBase64: z.string().optional().describe('The audio data of the call as a base64 encoded string.'),
  videoDataBase64: z.string().optional().describe('The video data of the call as a base64 encoded string.'),
  flaggedReason: z.string().describe('The reason why the message/call was flagged as a scam.'),
});
export type ExplainScamDetectionInput = z.infer<typeof ExplainScamDetectionInputSchema>;

const ExplainScamDetectionOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation of why the message or call was flagged as a scam, including specific keywords, sentiment analysis results, or deepfake markers.'),
});
export type ExplainScamDetectionOutput = z.infer<typeof ExplainScamDetectionOutputSchema>;

export async function explainScamDetection(input: ExplainScamDetectionInput): Promise<ExplainScamDetectionOutput> {
  return explainScamDetectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainScamDetectionPrompt',
  input: {schema: ExplainScamDetectionInputSchema},
  output: {schema: ExplainScamDetectionOutputSchema},
  prompt: `You are an AI assistant designed to explain why a message, call, or video was flagged as a scam.

You will receive the content of the communication (text, audio, and/or video data), along with the initial reason it was flagged.
Your task is to provide a detailed and user-friendly explanation of the scam detection, highlighting the specific elements that triggered the alert.

Here's the information you have:

Flagged Reason: {{{flaggedReason}}}

{{#if text}}
Text Content: {{{text}}}
{{/if}}

{{#if audioDataBase64}}
Audio Data (base64): This call contains audio data.
{{/if}}

{{#if videoDataBase64}}
Video Data (base64): This call contains video data.
{{/if}}

Based on this information, provide a clear and concise explanation of why this communication was flagged as a scam. Focus on specific keywords, sentiment analysis results, deepfake markers, or any other relevant factors.

Explanation: `,
});

const explainScamDetectionFlow = ai.defineFlow(
  {
    name: 'explainScamDetectionFlow',
    inputSchema: ExplainScamDetectionInputSchema,
    outputSchema: ExplainScamDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
