import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Heart } from "lucide-react";
import { CARS, FLEET_CATEGORIES, formatINR } from "../../data/cars";

const EditorialFleet = ({ onSelectCar }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("car_rental_website_favorites") || "[]");
    } catch {
      return [];
    }
  });

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        localStorage.setItem("car_rental_website_favorites", JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const filteredCars = useMemo(() => {
    if (activeCategory === "All") return CARS;
    return CARS.filter((car) => car.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="fleet"
      className="border-t hairline bg-[var(--ink-deep)] py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-white/60">
              <span className="font-semibold text-amber-700 dark:text-primary">03</span>
              <span className="h-px w-8 bg-zinc-400/50 dark:bg-white/25" />
              Fleet
            </p>
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl">
              Ten Indian icons.
              <br />
              Ready to <span className="text-amber-700 dark:text-primary">drive.</span>
            </h2>
          </div>

          {/* Hairline category tabs */}
          <div
            className="flex flex-wrap gap-5 border-b hairline pb-2"
            role="tablist"
            aria-label="Filter vehicles by category"
          >
            {FLEET_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-zinc-950 dark:text-white"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-white/50 dark:hover:text-white"
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="fleetTabLine"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-[9px] h-[2px] bg-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline editorial grid — zero SaaS card boxes */}
        <motion.div
          layout
          className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => {
              const isFav = favorites.includes(car.id);
              return (
                <motion.article
                  layout
                  key={car.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: false, amount: 0.12 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => onSelectCar(car)}
                  className="group cursor-pointer border-b hairline pb-7"
                >
                  <div className="studio-blend relative flex h-56 items-center justify-center overflow-hidden rounded-sm p-5 sm:h-60">
                    <button
                      type="button"
                      onClick={(e) => toggleFavorite(e, car.id)}
                      aria-label={
                        isFav ? `Remove ${car.name}` : `Save ${car.name}`
                      }
                      className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-zinc-700 backdrop-blur-sm transition-colors hover:bg-white hover:text-amber-600"
                    >
                      <Heart
                        className={`h-4 w-4 ${
                          isFav ? "fill-amber-500 text-amber-500" : ""
                        }`}
                      />
                    </button>

                    <img
                      src={car.image}
                      alt={car.name}
                      className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                      {car.name}
                    </h3>
                    <span className="shrink-0 font-display text-base font-semibold text-amber-700 dark:text-primary">
                      {formatINR(car.price)}
                      <span className="font-sans text-[11px] font-normal text-zinc-500 dark:text-white/50">
                        /day
                      </span>
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-500 dark:text-white/55">
                    <span>
                      {car.category} · {car.seats} seats · {car.fuel} ·{" "}
                      {car.mileage}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-medium text-zinc-900 dark:text-white transition-transform duration-200 group-hover:translate-x-0.5">
                      Book
                      <ArrowUpRight className="h-3.5 w-3.5 text-amber-700 dark:text-primary" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default EditorialFleet;
