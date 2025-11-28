import Link from 'next/link';

const DribbbleIcon = () => (
  <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm.383 14.122c-1.353 0-2.457-.358-3.323-1.074-.866-.716-1.3-1.688-1.3-2.915 0-1.22.434-2.184 1.3-2.89.866-.715 1.97-1.073 3.323-1.073 1.32 0 2.413.358 3.279 1.073.866.706 1.3 1.67 1.3 2.89 0 1.227-.434 2.199-1.3 2.915-.866.716-1.96.1074-3.28.1074Zm-5.383 1.254c-.282 0-.51-.01-.684-.03-.174-.02-.333-.054-.477-.102a1.53 1.53 0 0 1-.513-.33c-.15-.15-.27-.324-.36-.523-.09-.2-.144-.405-.162-.614-.018-.21-.027-.43-.027-.66V9.433c0-.23.009-.45.027-.66.018-.21.072-.414.162-.614a1.605 1.605 0 0 1 .36-.523c.15-.15.33-.27.513-.33.144-.048.303-.08.477-.102.174-.02.392-.03.684-.03h10.766c.282 0 .51.01.684.03.174.02.333.054.477.102a1.53 1.53 0 0 1 .513.33c.15.15.27.324.36.523.09.2.144.405.162.614.018.21.027.43.027.66v5.134c0 .23-.009.45-.027.66-.018-.21-.072-.414-.162-.614a1.605 1.605 0 0 1-.36.523c-.15-.15-.33-.27-.513-.33-.144-.048-.303-.08-.477-.102-.174-.02-.402-.03-.684-.03H7Z"></path></svg>
);

const GithubIcon = () => (
  <svg aria-hidden="true" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.285 2.784 7.914 6.577 9.177.48.088.656-.208.656-.462 0-.228-.009-1.026-.014-1.87-2.703.588-3.272-1.16-3.272-1.16-.436-1.108-1.066-1.403-1.066-1.403-.872-.596.066-.584.066-.584.965.068 1.472 1.002 1.472 1.002.857 1.467 2.247 1.042 2.796.797.087-.618.336-.932.609-1.146-2.133-.242-4.375-1.068-4.375-4.747 0-1.048.374-1.906 1.002-2.578-.1-.243-.434-1.22.096-2.54 0 0 .807-.258 2.642 1.002.767-.212 1.588-.318 2.404-.322.816.004 1.637.11 2.404.322 1.835-1.26 2.642-1.002 2.642-1.002.53 1.32.196 2.297.096 2.54.628.672 1.002 1.53 1.002 2.578 0 3.69-2.245 4.502-4.385 4.74.346.297.652.883.652 1.78 0 1.284-.012 2.32-.012 2.634 0 .256.174.554.66.46C19.219 19.914 22 16.285 22 12A10 10 0 0 0 12 2Z" fill-rule="evenodd"></path></svg>
);

const socialLinks = [
  {
    href: '#',
    icon: <span className="material-symbols-outlined !text-2xl">alternate_email</span>,
    label: 'Email',
  },
  {
    href: '#',
    icon: <GithubIcon />,
    label: 'GitHub',
  },
  {
    href: '#',
    icon: <DribbbleIcon />,
    label: 'Dribbble',
  },
];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-8 px-5 py-16 mt-16 text-center border-t border-gray-200 dark:border-gray-800">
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
