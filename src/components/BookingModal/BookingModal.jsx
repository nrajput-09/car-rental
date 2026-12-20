import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Calendar,
  Car,
  CheckCircle2,
  Fuel,
  Gauge,
  Minus,
  Phone,
  Plus,
  ShieldPlus,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { formatINR, PICKUP_HUBS } from "../../data/cars";

const ADD_ONS = [
  {
    id: "full-cover",
    label: "Zero-deductible cover",
    detail: "Complete damage & theft protection",
    price: 450,
    perDay: true,
    Icon: ShieldPlus,
  },
  {
    id: "express-drop",
    label: "Doorstep / airport delivery",
    detail: "Handover at your home, hotel, or terminal",
    price: 800,
    perDay: false,
    Icon: Sparkles,
  },
];

const DRIVER_PER_DAY = 600;
const EXTRA_DRIVER_PER_DAY = 300;

const BookingModal = ({ car, isOpen, onClose, bookingDraft, setBookingDraft }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [driveMode, setDriveMode] = useState("self"); // "self" | "chauffeur"
  const [extraDrivers, setExtraDrivers] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen, car]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const toggleAddOn = (id) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const startMs = new Date(bookingDraft.pickup).getTime();
  const endMs = new Date(bookingDraft.dropoff).getTime();
  const rawDays = Math.ceil((endMs - startMs) / (1000 * 60 * 60 * 24));
  const days = Number.isFinite(rawDays) && rawDays > 0 ? rawDays : 1;
  const dailyRate = car?.price ?? 2600;
  const baseTotal = days * dailyRate;
  const driverFee = driveMode === "chauffeur" ? DRIVER_PER_DAY * days : 0;
  const extraDriverFee =
    driveMode === "self" ? extraDrivers * EXTRA_DRIVER_PER_DAY * days : 0;
  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const item = ADD_ONS.find((a) => a.id === id);
    if (!item) return sum;
    return sum + (item.perDay ? item.price * days : item.price);
  }, 0);
  const total = baseTotal + driverFee + extraDriverFee + addOnsTotal;

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem("car_rental_website_bookings") || "[]");
      existing.unshift({
        id: `${Date.now()}`,
        carId: car?.id || "any",
        carName: car?.name || "selected vehicle",
        driveMode,
        extraDrivers: driveMode === "self" ? extraDrivers : 0,
        pickup: bookingDraft.pickup,
        dropoff: bookingDraft.dropoff,
        location: bookingDraft.location,
        name,
        total,
      });
      localStorage.setItem("car_rental_website_bookings", JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage errors
    }
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-zinc-200 dark:border-white/10 bg-surface-light dark:bg-surface-dark shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-zinc-200 dark:border-white/10 bg-surface-light/95 dark:bg-surface-dark/95 px-6 py-5 backdrop-blur-md">
              <div>
                <h2
                  id="booking-modal-title"
                  className="font-display text-2xl font-bold text-zinc-900 dark:text-white"
                >
                  {car ? `Reserve ${car.name}` : "Book a vehicle"}
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {car
                    ? `${car.category} · ${car.year} · ${formatINR(dailyRate)}/day · FASTag ready`
                    : "Choose your dates, drive mode, and Indian city hub."}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="rounded-full p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center px-6 py-12 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-2xl font-bold">
                  Booking request saved
                </h3>
                <p className="mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">
                  Thanks{name ? `, ${name}` : ""}. Your{" "}
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    {driveMode === "self" ? "Self-Drive" : "With Driver"}
                  </span>{" "}
                  request for{" "}
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    {car ? car.name : "your selected vehicle"}
                  </span>{" "}
                  ({days} {days === 1 ? "day" : "days"}, estimated{" "}
                  {formatINR(total)}) at {bookingDraft.location} is saved locally.
                  You can book the same car again for another driver or date anytime.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="button-outline"
                  >
                    Book again
                  </button>
                  <button type="button" onClick={onClose} className="button-primary">
                    Back to fleet
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-3.5 p-5">
                {car && (
                  <div className="grid items-center gap-4 rounded-2xl bg-canvas dark:bg-obsidian p-3 sm:grid-cols-[150px_1fr]">
                    <div className="studio-blend flex h-24 items-center justify-center overflow-hidden rounded-xl p-2">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {car.description}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-primary" />
                          {car.seats} seats
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Fuel className="h-3.5 w-3.5 text-primary" />
                          {car.fuel}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Gauge className="h-3.5 w-3.5 text-primary" />
                          {car.mileage}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Drive mode toggle: Self-Drive vs With Driver */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    How do you want to drive?
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDriveMode("self")}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                        driveMode === "self"
                          ? "border-primary bg-primary/10"
                          : "border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/25"
                      }`}
                    >
                      <Car
                        className={`h-5 w-5 shrink-0 ${
                          driveMode === "self" ? "text-primary" : "text-zinc-400"
                        }`}
                      />
                      <div>
                        <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                          Self-Drive
                        </p>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          Included in base rate
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDriveMode("chauffeur")}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                        driveMode === "chauffeur"
                          ? "border-primary bg-primary/10"
                          : "border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/25"
                      }`}
                    >
                      <UserCheck
                        className={`h-5 w-5 shrink-0 ${
                          driveMode === "chauffeur"
                            ? "text-primary"
                            : "text-zinc-400"
                        }`}
                      />
                      <div>
                        <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                          With Driver
                        </p>
                        <p className="text-[11px] font-semibold text-amber-700 dark:text-primary">
                          +{formatINR(DRIVER_PER_DAY)}/day
                        </p>
                      </div>
                    </button>
                  </div>

                  {driveMode === "self" && (
                    <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-white/10 bg-canvas/70 dark:bg-obsidian/60 px-4 py-2.5 text-xs">
                      <div>
                        <p className="font-semibold text-zinc-900 dark:text-white">
                          Additional drivers
                        </p>
                        <p className="text-zinc-500 dark:text-zinc-400">
                          Share driving on long trips (+{formatINR(EXTRA_DRIVER_PER_DAY)}/day each)
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() =>
                            setExtraDrivers((prev) => Math.max(0, prev - 1))
                          }
                          aria-label="Remove additional driver"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 dark:border-white/20 text-zinc-700 dark:text-zinc-200 hover:border-primary"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-4 text-center text-sm font-bold">
                          {extraDrivers}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setExtraDrivers((prev) => Math.min(3, prev + 1))
                          }
                          aria-label="Add additional driver"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 dark:border-white/20 text-zinc-700 dark:text-zinc-200 hover:border-primary"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-1.5 text-sm">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      Pickup date
                    </span>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input
                        type="date"
                        required
                        value={bookingDraft.pickup}
                        onChange={(e) =>
                          setBookingDraft((prev) => ({
                            ...prev,
                            pickup: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-obsidian py-2.5 pl-10 pr-3 text-sm text-zinc-900 dark:text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      Return date
                    </span>
                    <div className="relative">
                      <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input
                        type="date"
                        required
                        min={bookingDraft.pickup}
                        value={bookingDraft.dropoff}
                        onChange={(e) =>
                          setBookingDraft((prev) => ({
                            ...prev,
                            dropoff: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-obsidian py-2.5 pl-10 pr-3 text-sm text-zinc-900 dark:text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                  </label>
                </div>

                {/* Optional add-ons */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Optional add-ons
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {ADD_ONS.map(({ id, label, detail, price, perDay, Icon }) => {
                      const active = selectedAddOns.includes(id);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => toggleAddOn(id)}
                          className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                            active
                              ? "border-primary bg-primary/10"
                              : "border-zinc-200 dark:border-white/10 hover:border-zinc-400 dark:hover:border-white/25"
                          }`}
                        >
                          <Icon
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              active ? "text-primary" : "text-zinc-400"
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                              {label}
                            </p>
                            <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                              {detail}
                            </p>
                            <p className="mt-1 text-xs font-bold text-amber-700 dark:text-primary">
                              +{formatINR(price)}
                              {perDay ? "/day" : " flat"}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <label className="space-y-1.5 text-sm">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      Full name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Aarav Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-obsidian px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      Mobile (+91)
                    </span>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input
                        type="tel"
                        required
                        placeholder="98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-obsidian py-2.5 pl-9 pr-3 text-sm text-zinc-900 dark:text-white focus:border-primary focus:outline-none"
                      />
                    </div>
                  </label>
                  <label className="space-y-1.5 text-sm">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="aarav@example.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-obsidian px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                <label className="space-y-1.5 text-sm">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">
                    Pickup city & hub
                  </span>
                  <select
                    value={bookingDraft.location}
                    onChange={(e) =>
                      setBookingDraft((prev) => ({
                        ...prev,
                        location: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-obsidian px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white focus:border-primary focus:outline-none"
                  >
                    {PICKUP_HUBS.map((hub) => (
                      <option key={hub} value={hub}>
                        {hub}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="flex flex-col gap-4 border-t border-zinc-200 dark:border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {formatINR(dailyRate)} × {days} {days === 1 ? "day" : "days"}
                      {driverFee > 0 ? ` + ${formatINR(driverFee)} driver` : ""}
                      {extraDriverFee > 0
                        ? ` + ${formatINR(extraDriverFee)} extra driver`
                        : ""}
                      {addOnsTotal > 0 ? ` + ${formatINR(addOnsTotal)} add-ons` : ""}
                      {" · "}UPI / Cards accepted
                    </p>
                    <p className="font-display text-3xl font-bold text-zinc-900 dark:text-white">
                      {formatINR(total)}
                    </p>
                  </div>
                  <button type="submit" className="button-primary sm:min-w-[190px]">
                    Confirm request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
