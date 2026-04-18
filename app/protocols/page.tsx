import type { Metadata } from 'next';
import { SEED_STACKS } from '@/content/stacks';
import { StackCard } from '@/components/StackCard';
import { Disclaimer } from '@/components/Disclaimer';

export const metadata: Metadata = {
  title: 'Peptide protocols',
  description:
    'Browse curated peptide protocols for recovery, fat loss, skin, and growth hormone. Dose ranges, frequency, and reported timelines.',
  alternates: { canonical: '/protocols' },
  openGraph: {
    title: 'Peptide protocols | Stack',
    description:
      'Curated peptide protocols for recovery, fat loss, skin, and growth hormone.',
    url: '/protocols',
  },
};

export default function ProtocolsIndex() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Peptide protocols</h1>
        <p className="mt-3 text-ink-100/70">
          Curated stacks with dose ranges, frequency, and reported timelines.
        </p>
      </div>
      <div className="mb-8">
        <Disclaimer />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {SEED_STACKS.map((s) => (
          <StackCard key={s.id} stack={s} />
        ))}
      </div>
    </div>
  );
}
