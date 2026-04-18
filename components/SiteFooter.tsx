import Link from 'next/link';

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-ink-800/70 bg-ink-950">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <p className="max-w-3xl text-sm leading-6 text-ink-400">
          Stack is an educational and tracking tool. Not medical advice. Consult a licensed
          healthcare provider before starting any protocol.
        </p>
        <div className="mt-6 flex flex-col gap-2 text-sm text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Stack.</p>
          <div className="flex gap-4">
            <Link href="/#waitlist" className="hover:text-accent-400">
              Waitlist
            </Link>
            <a href="mailto:hello@stackpeptides.app" className="hover:text-accent-400">
              hello@stackpeptides.app
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
