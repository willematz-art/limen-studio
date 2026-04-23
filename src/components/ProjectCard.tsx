'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Project } from '@/lib/projects';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [c1, c2, c3] = project.hero.gradient;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1], delay: index * 0.08 }}
    >
      <Link href={`/work/${project.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)]">
          <div
            className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-105"
            style={{
              background: `linear-gradient(135deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`,
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              mixBlendMode: 'overlay',
            }}
          />
          <div className="absolute inset-0 grid place-items-center">
            <span
              className="text-[10rem] leading-none text-white/80 mix-blend-overlay transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
              aria-hidden
            >
              {project.hero.emoji}
            </span>
          </div>

          <div className="absolute inset-x-6 bottom-6 flex items-end justify-between opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="text-mono text-white">{project.category}</span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-[var(--color-ink)]">
              →
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-heading text-[clamp(1.25rem,2vw,1.75rem)] text-[var(--color-text)]">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {project.client} · {project.year}
            </p>
          </div>
          <ul className="hidden shrink-0 items-center gap-2 md:flex">
            {project.tags.slice(0, 2).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs text-[var(--color-text-muted)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </motion.article>
  );
}
