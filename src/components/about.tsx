"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="section-padding bg-white/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="A dermatologist committed to excellence"
          description="Combining clinical rigor with compassionate, patient-centered care."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 lg:grid-cols-[1fr_1.2fr]"
        >
          <div className="relative">
            <div className="sticky top-32 rounded-3xl border border-charcoal/5 bg-gradient-to-br from-nude/40 to-ivory p-8 shadow-soft">
              <p className="font-display text-2xl font-medium leading-snug text-charcoal sm:text-3xl">
                &ldquo;Precision in diagnosis. Grace in care.&rdquo;
              </p>
              <div className="mt-6 h-px w-12 bg-rose-gold" aria-hidden="true" />
              <p className="mt-6 text-sm leading-relaxed text-charcoal/60">
                {profile.workplace.department}
                <br />
                {profile.workplace.name}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {profile.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-charcoal/80 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
