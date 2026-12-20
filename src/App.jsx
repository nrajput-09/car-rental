import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import EditorialFleet from "./components/EditorialFleet/EditorialFleet";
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
  { id: "home", num: "01", href: "#home" },
  { id: "ready", num: "02", href: "#home" },
  { id: "fleet", num: "03", href: "#fleet" },
  { id: "process", num: "04", href: "#process" },
  { id: "cities", num: "05", href: "#cities" },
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
  const [activeNum, setActiveNum] = useState("01");
  const lenisRef = useRef(null);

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
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lock background page scroll & pause Lenis while any modal/drawer is open
  useEffect(() => {
    const locked = isBookingOpen || isSavedOpen;
    if (locked) {
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [isBookingOpen, isSavedOpen]);

  // Deterministic scroll-spy for exact 01 -> 02 -> 03 -> 04 -> 05 numbering
  useEffect(() => {
    const updateActive = () => {
      const y = window.scrollY;
      const mid = window.innerHeight * 0.42;

      const citiesEl = document.getElementById("cities");
      const processEl = document.getElementById("process");
      const fleetEl = document.getElementById("fleet");
      const homeEl = document.getElementById("home");

      if (citiesEl && citiesEl.getBoundingClientRect().top <= mid) {
        setActiveNum("05");
        return;
      }
      if (processEl && processEl.getBoundingClientRect().top <= mid) {
        setActiveNum("04");
        return;
      }
      if (fleetEl && fleetEl.getBoundingClientRect().top <= mid) {
        setActiveNum("03");
        return;
      }
      if (homeEl) {
        const range = Math.max(1, homeEl.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -homeEl.getBoundingClientRect().top / range));
        setActiveNum(progress >= 0.36 ? "02" : "01");
        return;
      }
      setActiveNum(y < 100 ? "01" : "02");
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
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

  const handleRailClick = (e, item) => {
    if (item.id === "ready") {
      e.preventDefault();
      const homeEl = document.getElementById("home");
      if (homeEl) {
        const targetY =
          Math.max(0, homeEl.offsetHeight - window.innerHeight) * 0.78;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  const activeNavId =
    activeNum === "03"
      ? "fleet"
      : activeNum === "04"
      ? "process"
      : activeNum === "05"
      ? "cities"
      : "home";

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
          activeId={activeNavId}
          onBookClick={openGeneralBooking}
          onOpenSaved={() => setIsSavedOpen(true)}
        />

        {/* Exact sequential right rail: 01 -> 02 -> 03 -> 04 -> 05 */}
        <ol
          aria-label="Section index"
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 gap-2.5 text-xs tabular-nums tracking-wider lg:grid"
        >
          {RAIL_SECTIONS.map((item) => {
            const active = activeNum === item.num;
            return (
              <li key={item.id} className="w-14">
                <a
                  href={item.href}
                  onClick={(e) => handleRailClick(e, item)}
                  className={`flex items-center justify-end gap-2 transition-colors ${
                    active
                      ? "font-semibold text-zinc-950 dark:text-white"
                      : "text-zinc-400 hover:text-zinc-800 dark:text-white/35 dark:hover:text-white"
                  }`}
                >
                  <span>{item.num}</span>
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
          <EditorialFleet onSelectCar={openCarBooking} />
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
