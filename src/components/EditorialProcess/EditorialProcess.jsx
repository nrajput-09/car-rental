import React from "react";
import { motion } from "framer-motion";
import { HOW_IT_WORKS } from "../../data/cars";

const LETTERS = ["A", "B", "C"];

const EditorialProcess = () => {
  return (
    <section
      id="process"
      className="border-t hairline bg-[var(--ink)] py-24 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-white/60">
              <span className="font-semibold text-amber-700 dark:text-primary">04</span>
              <span className="h-px w-8 bg-zinc-400/50 dark:bg-white/25" />
              Process
            </p>
            <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
              Built to get you moving{" "}
              <span className="text-amber-700 dark:text-primary">fast.</span>
            </h2>
            <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-zinc-600 dark:text-white/65">
              No printed forms, no hidden desk charges. Switch cleanly between
              Self-Drive and With Driver for any vehicle, even booking the same
              car multiple times for different trips.
            </p>
          </motion.div>

          <ol className="border-t hairline lg:col-span-7">
            {HOW_IT_WORKS.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid grid-cols-[54px_1fr] border-b hairline py-8"
              >
                <span className="pt-1 font-display text-sm font-semibold text-amber-700 dark:text-primary">
                  {LETTERS[idx]}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-zinc-600 dark:text-white/65 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default EditorialProcess;
