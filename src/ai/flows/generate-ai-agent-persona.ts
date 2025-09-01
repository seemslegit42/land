'use server';
/**
 * @fileOverview Generates a sample AI agent persona based on a business role or task.
 *
 * - generateAIAgentPersona - A function that handles the AI agent persona generation.
 * - GenerateAIAgentPersonaInput - The input type for the generateAIAgentPersona function.
 * - GenerateAIAgentPersonaOutput - The return type for the generateAIAgentPersona function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAIAgentPersonaInputSchema = z.object({
  roleOrTask: z.string().describe('The business role or task for which to generate an AI agent persona.'),
});
export type GenerateAIAgentPersonaInput = z.infer<typeof GenerateAIAgentPersonaInputSchema>;

const GenerateAIAgentPersonaOutputSchema = z.object({
  model: z.string().describe('The AI model recommended for the agent.'),
  memory: z.string().describe('The memory capabilities required for the agent.'),
  tools: z.string().describe('The tools needed by the agent to perform its task.'),
});
export type GenerateAIAgentPersonaOutput = z.infer<typeof GenerateAIAgentPersonaOutputSchema>;

export async function generateAIAgentPersona(input: GenerateAIAgentPersonaInput): Promise<GenerateAIAgentPersonaOutput> {
  return generateAIAgentPersonaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAIAgentPersonaPrompt',
  input: {schema: GenerateAIAgentPersonaInputSchema},
  output: {schema: GenerateAIAgentPersonaOutputSchema},
  prompt: `You are an AI agent persona generator. Given a business role or task, you will generate a sample AI agent persona, including the model, memory, and tools required.

Role or Task: {{{roleOrTask}}}

Agent Persona:
Model: {{model}}
Memory: {{memory}}
Tools: {{tools}}`,
});

const generateAIAgentPersonaFlow = ai.defineFlow(
  {
    name: 'generateAIAgentPersonaFlow',
    inputSchema: GenerateAIAgentPersonaInputSchema,
    outputSchema: GenerateAIAgentPersonaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input, {
      config: {
        safetySettings: [
          {
            category: 'HARM_CATEGORY_HATE_SPEECH',
            threshold: 'BLOCK_ONLY_HIGH',
          },
          {
            category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
            threshold: 'BLOCK_NONE',
          },
          {
            category: 'HARM_CATEGORY_HARASSMENT',
            threshold: 'BLOCK_MEDIUM_AND_ABOVE',
          },
          {
            category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
            threshold: 'BLOCK_LOW_AND_ABOVE',
          },
        ],
      },
    });
    return output!;
  }
);
