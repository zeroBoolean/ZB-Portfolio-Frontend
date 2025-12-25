import Link from "next/link";
import ThemeToggle from "../shared/ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-[#070A12]/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="h-4 w-4 rounded-md bg-gradient-to-r from-fuchsia-600 via-violet-600 to-sky-600" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold">Nova Web Studio</div>
            <div className="text-xs text-slate-500 dark:text-white/60">
              Design · Next.js · Growth
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex dark:text-white/70">
          <a className="hover:text-slate-900 dark:hover:text-white" href="#services">Services</a>
          <a className="hover:text-slate-900 dark:hover:text-white" href="#work">Work</a>
          <a className="hover:text-slate-900 dark:hover:text-white" href="#process">Process</a>
          <a className="hover:text-slate-900 dark:hover:text-white" href="#faq">FAQ</a>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="#contact"
            className="hidden rounded-xl border border-slate-200 bg-white/70 px-4 py-2 text-sm text-slate-700 shadow-sm hover:bg-white md:inline-flex
                       dark:border-white/15 dark:bg-white/5 dark:text-white/90 dark:hover:bg-white/10"
          >
            Book a call
          </Link>
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800
                       dark:bg-white dark:text-[#0B0F17] dark:hover:bg-white/90"
          >
            Get a quote
          </Link>
        </div>
      </div>
    </header>
  );
}
