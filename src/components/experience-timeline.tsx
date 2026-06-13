"use client";

import { motion } from "framer-motion";
import { Building2, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";

export function ExperienceTimeline() {
  const { experience } = profile;

  return (
    <section id="experience" className="section-padding bg-white/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Current clinical role"
          description="Building practical expertise in a teaching hospital dermatology department."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div
            className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-rose-gold via-champagne to-transparent sm:block"
            aria-hidden="true"
          />

          <div className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-soft sm:ml-12 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-gold/15 sm:flex">
                  <Building2
                    className="h-5 w-5 text-rose-gold-dark"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="inline-block rounded-full bg-sage/10 px-3 py-1 text-xs font-medium text-sage-dark">
                    {experience.period}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-charcoal">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-rose-gold-dark">{experience.organization}</p>
                  <p className="text-sm text-charcoal/60">{experience.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-sm font-medium uppercase tracking-wider text-charcoal/50">
                Key Responsibilities
              </h4>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {experience.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                      aria-hidden="true"
                    />
                    <span className="text-sm leading-relaxed text-charcoal/75">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
