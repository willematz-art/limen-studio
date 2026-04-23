'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';

const BUDGETS = ['< €50k', '€50k–150k', '€150k–500k', '€500k+'] as const;
const SERVICES = ['Brand', 'Web / product', 'Film / motion', 'Full system'] as const;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // Placeholder — in prod, wire to your inbox (Resend, Formspree, API route)
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <section className="container-lg pt-40 pb-[var(--spacing-section-xl)]">
      <div className="grid gap-16 lg:grid-cols-[1fr,1.2fr]">
        <div>
          <p className="text-mono text-[var(--color-accent)]">Say hello</p>
          <h1 className="mt-8 text-display text-[clamp(3rem,8vw,6.5rem)]">
            Tell us
            <br />
            what you&rsquo;re
            <br />
            making.
          </h1>

          <div className="mt-14 flex flex-col gap-8 text-lg text-[var(--color-text)]">
            <a href="mailto:hello@limen.studio" className="link-magnetic">
              hello@limen.studio
            </a>
            <a href="tel:+33100000000" className="link-magnetic text-[var(--color-text-muted)]">
              +33 1 00 00 00 00
            </a>
          </div>

          <div className="mt-20 border-t border-[var(--color-border-subtle)] pt-10">
            <p className="text-mono text-[var(--color-text-subtle)]">Paris</p>
            <p className="mt-3 text-[var(--color-text-muted)]">
              [Street]
              <br />
              75011 Paris · France
            </p>
          </div>
          <div className="mt-10">
            <p className="text-mono text-[var(--color-text-subtle)]">Amsterdam</p>
            <p className="mt-3 text-[var(--color-text-muted)]">
              [Straat]
              <br />
              1015 BV Amsterdam · The Netherlands
            </p>
          </div>
        </div>

        <div>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[var(--radius-lg)] border border-[var(--color-accent)] bg-[var(--color-accent-glow)] p-10"
            >
              <p className="text-mono text-[var(--color-accent)]">Received</p>
              <h2 className="mt-4 text-heading text-3xl text-[var(--color-text)]">
                Thanks. We&rsquo;ll reply within two business days.
              </h2>
              <p className="mt-6 text-sm text-[var(--color-text-muted)]">
                We read every message. If what you sent is a fit, you&rsquo;ll hear from either
                Louise or Noah by email.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10"
            >
              <FormField label="Name" name="name" required />
              <FormField label="Company" name="company" />
              <FormField label="Email" name="email" type="email" required />

              <fieldset className="flex flex-col gap-4">
                <legend className="text-mono text-[var(--color-text-subtle)]">
                  What are we helping with?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s) => (
                    <label
                      key={s}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm has-[:checked]:border-[var(--color-accent)] has-[:checked]:text-[var(--color-accent)]"
                    >
                      <input
                        type="checkbox"
                        name="services"
                        value={s}
                        className="sr-only"
                      />
                      {s}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="flex flex-col gap-4">
                <legend className="text-mono text-[var(--color-text-subtle)]">
                  Approximate budget
                </legend>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <label
                      key={b}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 text-sm has-[:checked]:border-[var(--color-accent)] has-[:checked]:text-[var(--color-accent)]"
                    >
                      <input
                        type="radio"
                        name="budget"
                        value={b}
                        className="sr-only"
                      />
                      {b}
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="flex flex-col gap-3">
                <span className="text-mono text-[var(--color-text-subtle)]">Tell us about it</span>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="A few sentences about the project, constraints, and timeline is enough."
                  className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-ink)] p-4 text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus-visible:border-[var(--color-accent)]"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-[var(--color-accent)] px-6 py-4 text-sm text-[var(--color-ink)] transition-transform hover:scale-[1.02] disabled:opacity-60"
              >
                {loading ? 'Sending…' : (
                  <>
                    Send <span>→</span>
                  </>
                )}
              </button>

              <p className="text-xs text-[var(--color-text-subtle)]">
                By submitting, you consent to us processing your message in line with our
                <a href="/privacy" className="link-magnetic ml-1">privacy policy</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  name,
  type = 'text',
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-3">
      <span className="text-mono text-[var(--color-text-subtle)]">
        {label}
        {required && <span className="ml-1 text-[var(--color-accent)]">·</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-ink)] p-4 text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus-visible:border-[var(--color-accent)]"
      />
    </label>
  );
}
