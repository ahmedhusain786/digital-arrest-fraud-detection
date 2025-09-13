'use server';

/**
 * @fileOverview A flow to generate tailored protective advice based on the detected scam tactics.
 *
 * - generateProtectiveAdvice - A function that generates protective advice.
 * - GenerateProtectiveAdviceInput - The input type for the generateProtectiveAdvice function.
 * - GenerateProtectiveAdviceOutput - The return type for the generateProtectiveAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProtectiveAdviceInputSchema = z.object({
  scamType: z.string().describe('The type of scam detected (e.g., digital arrest, phishing, etc.).'),
  detectedTactics: z.array(z.string()).describe('A list of specific scam tactics detected (e.g., spoofed caller ID, urgent request for money, etc.).'),
});
export type GenerateProtectiveAdviceInput = z.infer<typeof GenerateProtectiveAdviceInputSchema>;

const GenerateProtectiveAdviceOutputSchema = z.object({
  advice: z.string().describe('Tailored protective advice based on the scam type and tactics.'),
});
export type GenerateProtectiveAdviceOutput = z.infer<typeof GenerateProtectiveAdviceOutputSchema>;

export async function generateProtectiveAdvice(input: GenerateProtectiveAdviceInput): Promise<GenerateProtectiveAdviceOutput> {
  return generateProtectiveAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProtectiveAdvicePrompt',
  input: {schema: GenerateProtectiveAdviceInputSchema},
  output: {schema: GenerateProtectiveAdviceOutputSchema},
  prompt: `You are an AI assistant specialized in providing protective advice against scams.
  Based on the type of scam and the tactics detected, generate tailored advice to help the user protect themselves.

  Scam Type: {{{scamType}}}
  Detected Tactics: {{#each detectedTactics}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Protective Advice:`,
});

const generateProtectiveAdviceFlow = ai.defineFlow(
  {
    name: 'generateProtectiveAdviceFlow',
    inputSchema: GenerateProtectiveAdviceInputSchema,
    outputSchema: GenerateProtectiveAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
