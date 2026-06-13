"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";

export function Education() {
  const { education } = profile;

  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Medical foundation"
          description="Graduate training from one of Egypt's respected medical faculties."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="rounded-3xl border border-charcoal/5 bg-gradient-to-br from-white to-nude/20 p-6 shadow-soft sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-gold/15">
                <GraduationCap
                  className="h-6 w-6 text-rose-gold-dark"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-charcoal sm:text-2xl">
                  {education.institution}
                </h3>
                <p className="mt-2 text-charcoal/75">{education.degree}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-charcoal/60">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {education.location}
                  </span>
                  <span>Year: {education.year}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
