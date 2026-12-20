import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PICKUP_HUBS, POPULAR_ROUTES } from "../../data/cars";

const EditorialCities = ({ onBookClick }) => {
  return (
    <section
      id="cities"
      className="border-t hairline bg-[var(--ink-deep)] py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-white/60">
            <span className="font-semibold text-amber-700 dark:text-primary">05</span>
            <span className="h-px w-8 bg-zinc-400/50 dark:bg-white/25" />
            Cities &amp; Routes
          </p>
          <h2 className="max-w-[18ch] font-display text-3xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl">
            Five Indian hubs.
            <br />
            One seamless <span className="text-amber-700 dark:text-primary">flow.</span>
          </h2>
        </motion.div>

        <ul className="mt-14 grid grid-cols-1 border-t hairline sm:grid-cols-2 lg:grid-cols-5">
          {PICKUP_HUBS.map((hub) => {
            const [city, detail] = hub.split(" — ");
            return (
              <li
                key={hub}
                className="border-b hairline py-7 pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
              >
                <p className="font-display text-base font-semibold text-zinc-950 dark:text-white">
                  {city}
                </p>
                <p className="mt-2 text-sm text-zinc-500 dark:text-white/55">
                  {detail}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 flex flex-col gap-6 border-t hairline pt-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600 dark:text-white/65">
            {POPULAR_ROUTES.map((route) => (
              <button
                key={route}
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center gap-1 transition-colors hover:text-amber-700 dark:hover:text-primary"
              >
                {route}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onBookClick}
            className="button-primary shrink-0 self-start md:self-auto"
          >
            Reserve a ride
          </button>
        </div>
      </div>
    </section>
  );
};

export default EditorialCities;
