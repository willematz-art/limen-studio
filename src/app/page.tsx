import Link from 'next/link';
import { HeroScene } from '@/components/HeroScene';
import { ProjectCard } from '@/components/ProjectCard';
import { SectionHeading } from '@/components/SectionHeading';
import { featuredProjects } from '@/lib/projects';

const CLIENTS = [
  'Aurora Institute',
  'Meridian Labs',
  'Solstice Festival',
  'Holdfast',
  'Orbit Sleep',
  'Fondation L.',
  'Maison Cilo',
  'Atelier Prisma',
];

const SERVICES = [
  {
    title: 'Brand systems',
    description:
      'From naming and identity to editorial and product design. We build brands as living systems that survive handoff.',
    items: ['Identity design', 'Typography', 'Editorial', 'Naming', 'Guidelines'],
  },
  {
    title: 'Digital experiences',
    description:
      'Product sites, launch campaigns, microsites, and bespoke web interfaces. Engineered in-house.',
    items: ['Next.js + TypeScript', 'WebGL + R3F', 'Motion design', 'CMS architecture'],
  },
  {
    title: 'Films & motion',
    description:
      'Brand films, product reveals, and motion systems. We shoot, direct, and edit end-to-end.',
    items: ['Direction', 'Cinematography', 'Motion graphics', 'Sound design'],
  },
];

const PROCESS = [
  {
    n: '01',
    title: 'Listen',
    description:
      'Three weeks of discovery. We read everything your team has written, talk to ten people inside and outside your organisation, and map the landscape.',
  },
  {
    n: '02',
    title: 'Frame',
    description:
      'We identify the single question the work has to answer. Every decision afterwards is measured against it.',
  },
  {
    n: '03',
    title: 'Make',
    description:
      'Design and engineering happen in the same room. No throw-overs between teams. Weekly reviews, live in the file.',
  },
  {
    n: '04',
    title: 'Ship',
    description:
      'We handover with documentation your team can maintain for years — and we stay available for the first six months.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ======== HERO ======== */}
      <section className="relative min-h-[100svh] pt-24">
        <HeroScene />

        <div className="container-lg relative z-10 flex min-h-[calc(100svh-6rem)] flex-col justify-center pb-20">
          <p className="text-mono text-[var(--color-accent)]">Design & Technology Studio</p>

          <h1 className="mt-8 text-display text-[clamp(3.5rem,11vw,9.5rem)] leading-[0.92]">
            We build brands
            <br />
            and experiences
            <br />
            <span className="italic">that hold up.</span>
          </h1>

          <p className="mt-10 max-w-xl text-[var(--color-text-muted)] text-lg leading-relaxed">
            Limen is a 12-person studio between Paris and Amsterdam. We partner with teams who
            care about the integrity of what they ship — from institutions to early-stage
            founders.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/work"
              className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm text-[var(--color-ink)] transition-transform hover:scale-[1.02]"
            >
              <span>See selected work</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="/contact"
              className="link-magnetic text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              Start a project
            </Link>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 text-mono text-[var(--color-text-subtle)]">
          Scroll
        </div>
      </section>

      {/* ======== FEATURED WORK ======== */}
      <section className="container-lg py-[var(--spacing-section-lg)]">
        <div className="mb-16 flex items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Selected work · 2024–2026"
            title={
              <>
                A few
                <br />
                recent projects.
              </>
            }
          />
          <Link
            href="/work"
            className="hidden shrink-0 items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)] md:inline-flex"
          >
            View all
            <span>→</span>
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* ======== CLIENT STRIP ======== */}
      <section className="border-y border-[var(--color-border-subtle)] py-16">
        <div className="container-lg">
          <p className="text-mono text-[var(--color-text-subtle)]">
            Institutions, founders, and creative directors we trust us with
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            {CLIENTS.map((c) => (
              <span key={c} className="text-heading text-xl text-[var(--color-text-muted)]">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ======== SERVICES ======== */}
      <section className="container-lg py-[var(--spacing-section-lg)]">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              Three disciplines.
              <br />
              One conversation.
            </>
          }
          description="We don't separate design from engineering, or brand from product. Our teams sit together so your work stays coherent from first sketch to final ship."
        />

        <div className="mt-20 grid gap-12 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="flex flex-col">
              <h3 className="text-heading text-[clamp(1.75rem,2.5vw,2.25rem)] text-[var(--color-text)]">
                {s.title}
              </h3>
              <p className="mt-5 text-[var(--color-text-muted)]">{s.description}</p>
              <ul className="mt-8 flex flex-col gap-3 border-t border-[var(--color-border-subtle)] pt-6">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center justify-between text-sm text-[var(--color-text-muted)]"
                  >
                    <span>{item}</span>
                    <span className="text-[var(--color-accent)]">·</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ======== PROCESS ======== */}
      <section className="bg-[var(--color-surface)] py-[var(--spacing-section-lg)]">
        <div className="container-lg">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                Four phases.
                <br />
                Honest handovers.
              </>
            }
          />

          <div className="mt-20 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.n} className="border-t border-[var(--color-border)] pt-6">
                <span className="text-mono text-[var(--color-accent)]">{p.n}</span>
                <h3 className="mt-4 text-heading text-2xl text-[var(--color-text)]">{p.title}</h3>
                <p className="mt-4 text-sm text-[var(--color-text-muted)]">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======== CTA ======== */}
      <section className="container-lg py-[var(--spacing-section-xl)]">
        <div className="grid gap-16 lg:grid-cols-[2fr,1fr] lg:items-end">
          <div>
            <p className="text-mono text-[var(--color-accent)]">Available — Spring 2026</p>
            <h2 className="mt-6 text-display text-[clamp(3rem,8vw,7rem)]">
              Tell us about
              <br />
              the next thing
              <br />
              you&rsquo;re building.
            </h2>
          </div>
          <div className="flex flex-col gap-6 lg:items-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 text-xl text-[var(--color-text)]"
            >
              <span className="link-magnetic">hello@limen.studio</span>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-[var(--color-border)] transition-all group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-ink)]">
                →
              </span>
            </Link>
            <p className="max-w-sm text-sm text-[var(--color-text-muted)]">
              Our project minimum is around €90,000. We take on roughly one new project every
              eight weeks.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
