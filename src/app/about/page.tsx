import type { Metadata } from 'next';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Studio',
  description:
    'About Limen — a 12-person design & technology studio between Paris and Amsterdam.',
};

const TEAM = [
  { name: 'Louise Varga', role: 'Founder · Creative Direction', location: 'Paris' },
  { name: 'Noah Chen', role: 'Founder · Director of Engineering', location: 'Amsterdam' },
  { name: 'Alba Ferreira', role: 'Design Director', location: 'Paris' },
  { name: 'Matt Osuji', role: 'Principal Designer', location: 'Amsterdam' },
  { name: 'Iman Qureshi', role: 'Senior Motion Designer', location: 'Paris' },
  { name: 'Lena Wolf', role: 'Senior Web Engineer', location: 'Amsterdam' },
  { name: 'Oscar Henley', role: 'Type Designer', location: 'Remote' },
  { name: 'Elif Demir', role: 'Producer', location: 'Paris' },
];

const VALUES = [
  {
    title: 'Craft over speed',
    body: 'We ship when the work is right, not when the deadline says so. We build timelines that make this possible, and we refund days we don\'t need.',
  },
  {
    title: 'Clarity over cleverness',
    body: 'If a smart idea needs a caption, it\'s not a smart idea. We spend the time it takes to make the simple thing look inevitable.',
  },
  {
    title: 'Document everything',
    body: 'Every design decision, every line of code, every file naming convention. Your team should be able to extend our work after we\'re gone.',
  },
  {
    title: 'Say no, gently',
    body: 'We turn down projects every quarter — misalignment on values, impossible timelines, or work we don\'t believe in. It makes the yes\'s honest.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ======== HERO ======== */}
      <section className="container-lg pt-40 pb-[var(--spacing-section-lg)]">
        <p className="text-mono text-[var(--color-accent)]">The studio · Est. 2019</p>
        <h1 className="mt-8 text-display text-[clamp(3.5rem,10vw,9rem)]">
          A studio built
          <br />
          around the work.
        </h1>
        <p className="mt-12 max-w-2xl text-xl text-[var(--color-text-muted)] leading-relaxed">
          We are twelve designers, engineers, and producers working between Paris and Amsterdam.
          We don&rsquo;t grow unless it makes the work better. We don&rsquo;t take on projects we
          don&rsquo;t believe in. We&rsquo;ve been doing this since 2019.
        </p>
      </section>

      {/* ======== MANIFESTO ======== */}
      <section className="container-md py-[var(--spacing-section-lg)]">
        <SectionHeading
          eyebrow="What we believe"
          title={
            <>
              Four things
              <br />
              we try to live by.
            </>
          }
        />

        <dl className="mt-24 grid gap-16 md:grid-cols-2">
          {VALUES.map((v) => (
            <div key={v.title} className="border-t border-[var(--color-border-subtle)] pt-8">
              <dt className="text-heading text-2xl text-[var(--color-text)]">{v.title}</dt>
              <dd className="mt-5 text-[var(--color-text-muted)] leading-relaxed">{v.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ======== TEAM ======== */}
      <section className="bg-[var(--color-surface)] py-[var(--spacing-section-lg)]">
        <div className="container-lg">
          <SectionHeading
            eyebrow="The team"
            title={
              <>
                Twelve people,
                <br />
                two cities.
              </>
            }
          />

          <ul className="mt-20 grid gap-px bg-[var(--color-border-subtle)] md:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((p) => (
              <li key={p.name} className="bg-[var(--color-surface)] p-8">
                <p className="text-heading text-xl text-[var(--color-text)]">{p.name}</p>
                <p className="mt-3 text-sm text-[var(--color-text-muted)]">{p.role}</p>
                <p className="mt-2 text-xs text-[var(--color-text-subtle)]">{p.location}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ======== CAREERS ======== */}
      <section id="careers" className="container-lg py-[var(--spacing-section-lg)]">
        <div className="grid gap-16 lg:grid-cols-[1fr,1.5fr]">
          <SectionHeading eyebrow="Careers" title="Open positions" />
          <div>
            <p className="text-[var(--color-text-muted)]">
              We hire rarely and carefully. We look for designers and engineers who are as
              invested in the craft as we are, and who don&rsquo;t mind saying the work
              isn&rsquo;t good yet.
            </p>
            <div className="mt-10">
              <a
                href="mailto:hello@limen.studio?subject=Open%20application"
                className="group inline-flex items-center gap-3 text-lg text-[var(--color-text)]"
              >
                <span className="link-magnetic">Send a portfolio</span>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-[var(--color-border)] transition-all group-hover:border-[var(--color-accent)] group-hover:bg-[var(--color-accent)] group-hover:text-[var(--color-ink)]">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
