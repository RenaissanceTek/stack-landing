import { SEED_STACKS } from '@/content/stacks';
import { StackCard } from './StackCard';

export function PopularStacks() {
  return (
    <section id="stacks" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Popular stacks</h2>
          <p className="mt-3 text-ink-100/70">
            A starting point. Each protocol links to peptides, dosing, and a reported timeline.
          </p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {SEED_STACKS.map((s) => (
          <StackCard key={s.id} stack={s} />
        ))}
      </div>
    </section>
  );
}
