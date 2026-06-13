"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";

export function CareerVision() {
  const { careerVision } = profile;

  return (
    <section id="vision" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-charcoal/5 bg-gradient-to-br from-charcoal via-charcoal to-charcoal/95 p-8 shadow-card sm:p-12 lg:p-16"
        >
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-rose-gold/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-sage/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative max-w-3xl">
            <div className="mb-4 flex items-center gap-2 text-rose-gold">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.25em]">
                {careerVision.title}
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
              Growing with purpose in dermatology
            </h2>

            <div className="mt-6 space-y-4">
              {careerVision.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-ivory/75 sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
              <p className="text-sm font-medium text-ivory/90 sm:text-base">
                {careerVision.cta}
              </p>
            </div>

            <Button
              variant="rose"
              size="lg"
              className="mt-8"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get in Touch
              <ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
