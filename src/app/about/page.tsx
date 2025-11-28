import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import ResumeImporter from '@/components/resume-importer';
import { getPlaceholderImage } from '@/lib/placeholder-images';

const skills = [
  'UX Research',
  'UI Design',
  'Design Systems',
  'Prototyping',
  'User Testing',
  'Figma',
  'Sketch',
  'Adobe Creative Suite',
];

export default function AboutPage() {
  const headshot = getPlaceholderImage('about-headshot');

  return (
    <div className="py-16 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
        <div className="md:col-span-1 flex flex-col items-center">
          {headshot && (
            <div className="relative w-48 h-48 mb-4">
              <Image
                src={headshot.imageUrl}
                alt="Olivia Chen"
                className="rounded-full object-cover"
                fill
                data-ai-hint={headshot.imageHint}
              />
            </div>
          )}
          <h1 className="text-2xl font-bold">Olivia Chen</h1>
          <p className="text-muted-foreground text-center">Product Designer</p>
          <Button asChild variant="outline" className="mt-6 w-full">
            <a href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </a>
          </Button>
        </div>
        <div className="md:col-span-2 space-y-8">
          <div>
            <h2 className="text-xl font-bold mb-4 border-b pb-2">About Me</h2>
            <p className="text-muted-foreground leading-relaxed">
              I am a passionate and detail-oriented product designer with a knack for solving complex user problems.
              With a background in psychology, I approach design with a deep sense of empathy, striving to create
              digital experiences that are not only beautiful and functional but also intuitive and enjoyable. My
              process is rooted in research, collaboration, and iterative development.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-4 border-b pb-2">Skills & Tools</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold mb-4 border-b pb-2">Generate From Resume</h2>
            <ResumeImporter />
          </div>
        </div>
      </div>
    </div>
  );
}
