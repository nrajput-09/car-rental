import React from "react";
import { ArrowUpRight } from "lucide-react";
import Logo from "../Logo/Logo";

const EXPLORE_LINKS = [
  { title: "Home", link: "#home" },
  { title: "Fleet", link: "#fleet" },
  { title: "Process", link: "#process" },
  { title: "Cities", link: "#cities" },
];

const Footer = ({ onBookClick, onOpenSaved }) => {
  return (
    <footer className="overflow-hidden border-t hairline bg-[var(--ink)]">
      <div className="mx-auto w-full max-w-[1680px] px-5 pt-16 pb-10 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="space-y-4 md:col-span-6">
            <Logo size="lg" />
            <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-white/60">
              A scroll-driven editorial car rental concept built for India —
              featuring pinned dual-easing motion, localized rupee pricing, and
              Self-Drive / With Driver booking flows.
            </p>
            <p className="text-xs text-zinc-500 dark:text-white/45">
              Portfolio demo · Bookings &amp; favorites run locally in your
              browser.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-6 md:justify-items-end">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-white/50">
                Sections
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-700 dark:text-white/80">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.link}
                      className="transition-colors hover:text-amber-700 dark:hover:text-primary"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-white/50">
                Actions
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-zinc-700 dark:text-white/80">
                <li>
                  <button
                    type="button"
                    onClick={onBookClick}
                    className="inline-flex items-center gap-1 transition-colors hover:text-amber-700 dark:hover:text-primary"
                  >
                    Reserve a car
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenSaved}
                    className="inline-flex items-center gap-1 transition-colors hover:text-amber-700 dark:hover:text-primary"
                  >
                    Saved activity
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t hairline pt-8">
          <p
            aria-hidden="true"
            className="select-none font-display text-[clamp(2.6rem,11.5vw,9.5rem)] font-black lowercase leading-[0.86] tracking-tight text-zinc-900/10 dark:text-white/10"
          >
            car rental
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-zinc-500 dark:text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} car rental · Portfolio Demo</p>
          <p>React · Tailwind CSS · Unbounded + DM Sans · Framer Motion · Lenis</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
