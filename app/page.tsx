import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { WhyStack } from '@/components/WhyStack';
import { PopularStacks } from '@/components/PopularStacks';
import { HowItWorks } from '@/components/HowItWorks';
import { Waitlist } from '@/components/Waitlist';

export const metadata: Metadata = {
  title: 'Peptide protocol tracker and community outcomes',
  description:
    'Stack is a peptide protocol tracker. Curated stacks, reconstitution math, and community outcomes for recovery, fat loss, skin, and GH protocols.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Stack | Peptide protocol tracker',
    description: 'Curated peptide stacks, reconstitution math, community outcomes.',
    url: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyStack />
      <PopularStacks />
      <HowItWorks />
      <Waitlist />
    </>
  );
}
