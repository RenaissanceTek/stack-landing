import Link from 'next/link';

export function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent-400">
            Peptide protocols
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Peptide protocols, tracked properly.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-100/80">
            A curated library of peptide stacks, reconstitution math that is actually correct, and
            a view of how your progress compares to everyone else running the same protocol.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#waitlist"
              className="inline-flex items-center justify-center rounded-md bg-accent-500 px-5 py-3 text-base font-medium text-ink-950 hover:bg-accent-400"
            >
              Join waitlist
            </Link>
            <Link
              href="/protocols"
              className="inline-flex items-center justify-center rounded-md border border-ink-700 bg-ink-900/60 px-5 py-3 text-base font-medium text-ink-100 hover:border-accent-500 hover:text-accent-400"
            >
              Browse protocols
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
