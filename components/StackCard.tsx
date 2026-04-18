import Link from 'next/link';
import type { SeedStack } from '@/content/stacks';

export function StackCard({ stack }: { stack: SeedStack }) {
  const timeline = stack.timelineWeeks;
  const firstWeek = timeline[0]?.week;
  const lastWeek = timeline[timeline.length - 1]?.week;
  const range = firstWeek && lastWeek ? `~${firstWeek}-${lastWeek} weeks` : '';

  return (
    <Link
      href={`/protocols/${stack.id}`}
      className="group flex flex-col rounded-xl border border-ink-800 bg-ink-900/60 p-6 transition hover:border-accent-500/60"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full border border-accent-500/40 bg-accent-500/10 px-2.5 py-0.5 text-xs font-medium text-accent-400">
          {stack.goal}
        </span>
        {range && <span className="text-xs text-ink-400">{range}</span>}
      </div>
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink-50 group-hover:text-accent-400">
        {stack.name}
      </h3>
      <p className="mt-2 text-sm leading-6 text-ink-100/70">{stack.summary}</p>
      <ul className="mt-4 space-y-1 text-sm text-ink-100/80">
        {stack.peptides.map((p) => (
          <li key={p.name} className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
            <span>
              {p.name} <span className="text-ink-400">- {p.doseRange}, {p.frequency}</span>
            </span>
          </li>
        ))}
      </ul>
      <span className="mt-6 text-sm font-medium text-accent-400 group-hover:underline">
        View protocol -&gt;
      </span>
    </Link>
  );
}
