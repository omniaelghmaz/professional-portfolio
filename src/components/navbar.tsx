"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-charcoal/5 bg-ivory/90 shadow-soft backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <button
          onClick={() => scrollTo("hero")}
          className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/50 focus-visible:ring-offset-2 rounded-lg"
        >
          <span className="font-display text-lg font-semibold text-charcoal transition-colors group-hover:text-rose-gold-dark sm:text-xl">
            Dr. Omnia
          </span>
          <span className="block text-[10px] uppercase tracking-[0.2em] text-charcoal/50 sm:text-xs">
            Dermatologist
          </span>
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {profile.navSections.map((section) => (
            <li key={section.id}>
              <button
                onClick={() => scrollTo(section.id)}
                className="rounded-full px-3 py-2 text-sm text-charcoal/70 transition-colors hover:bg-nude/50 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/50"
              >
                {section.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="inline-flex items-center justify-center rounded-full p-2 text-charcoal transition-colors hover:bg-nude/50 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/50"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-charcoal/5 bg-ivory/95 backdrop-blur-md lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {profile.navSections.map((section) => (
                <li key={section.id}>
                  <button
                    onClick={() => scrollTo(section.id)}
                    className="w-full rounded-xl px-4 py-3 text-left text-sm text-charcoal/80 transition-colors hover:bg-nude/50 hover:text-charcoal"
                  >
                    {section.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
