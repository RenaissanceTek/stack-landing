import Link from 'next/link';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink-800/70 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-sm bg-accent-500" aria-hidden="true" />
          <span className="text-lg font-semibold tracking-tight">Stack</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm sm:gap-6">
          <Link href="/#stacks" className="text-ink-100 hover:text-accent-400">
            Stacks
          </Link>
          <Link href="/#how" className="hidden text-ink-100 hover:text-accent-400 sm:inline">
            How it works
          </Link>
          <Link
            href="/#waitlist"
            className="rounded-md bg-accent-500 px-3 py-1.5 font-medium text-ink-950 hover:bg-accent-400"
          >
            Join waitlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
