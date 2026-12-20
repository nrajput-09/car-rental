import React, { useEffect, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import EditorialProcess from "./components/EditorialProcess/EditorialProcess";
import EditorialCities from "./components/EditorialCities/EditorialCities";
import Footer from "./components/Footer/Footer";
import BookingModal from "./components/BookingModal/BookingModal";
import SavedDrawer from "./components/SavedDrawer/SavedDrawer";
import { PICKUP_HUBS } from "./data/cars";

const getInitialDraft = () => {
  const start = new Date();
  start.setDate(start.getDate() + 1);
  const end = new Date();
  end.setDate(end.getDate() + 3);
  return {
    location: PICKUP_HUBS[0],
    pickup: start.toISOString().split("T")[0],
    dropoff: end.toISOString().split("T")[0],
  };
};

const RAIL_SECTIONS = [
  { id: "home", label: "01" },
  { id: "process", label: "03" },
  { id: "cities", label: "04" },
];

const App = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });
  const [bookingDraft, setBookingDraft] = useState(getInitialDraft);
  const [selectedCar, setSelectedCar] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const targets = RAIL_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter(Boolean);
    if (targets.length === 0) return;

    const onScrollTop = () => {
      if (window.scrollY < 160) setActiveSection("home");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    const obs = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160) {
          setActiveSection("home");
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    targets.forEach((el) => obs.observe(el));
    return () => {
      window.removeEventListener("scroll", onScrollTop);
      obs.disconnect();
    };
  }, []);

  const openGeneralBooking = () => {
    setSelectedCar(null);
    setIsBookingOpen(true);
  };

  const openCarBooking = (car) => {
    setSelectedCar(car);
    setIsBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--ink)] text-[var(--bone)]">
        {/* Top progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-primary"
        />

        <Navbar
          theme={theme}
          setTheme={setTheme}
          onBookClick={openGeneralBooking}
          onOpenSaved={() => setIsSavedOpen(true)}
        />

        {/* Verdant-style right numbered rail */}
        <ol
          aria-label="Section index"
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 gap-2.5 text-xs tabular-nums tracking-wider lg:grid"
        >
          {RAIL_SECTIONS.map((item) => {
            const active = activeSection === item.id;
            return (
              <li key={item.id} className="w-14">
                <a
                  href={`#${item.id}`}
                  className={`flex items-center justify-end gap-2 transition-colors ${
                    active
                      ? "text-zinc-950 dark:text-white font-semibold"
                      : "text-zinc-400 hover:text-zinc-800 dark:text-white/35 dark:hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-[1.5px] bg-current transition-all duration-300 ${
                      active ? "w-6 bg-primary" : "w-3"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ol>

        <main>
          <Hero onBookClick={openGeneralBooking} />
          <EditorialProcess />
          <EditorialCities onBookClick={openGeneralBooking} />
        </main>

        <Footer
          onBookClick={openGeneralBooking}
          onOpenSaved={() => setIsSavedOpen(true)}
        />

        <BookingModal
          car={selectedCar}
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
          bookingDraft={bookingDraft}
          setBookingDraft={setBookingDraft}
        />

        <SavedDrawer
          isOpen={isSavedOpen}
          onClose={() => setIsSavedOpen(false)}
          onSelectCar={openCarBooking}
        />
      </div>
    </MotionConfig>
  );
};

export default App;
