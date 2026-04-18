import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SEED_STACKS, getStackById } from '@/content/stacks';
import { Disclaimer } from '@/components/Disclaimer';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return SEED_STACKS.map((s) => ({ slug: s.id }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const stack = getStackById(params.slug);
  if (!stack) {
    return { title: 'Protocol not found' };
  }
  const description = `${stack.name} protocol: ${stack.summary} Dose ranges, frequency, and reported timeline.`;
  return {
    title: `${stack.name} protocol`,
    description,
    alternates: { canonical: `/protocols/${stack.id}` },
    openGraph: {
      title: `${stack.name} protocol | Stack`,
      description,
      url: `/protocols/${stack.id}`,
    },
  };
}

export default function ProtocolPage({ params }: { params: Params }) {
  const stack = getStackById(params.slug);
  if (!stack) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <nav className="mb-6 text-sm text-ink-400">
        <Link href="/protocols" className="hover:text-accent-400">
          Protocols
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink-100/80">{stack.name}</span>
      </nav>

      <div className="mb-6">
        <Disclaimer />
      </div>

      <header className="mb-10">
        <span className="inline-block rounded-full border border-accent-500/40 bg-accent-500/10 px-2.5 py-0.5 text-xs font-medium text-accent-400">
          {stack.goal}
        </span>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{stack.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-ink-100/80">{stack.summary}</p>
      </header>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold tracking-tight">Peptides</h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-ink-800">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="bg-ink-900/80 text-ink-400">
              <tr>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Dose range</th>
                <th className="px-4 py-3 font-medium">Frequency</th>
                <th className="px-4 py-3 font-medium">Route</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-800 bg-ink-950">
              {stack.peptides.map((p) => (
                <tr key={p.name}>
                  <td className="px-4 py-3 font-medium text-ink-50">{p.name}</td>
                  <td className="px-4 py-3 text-ink-100/80">{p.doseRange}</td>
                  <td className="px-4 py-3 text-ink-100/80">{p.frequency}</td>
                  <td className="px-4 py-3 text-ink-100/80">{p.route}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold tracking-tight">Reported timeline</h2>
        <p className="mt-2 text-sm text-ink-400">
          User-reported effects. Individual results vary. Not guarantees.
        </p>
        <ol className="mt-4 space-y-3">
          {stack.timelineWeeks.map((t) => (
            <li
              key={t.week}
              className="flex items-start gap-4 rounded-xl border border-ink-800 bg-ink-900/60 p-4"
            >
              <div className="shrink-0 rounded-md bg-accent-500/10 px-3 py-1 text-sm font-semibold text-accent-400">
                Week {t.week}
              </div>
              <p className="text-ink-100/85">{t.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold tracking-tight">Research sources</h2>
        <ul className="mt-4 space-y-2 text-sm text-ink-100/80">
          {stack.sources.map((s, i) => (
            <li key={i}>
              {s.url ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-400 hover:underline"
                >
                  {s.label}
                </a>
              ) : (
                <span className="text-ink-400">{s.label}</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-ink-800 bg-ink-900/60 p-6">
        <h2 className="text-xl font-semibold tracking-tight">Track this protocol in Stack</h2>
        <p className="mt-2 text-ink-100/70">
          Log doses, see your timeline vs community, and get reconstitution math done for you.
        </p>
        <div className="mt-4">
          <Link
            href="/#waitlist"
            className="inline-flex items-center justify-center rounded-md bg-accent-500 px-5 py-3 text-base font-medium text-ink-950 hover:bg-accent-400"
          >
            Join waitlist
          </Link>
        </div>
      </section>
    </article>
  );
}
