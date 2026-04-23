'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

const LINKS = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'Studio' },
  { href: '/contact', label: 'Contact' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className={cn(
        'fixed top-0 z-50 w-full transition-[background,backdrop-filter,border-color] duration-500',
        scrolled
          ? 'border-b border-[var(--color-border-subtle)] bg-[rgba(10,10,10,0.75)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-lg flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-heading text-[1.25rem] text-[var(--color-text)] tracking-tight"
          aria-label="LIMEN — Home"
        >
          LIMEN<span className="text-[var(--color-accent)]">.</span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="link-magnetic text-sm text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="group inline-flex h-10 items-center gap-2 rounded-full border border-[var(--color-border)] pl-4 pr-1.5 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-accent)]"
              >
                <span>Start a project</span>
                <span className="ml-1 grid h-7 w-7 place-items-center rounded-full bg-[var(--color-accent)] text-[var(--color-ink)] transition-transform duration-300 group-hover:rotate-45">
                  →
                </span>
              </Link>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid h-10 w-10 place-items-center md:hidden"
        >
          <span className="relative block h-2.5 w-5">
            <span
              className={cn(
                'absolute left-0 right-0 top-0 h-px bg-[var(--color-text)] transition-transform duration-300',
                menuOpen && 'translate-y-1 rotate-45',
              )}
            />
            <span
              className={cn(
                'absolute left-0 right-0 bottom-0 h-px bg-[var(--color-text)] transition-transform duration-300',
                menuOpen && '-translate-y-1.5 -rotate-45',
              )}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
            className="overflow-hidden border-t border-[var(--color-border-subtle)] bg-[var(--color-ink)] md:hidden"
          >
            <nav className="container-lg py-8">
              <ul className="flex flex-col gap-6">
                {LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-heading text-[2.5rem] text-[var(--color-text)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
