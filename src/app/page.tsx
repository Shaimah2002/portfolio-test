import CaseStudyCard from '@/components/case-study-card';
import { caseStudies } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function Home() {
  const featuredCaseStudies = caseStudies.slice(0, 4);

  return (
    <>
      <div className="@container">
        <div className="flex flex-col gap-8 px-4 py-16 sm:py-24">
          <div className="flex flex-col gap-4 text-left max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] text-primary">
              Designing intuitive digital products that bridge user needs and business goals.
            </h1>
            <h2 className="text-muted-foreground text-base font-normal leading-normal @[480px]:text-lg @[480px]:font-normal @[480px]:leading-normal">
              Product Designer specializing in human-centered experiences.
            </h2>
          </div>
        </div>
      </div>

      <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-4 pt-5">
        Featured Case Studies
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
        {featuredCaseStudies.map((study) => {
          const image = getPlaceholderImage(study.imageId);
          return (
            <CaseStudyCard
              key={study.id}
              slug={study.slug}
              title={study.title}
              category={study.category}
              imageUrl={image?.imageUrl || ''}
              imageHint={image?.imageHint || ''}
              span={study.span}
            />
          );
        })}
      </div>
    </>
  );
}
