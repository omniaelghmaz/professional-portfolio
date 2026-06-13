"use client";

import { motion } from "framer-motion";
import {
  Building2,
  ClipboardList,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";

const iconMap = {
  stethoscope: Stethoscope,
  building2: Building2,
  "message-circle": MessageCircle,
  "clipboard-list": ClipboardList,
  sparkles: Sparkles,
  "shield-check": ShieldCheck,
} as const;

export function Highlights() {
  return (
    <section id="highlights" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Highlights"
          title="Strengths that define her practice"
          description="Core competencies developed through dedicated hospital-based dermatology work."
          align="center"
          className="mx-auto"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {profile.highlights.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Card className="h-full border-charcoal/5 hover:border-rose-gold/20">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-gold/15 to-nude/50">
                      <Icon
                        className="h-5 w-5 text-rose-gold-dark"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
