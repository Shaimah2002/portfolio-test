'use server';

import { resumeToWebsiteSection, ResumeToWebsiteSectionOutput } from '@/ai/flows/resume-to-website-section';
import { z } from 'zod';

// Define schema for contact form
const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export async function generateWebsiteSectionsFromResume(resumeDataUri: string) {
  try {
    const output: ResumeToWebsiteSectionOutput = await resumeToWebsiteSection({
      resumeDataUri,
      primaryColor: '#135bec',
      accentColor: '#8000FF',
      fontFamily: 'Inter, sans-serif',
    });
    return { data: output };
  } catch (error: any) {
    console.error('Error generating website sections:', error);
    return { error: error.message || 'Failed to generate content from resume.' };
  }
}

export async function submitContactForm(data: unknown) {
  const result = contactFormSchema.safeParse(data);

  if (!result.success) {
    return { success: false, error: result.error.flatten() };
  }

  // In a real application, you would send an email or save to a database here.
  console.log('Contact form submitted:', result.data);

  return { success: true, data: result.data };
}
