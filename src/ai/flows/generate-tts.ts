'use server';
/**
 * @fileOverview A flow for generating speech from text using a TTS model.
 *
 * - generateTts - A function that handles text-to-speech generation.
 * - GenerateTtsInput - The input type for the generateTts function.
 * - GenerateTtsOutput - The return type for the generateTts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import wav from 'wav';

const GenerateTtsInputSchema = z.string();
export type GenerateTtsInput = z.infer<typeof GenerateTtsInputSchema>;

const GenerateTtsOutputSchema = z.object({
  media: z.string().describe('The generated audio as a data URI.'),
});
export type GenerateTtsOutput = z.infer<typeof GenerateTtsOutputSchema>;

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}

const generateTtsFlow = ai.defineFlow(
  {
    name: 'generateTtsFlow',
    inputSchema: GenerateTtsInputSchema,
    outputSchema: GenerateTtsOutputSchema,
  },
  async (query) => {
    const { media } = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' },
          },
        },
      },
      prompt: `(whisper) ${query}`,
    });
    if (!media) {
      throw new Error('no media returned');
    }
    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    return {
      media: 'data:audio/wav;base64,' + (await toWav(audioBuffer)),
    };
  }
);

export async function generateTts(input: GenerateTtsInput): Promise<GenerateTtsOutput> {
  return generateTtsFlow(input);
}
