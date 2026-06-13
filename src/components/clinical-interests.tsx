"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";

export function ClinicalInterests() {
  return (
    <section id="interests" className="section-padding bg-white/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Clinical Focus"
          title="Areas of interest"
          description="A broad spectrum of dermatological and aesthetic interests shaped by clinical exposure and professional curiosity."
          align="center"
          className="mx-auto"
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {profile.clinicalInterests.map((interest, index) => (
            <motion.div
              key={interest}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="group rounded-2xl border border-charcoal/5 bg-white px-5 py-4 shadow-soft transition-all duration-300 hover:border-rose-gold/25 hover:shadow-card"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-rose-gold to-champagne transition-transform group-hover:scale-125"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-charcoal/85">
                  {interest}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
