import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-black/10 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-lg border border-black/10 bg-white text-sm font-semibold text-black">
            EX
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-black">EXAGONE X</div>
            <div className="text-xs text-black/60">Build with AI (DRC)</div>
          </div>
        </Link>

        <nav className="flex items-center gap-2 text-sm">
          <Link
            href="/learn"
            className="rounded-md px-3 py-2 text-black/70 hover:bg-black/[0.04] hover:text-black"
          >
            Learn
          </Link>
          <a
            href="https://wa.me/?text=EXAGONE%20X%20%E2%80%94%20Learn%20AI%20and%20build%20projects%3A%20"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-black/10 px-3 py-2 text-black/80 hover:bg-black/[0.03]"
          >
            Share
          </a>
        </nav>
      </div>
    </header>
  );
}
