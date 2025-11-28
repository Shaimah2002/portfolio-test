'use client';

import { useState } from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { generateWebsiteSectionsFromResume } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent } from './ui/card';

type Inputs = {
  resume: FileList;
};

type GeneratedSections = {
  aboutSection: string;
  experienceSection: string;
};

export default function ResumeImporter() {
  const { register, handleSubmit } = useForm<Inputs>();
  const [generatedContent, setGeneratedContent] = useState<GeneratedSections | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const processFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    if (data.resume.length === 0) {
      toast({
        title: 'No file selected',
        description: 'Please select a PDF file to upload.',
        variant: 'destructive',
      });
      return;
    }

    const file = data.resume[0];
    if (file.type !== 'application/pdf') {
      toast({
        title: 'Invalid file type',
        description: 'Please upload a PDF file.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setGeneratedContent(null);

    try {
      const resumeDataUri = await processFile(file);
      const result = await generateWebsiteSectionsFromResume(resumeDataUri);
      if (result.error) {
        throw new Error(result.error);
      }
      setGeneratedContent(result.data as GeneratedSections);
    } catch (error: any) {
      toast({
        title: 'Generation Failed',
        description: error.message || 'An unknown error occurred.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-4">
        <Input id="resume" type="file" accept=".pdf" {...register('resume')} disabled={isLoading} />
        <Button type="submit" disabled={isLoading}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? 'Generating...' : 'Generate'}
        </Button>
      </form>

      {generatedContent && (
        <Card>
          <CardContent className="prose dark:prose-invert max-w-none pt-6">
            <div dangerouslySetInnerHTML={{ __html: generatedContent.aboutSection }} />
            <div dangerouslySetInnerHTML={{ __html: generatedContent.experienceSection }} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
