import React, { useEffect, useState } from "react";
import { ArrowUp, Bookmark, Menu, Moon, Sun, X } from "lucide-react";
import ResponsiveMenu from "./ResponsiveMenu";
import Logo from "../Logo/Logo";

export const Navlinks = [
  { id: "home", name: "Home", link: "#home" },
  { id: "fleet", name: "Fleet", link: "#fleet" },
  { id: "process", name: "Process", link: "#process" },
  { id: "cities", name: "Cities", link: "#cities" },
];

const Navbar = ({ theme, setTheme, onBookClick, onOpenSaved }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 160) setActiveId("home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Navlinks.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b hairline bg-canvas/95 dark:bg-obsidian/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1680px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
        <a
          href="#home"
          onClick={() => setActiveId("home")}
          aria-label="car rental home"
          className="shrink-0"
        >
          <Logo />
        </a>

        {/* Clean minimal centered links (Verdant style) */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-8 lg:gap-11">
            {Navlinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.link}
                    onClick={() => setActiveId(item.id)}
                    className={`border-b-[1.5px] py-1.5 text-[14.5px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "border-zinc-900 text-zinc-950 dark:border-white dark:text-white"
                        : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-white/65 dark:hover:text-white"
                    }`}
                  >
                    {item.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right actions — crisp white pill CTA like Verdant */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label="Open saved bookings and favorites"
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-900/10 hover:text-zinc-950 dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Bookmark className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-600 transition-colors hover:bg-zinc-900/10 hover:text-zinc-950 dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onBookClick}
            className="ml-1 hidden items-center gap-2 rounded-full bg-zinc-950 px-4 py-1.5 text-sm font-medium text-white transition-transform hover:scale-[1.03] dark:bg-white dark:text-obsidian sm:inline-flex whitespace-nowrap"
          >
            Reserve
            <ArrowUp className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setShowMenu((prev) => !prev)}
            aria-label={showMenu ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full text-zinc-900 dark:text-white md:hidden"
          >
            {showMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <ResponsiveMenu
        showMenu={showMenu}
        onClose={() => setShowMenu(false)}
        onBookClick={() => {
          setShowMenu(false);
          onBookClick();
        }}
      />
    </header>
  );
};

export default Navbar;
