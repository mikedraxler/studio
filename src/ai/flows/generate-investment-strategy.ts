'use server';

/**
 * @fileOverview AI-powered investment strategy generator.
 *
 * - generateInvestmentStrategy - A function that generates an investment strategy.
 * - GenerateInvestmentStrategyInput - The input type for the generateInvestmentStrategy function.
 * - GenerateInvestmentStrategyOutput - The return type for the generateInvestmentStrategy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInvestmentStrategyInputSchema = z.object({
  riskTolerance: z
    .string()
    .describe("User's risk tolerance: low, medium, or high."),
  investmentGoals: z
    .string()
    .describe("User's investment goals, e.g., long-term growth, income generation."),
});
export type GenerateInvestmentStrategyInput = z.infer<
  typeof GenerateInvestmentStrategyInputSchema
>;

const GenerateInvestmentStrategyOutputSchema = z.object({
  strategy: z
    .string()
    .describe('An AI-generated investment strategy with potential cryptocurrency investment opportunities.'),
});
export type GenerateInvestmentStrategyOutput = z.infer<
  typeof GenerateInvestmentStrategyOutputSchema
>;

export async function generateInvestmentStrategy(
  input: GenerateInvestmentStrategyInput
): Promise<GenerateInvestmentStrategyOutput> {
  return generateInvestmentStrategyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInvestmentStrategyPrompt',
  input: {schema: GenerateInvestmentStrategyInputSchema},
  output: {schema: GenerateInvestmentStrategyOutputSchema},
  prompt: `You are an AI investment advisor specializing in cryptocurrency.

  Based on the user's risk tolerance and investment goals, provide a detailed investment strategy with potential cryptocurrency investment opportunities.

  Risk Tolerance: {{{riskTolerance}}}
  Investment Goals: {{{investmentGoals}}}
  `,
});

const generateInvestmentStrategyFlow = ai.defineFlow(
  {
    name: 'generateInvestmentStrategyFlow',
    inputSchema: GenerateInvestmentStrategyInputSchema,
    outputSchema: GenerateInvestmentStrategyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
