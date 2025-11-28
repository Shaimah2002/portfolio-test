import { caseStudies, CaseStudy } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { notFound } from 'next/navigation';
import Image from 'next/image';

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export default function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy(params.slug);

  if (!study) {
    notFound();
  }

  const heroImage = getPlaceholderImage(study.imageId);

  return (
    <article className="py-12 px-4">
      <header className="mb-12 text-center">
        <p className="text-primary font-semibold mb-2">{study.category}</p>
        <h1 className="text-4xl font-black tracking-tight md:text-5xl">{study.title}</h1>
      </header>

      {heroImage && (
        <div className="relative w-full h-64 md:h-96 rounded-lg overflow-hidden mb-12">
          <Image
            src={heroImage.imageUrl}
            alt={study.title}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        </div>
      )}

      <div className="max-w-3xl mx-auto space-y-12">
        <section>
          <h2 className="text-2xl font-bold border-b pb-2 mb-4">Project Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
            <div>
              <h3 className="font-semibold mb-1">Role</h3>
              <p className="text-muted-foreground">{study.overview.role}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Duration</h3>
              <p className="text-muted-foreground">{study.overview.duration}</p>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="font-semibold mb-2">The Challenge</h3>
            <p className="text-muted-foreground leading-relaxed">{study.overview.challenge}</p>
          </div>
          <div className="mt-6">
            <h3 className="font-semibold mb-2">The Solution</h3>
            <p className="text-muted-foreground leading-relaxed">{study.overview.solution}</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold border-b pb-2 mb-8">Process Deep Dive</h2>
          <div className="space-y-10">
            {study.process.map((step, index) => {
              const stepImage = step.imageId ? getPlaceholderImage(step.imageId) : null;
              return (
                <div key={index}>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{step.content}</p>
                  {stepImage && (
                    <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden">
                       <Image
                          src={stepImage.imageUrl}
                          alt={step.title}
                          fill
                          className="object-cover"
                          data-ai-hint={stepImage.imageHint}
                        />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold border-b pb-2 mb-4">Learnings & Next Steps</h2>
          <p className="text-muted-foreground leading-relaxed">{study.learnings}</p>
        </section>
      </div>
    </article>
  );
}
