import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Heart, Trash2, X } from "lucide-react";
import { CARS, formatINR } from "../../data/cars";

const SavedDrawer = ({ isOpen, onClose, onSelectCar }) => {
  const [tab, setTab] = useState("bookings");
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!isOpen) return;
    try {
      setBookings(
        JSON.parse(localStorage.getItem("car_rental_website_bookings") || "[]")
      );
      setFavorites(
        JSON.parse(localStorage.getItem("car_rental_website_favorites") || "[]")
      );
    } catch {
      setBookings([]);
      setFavorites([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const removeBooking = (id) => {
    const next = bookings.filter((b) => b.id !== id);
    setBookings(next);
    try {
      localStorage.setItem("car_rental_website_bookings", JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const favoriteCars = CARS.filter((c) => favorites.includes(c.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved trips and favorites"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-zinc-200 dark:border-white/10 bg-surface-light dark:bg-surface-dark shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-6 py-5">
              <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">
                My Activity
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved drawer"
                className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 border-b border-zinc-200 dark:border-white/10 p-4">
              <button
                type="button"
                onClick={() => setTab("bookings")}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold transition-colors ${
                  tab === "bookings"
                    ? "bg-primary text-obsidian"
                    : "bg-canvas dark:bg-obsidian text-zinc-600 dark:text-zinc-300"
                }`}
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                Bookings ({bookings.length})
              </button>
              <button
                type="button"
                onClick={() => setTab("favorites")}
                className={`inline-flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold transition-colors ${
                  tab === "favorites"
                    ? "bg-primary text-obsidian"
                    : "bg-canvas dark:bg-obsidian text-zinc-600 dark:text-zinc-300"
                }`}
              >
                <Heart className="h-3.5 w-3.5" />
                Saved ({favoriteCars.length})
              </button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-5"
            >
              {tab === "bookings" ? (
                bookings.length === 0 ? (
                  <p className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
                    No saved bookings yet. Reserve any car to see it here!
                  </p>
                ) : (
                  bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-canvas dark:bg-obsidian p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-bold text-zinc-900 dark:text-white">
                            {b.carName}
                          </p>
                          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {b.pickup} → {b.dropoff}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeBooking(b.id)}
                          aria-label="Remove booking"
                          className="rounded-full p-1.5 text-zinc-400 hover:bg-red-500/10 hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-xs">
                        <span className="rounded-full bg-primary/15 px-2.5 py-0.5 font-semibold text-amber-700 dark:text-primary">
                          {b.driveMode === "self" ? "Self-Drive" : "With Driver"}
                          {b.extraDrivers > 0 ? ` +${b.extraDrivers}` : ""}
                        </span>
                        <span className="font-display text-base font-bold text-zinc-900 dark:text-white">
                          {formatINR(b.total)}
                        </span>
                      </div>
                    </div>
                  ))
                )
              ) : favoriteCars.length === 0 ? (
                <p className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
                  Tap the heart icon on any car card to save your favorites.
                </p>
              ) : (
                favoriteCars.map((car) => (
                  <div
                    key={car.id}
                    className="flex items-center gap-3 rounded-2xl border border-zinc-200 dark:border-white/10 bg-canvas dark:bg-obsidian p-3"
                  >
                    <div className="studio-blend flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg p-1">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold text-zinc-900 dark:text-white">
                        {car.name}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {formatINR(car.price)}/day
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectCar(car);
                      }}
                      className="button-primary px-3 py-1.5 text-[11px]"
                    >
                      Book
                    </button>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SavedDrawer;
