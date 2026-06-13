"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-white/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="Clinical & professional competencies"
          description="A balanced skill set spanning medical expertise and interpersonal excellence."
          align="center"
          className="mx-auto"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-soft sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-charcoal">
              Clinical Skills
            </h3>
            <div className="mt-2 h-px w-10 bg-rose-gold" aria-hidden="true" />
            <ul className="mt-6 space-y-3">
              {profile.clinicalSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-gold/15">
                    <Check
                      className="h-3.5 w-3.5 text-rose-gold-dark"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-sm text-charcoal/80">{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-soft sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-charcoal">
              Professional Skills
            </h3>
            <div className="mt-2 h-px w-10 bg-champagne" aria-hidden="true" />
            <ul className="mt-6 space-y-3">
              {profile.professionalSkills.map((skill) => (
                <li key={skill} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage/15">
                    <Check
                      className="h-3.5 w-3.5 text-sage-dark"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-sm text-charcoal/80">{skill}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
