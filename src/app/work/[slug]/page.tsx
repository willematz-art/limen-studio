import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/lib/projects';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Project not found' };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudy({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const [c1, c2, c3] = project.hero.gradient;
  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <>
      {/* ======== HERO ======== */}
      <section className="relative min-h-[90svh] overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${c1} 0%, ${c2} 50%, ${c3} 100%)`,
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            mixBlendMode: 'overlay',
          }}
          aria-hidden
        />

        <div className="container-lg relative flex min-h-[90svh] flex-col justify-end pb-16 pt-40">
          <div className="flex flex-wrap items-center gap-4 text-mono text-white/80">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.client}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="mt-8 max-w-5xl text-display text-[clamp(2.5rem,7vw,6rem)] text-white">
            {project.title}
          </h1>
          <p className="mt-8 max-w-2xl text-xl text-white/85">{project.summary}</p>
        </div>
      </section>

      {/* ======== META ======== */}
      <section className="container-lg grid gap-12 border-b border-[var(--color-border-subtle)] py-20 md:grid-cols-[2fr,1fr,1fr]">
        <div>
          <p className="text-mono text-[var(--color-text-subtle)]">Tags</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[var(--color-border)] px-4 py-1.5 text-sm text-[var(--color-text-muted)]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-mono text-[var(--color-text-subtle)]">Team</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm text-[var(--color-text-muted)]">
            {project.team.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        {project.awards && (
          <div>
            <p className="text-mono text-[var(--color-text-subtle)]">Awards</p>
            <ul className="mt-4 flex flex-col gap-2 text-sm text-[var(--color-text-muted)]">
              {project.awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* ======== BRIEF + APPROACH ======== */}
      <section className="container-md py-[var(--spacing-section-lg)]">
        <div className="grid gap-20 md:grid-cols-[1fr,2fr]">
          <div>
            <p className="text-mono text-[var(--color-accent)]">The brief</p>
          </div>
          <p className="text-xl leading-relaxed text-[var(--color-text)]">{project.brief}</p>
        </div>

        <div className="mt-24 grid gap-20 md:grid-cols-[1fr,2fr]">
          <div>
            <p className="text-mono text-[var(--color-accent)]">Our approach</p>
          </div>
          <p className="text-xl leading-relaxed text-[var(--color-text)]">{project.approach}</p>
        </div>
      </section>

      {/* ======== VISUAL BREAK ======== */}
      <section aria-hidden className="container-lg py-16">
        <div
          className="h-[60svh] rounded-[var(--radius-xl)]"
          style={{
            background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
          }}
        />
      </section>

      {/* ======== DELIVERABLES ======== */}
      <section className="container-md py-[var(--spacing-section-lg)]">
        <p className="text-mono text-[var(--color-accent)]">What we delivered</p>
        <ul className="mt-10 grid gap-px bg-[var(--color-border-subtle)] md:grid-cols-2">
          {project.deliverables.map((d) => (
            <li
              key={d}
              className="bg-[var(--color-ink)] p-6 text-lg text-[var(--color-text)]"
            >
              {d}
            </li>
          ))}
        </ul>
      </section>

      {/* ======== RESULTS ======== */}
      <section className="container-lg border-y border-[var(--color-border-subtle)] bg-[var(--color-surface)] py-[var(--spacing-section-lg)]">
        <p className="text-mono text-[var(--color-accent)]">Outcomes</p>
        <div className="mt-12 grid gap-16 md:grid-cols-3">
          {project.results.map((r) => (
            <div key={r.label}>
              <p className="text-display text-[clamp(3rem,6vw,5rem)] text-[var(--color-text)]">
                {r.value}
              </p>
              <p className="mt-4 text-sm text-[var(--color-text-muted)]">{r.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ======== NEXT PROJECT ======== */}
      {nextProject && (
        <section className="container-lg py-[var(--spacing-section-xl)]">
          <Link
            href={`/work/${nextProject.slug}`}
            className="group block"
          >
            <p className="text-mono text-[var(--color-text-subtle)]">Next project</p>
            <h3 className="mt-6 text-display text-[clamp(2.5rem,6vw,5rem)] text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-text)]">
              {nextProject.title}
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-4">
                {' '}→
              </span>
            </h3>
          </Link>
        </section>
      )}
    </>
  );
}
