import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-md grid min-h-[80svh] place-items-center pt-40 pb-20 text-center">
      <div>
        <p className="text-mono text-[var(--color-accent)]">404</p>
        <h1 className="mt-8 text-display text-[clamp(3rem,10vw,8rem)]">
          Nothing here
          <br />
          to see yet.
        </h1>
        <p className="mt-10 text-lg text-[var(--color-text-muted)]">
          The page you&rsquo;re looking for doesn&rsquo;t exist — or has been moved.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 text-[var(--color-text)]"
        >
          <span className="link-magnetic">Back to the studio</span>
          <span>→</span>
        </Link>
      </div>
    </section>
  );
}
