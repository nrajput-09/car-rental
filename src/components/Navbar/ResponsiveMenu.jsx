import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navlinks } from "./Navbar";
import Logo from "../Logo/Logo";

const ResponsiveMenu = ({ showMenu, onClose, onBookClick }) => {
  return (
    <AnimatePresence>
      {showMenu && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 top-0 z-50 flex h-screen w-[78%] max-w-xs flex-col justify-between bg-surface-light dark:bg-surface-dark px-7 pb-8 pt-10 text-zinc-900 dark:text-white shadow-2xl md:hidden"
          >
            <div>
              <div>
                <Logo />
              </div>
              <nav className="mt-10" aria-label="Mobile navigation">
                <ul className="space-y-2">
                  {Navlinks.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.link}
                        onClick={onClose}
                        className="block rounded-xl px-3 py-3 text-lg font-medium transition-colors hover:bg-primary/15 hover:text-primary"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <button type="button" onClick={onBookClick} className="button-primary w-full">
              Book a ride
            </button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default ResponsiveMenu;
