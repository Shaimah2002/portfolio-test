import Link from 'next/link';
import { Github, Dribbble, Linkedin } from 'lucide-react';

const socialLinks = [
  {
    href: '#',
    icon: <Linkedin className="size-5" />,
    label: 'LinkedIn',
  },
  {
    href: '#',
    icon: <Github className="size-5" />,
    label: 'GitHub',
  },
  {
    href: '#',
    icon: <Dribbble className="size-5" />,
    label: 'Dribbble',
  },
];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-8 px-5 py-16 mt-16 text-center border-t border-border">
      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-8 gap-y-4">
        <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors text-base font-medium leading-normal">About</Link>
        <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-base font-medium leading-normal">Contact</Link>
        <a href="mailto:olivia.chen@email.com" className="text-muted-foreground hover:text-primary transition-colors text-base font-medium leading-normal">olivia.chen@email.com</a>
      </div>
      <div className="flex flex-wrap justify-center gap-6">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            aria-label={social.label}
            className="text-muted-foreground hover:text-primary transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.icon}
          </a>
        ))}
      </div>
      <p className="text-muted-foreground text-sm font-normal leading-normal">
        © {new Date().getFullYear()} Olivia Chen
      </p>
    </footer>
  );
}
