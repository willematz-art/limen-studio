import type { Metadata } from 'next';
import { ProjectCard } from '@/components/ProjectCard';
import { projects } from '@/lib/projects';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects by Limen Studio — brand, web, film, experience.',
};

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'brand', label: 'Brand' },
  { id: 'web', label: 'Web' },
  { id: 'experience', label: 'Experience' },
  { id: 'film', label: 'Film' },
  { id: 'motion', label: 'Motion' },
] as const;

export default function WorkPage() {
  return (
    <section className="container-lg pt-40 pb-[var(--spacing-section-xl)]">
      <header className="mb-20 max-w-3xl">
        <p className="text-mono text-[var(--color-text-subtle)]">Work · 2021–2026</p>
        <h1 className="mt-6 text-display text-[clamp(3rem,8vw,7rem)]">
          Selected
          <br />
          projects.
        </h1>
        <p className="mt-8 max-w-xl text-lg text-[var(--color-text-muted)]">
          A non-exhaustive look at work we&rsquo;ve shipped over the last five years, grouped
          loosely by discipline. We&rsquo;re always happy to share private case studies on request.
        </p>
      </header>

      {/* Category filter (visual only — would be interactive with client state) */}
      <nav
        aria-label="Project categories"
        className="mb-16 flex flex-wrap items-center gap-3 border-t border-[var(--color-border-subtle)] pt-8"
      >
        {CATEGORIES.map((c) => (
          <button
            type="button"
            key={c.id}
            className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
          >
            {c.label}
          </button>
        ))}
      </nav>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>

      {/* Off-catalogue note */}
      <p className="mt-24 max-w-xl border-t border-[var(--color-border-subtle)] pt-8 text-sm text-[var(--color-text-muted)]">
        A number of our projects remain under NDA and are only shown in discovery calls. If you
        think what you&rsquo;re looking for isn&rsquo;t here, ask us — it might be.
      </p>
    </section>
  );
}
