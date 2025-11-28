import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';

type CaseStudyCardProps = {
  slug: string;
  title: string;
  category: string;
  imageUrl: string;
  imageHint: string;
  span: number;
};

export default function CaseStudyCard({
  slug,
  title,
  category,
  imageUrl,
  imageHint,
  span,
}: CaseStudyCardProps) {
  return (
    <Link
      href={`/case-studies/${slug}`}
      className={cn(
        'group relative block overflow-hidden rounded-lg',
        span === 2 ? 'md:col-span-2' : ''
      )}
    >
      <div className="absolute inset-0 bg-black/20 z-10" />
      <div className="relative w-full h-full aspect-video">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          data-ai-hint={imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 p-6 z-20">
        <p className="text-white text-xl font-bold leading-tight ">{title}</p>
        <p className="text-white/80 text-sm font-medium">{category}</p>
      </div>
    </Link>
  );
}
