"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Download,
  GraduationCap,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { profile } from "@/data/profile";
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ivory via-ivory-warm to-nude/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-rose-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-sage/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mb-6 flex flex-wrap gap-2">
              <Badge variant="sage">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                </span>
                Available for Professional Opportunities
              </Badge>
            </div>

            <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-4 font-display text-xl text-rose-gold-dark sm:text-2xl">
              {profile.title}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/75 sm:text-lg">
              {profile.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Badge variant="nude" className="px-4 py-2 text-sm">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.workplace.name} — {profile.workplace.location}
              </Badge>
              <Badge variant="nude" className="px-4 py-2 text-sm">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Al-Azhar University · {profile.education.year}
              </Badge>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button variant="rose" size="lg" onClick={() => scrollTo("about")}>
                Learn More
              </Button>
              <a
                href={getWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }))}
              >
                <MessageCircle aria-hidden="true" />
                Message on WhatsApp
              </a>
              <a
                href={profile.contact.cvUrl}
                download={profile.contact.cvFileName}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download CV"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                <Download aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="rounded-3xl border border-charcoal/5 bg-gradient-to-br from-white via-nude/20 to-rose-gold/10 p-8 shadow-card sm:p-10">
              <p className="font-display text-2xl font-medium leading-snug text-charcoal">
                &ldquo;Precision in diagnosis. Grace in care.&rdquo;
              </p>
              <div className="mt-6 h-px w-12 bg-rose-gold" aria-hidden="true" />
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-gold/15">
                    <MapPin className="h-4 w-4 text-rose-gold-dark" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-charcoal/50">
                      Based in
                    </p>
                    <p className="text-sm font-medium text-charcoal">
                      {profile.contact.location}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage/15">
                    <GraduationCap className="h-4 w-4 text-sage-dark" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-charcoal/50">
                      Qualification
                    </p>
                    <p className="text-sm font-medium text-charcoal">
                      {profile.education.degree}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
