'use server';

/**
 * @fileOverview Converts a resume PDF into website sections (About, Experience) using GenAI to maintain visual style.
 *
 * - resumeToWebsiteSection - Converts resume PDF to website sections.
 * - ResumeToWebsiteSectionInput - Input type for resumeToWebsiteSection.
 * - ResumeToWebsiteSectionOutput - Return type for resumeToWebsiteSection.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import * as fs from 'fs';

const ResumeToWebsiteSectionInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      'The resume PDF as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' /*.regex(/^data:application\/pdf;base64,([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{3})=?$)/)*/
    ),
  primaryColor: z.string().describe('The primary color of the website in hex format (e.g., #135bec).'),
  accentColor: z.string().describe('The accent color of the website in hex format (e.g., #8000FF).'),
  fontFamily: z.string().describe('The font family used on the website (e.g., Inter, sans-serif).'),
});
export type ResumeToWebsiteSectionInput = z.infer<typeof ResumeToWebsiteSectionInputSchema>;

const ResumeToWebsiteSectionOutputSchema = z.object({
  aboutSection: z.string().describe('The generated About section content for the website.'),
  experienceSection: z.string().describe('The generated Experience section content for the website.'),
});
export type ResumeToWebsiteSectionOutput = z.infer<typeof ResumeToWebsiteSectionOutputSchema>;

export async function resumeToWebsiteSection(input: ResumeToWebsiteSectionInput): Promise<ResumeToWebsiteSectionOutput> {
  return resumeToWebsiteSectionFlow(input);
}

const resumeToWebsiteSectionPrompt = ai.definePrompt({
  name: 'resumeToWebsiteSectionPrompt',
  input: {schema: ResumeToWebsiteSectionInputSchema},
  output: {schema: ResumeToWebsiteSectionOutputSchema},
  prompt: `You are an AI assistant specialized in transforming resume content into website sections while maintaining a consistent visual style.

You will receive a resume in PDF format (represented as a base64 data URI), along with the website's primary color, accent color, and font family.

Your task is to extract the \"About\" and \"Experience\" sections from the resume and reformat them into HTML snippets suitable for inclusion in the website.

Ensure the generated HTML uses the specified primary color ({{{primaryColor}}}), accent color ({{{accentColor}}}), and font family ({{{fontFamily}}}) to maintain visual consistency with the rest of the website.

Specifically, pay attention to the following:

*   Use the primary color for headings and important text elements.
*   Use the accent color for highlights or interactive elements.
*   Use the specified font family for all text content.

Here's the resume data:

{{resumeDataUri}}



Output the \"About\" and \"Experience\" sections as separate HTML snippets.

About Section:
<section>
  <h2 style=\