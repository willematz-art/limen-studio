import Link from 'next/link';

const NAV_GROUPS = [
  {
    title: 'Studio',
    links: [
      { href: '/about', label: 'About' },
      { href: '/work', label: 'Work' },
      { href: '/contact', label: 'Contact' },
      { href: '/about#careers', label: 'Careers' },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { href: 'https://instagram.com/limen.studio', label: 'Instagram', external: true },
      { href: 'https://www.are.na/limen', label: 'Are.na', external: true },
      { href: 'https://vimeo.com/limen', label: 'Vimeo', external: true },
      { href: 'https://www.linkedin.com/company/limen-studio', label: 'LinkedIn', external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/legal', label: 'Mentions légales' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/cookies', label: 'Cookies' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-[var(--spacing-section-xl)] border-t border-[var(--color-border-subtle)]">
      <div className="container-lg py-[var(--spacing-section)]">
        <div className="grid gap-16 lg:grid-cols-[1.2fr,1fr,1fr,1fr]">
          <div>
            <p className="text-mono text-[var(--color-text-subtle)]">Available for projects Spring 2026</p>
            <h2 className="mt-6 text-display text-[clamp(3rem,6vw,5rem)]">
              Let&rsquo;s make
              <br />
              something
              <br />
              <span className="text-[var(--color-accent)]">that lasts.</span>
            </h2>
            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-3 text-lg text-[var(--color-text)]"
            >
              <span className="link-magnetic">hello@limen.studio</span>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--color-border)] transition-all group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-ink)]">
                →
              </span>
            </Link>
          </div>

          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-mono text-[var(--color-text-subtle)]">{group.title}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="link-magnetic text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="link-magnetic text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-[var(--spacing-section)] flex flex-col gap-6 border-t border-[var(--color-border-subtle)] pt-10 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-[var(--color-text-subtle)]">
            © {new Date().getFullYear()} Limen Studio · Paris · Amsterdam
          </p>
          <p className="text-xs text-[var(--color-text-subtle)]">
            Built with Next.js 15 · Framer Motion · Tailwind v4
          </p>
        </div>
      </div>
    </footer>
  );
}
