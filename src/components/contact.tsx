"use client";

import { motion } from "framer-motion";
import {
  Download,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { profile } from "@/data/profile";
import { getWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: profile.contact.email,
    href: `mailto:${profile.contact.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.contact.phone,
    href: `tel:${profile.contact.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.contact.location,
    href: undefined,
  },
  {
    icon: Globe,
    label: "LinkedIn",
    value: "Professional Profile",
    href: profile.contact.linkedin,
  },
] as const;

export function Contact() {
  return (
    <section id="contact" className="section-padding bg-white/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect professionally"
          description={profile.contactNote}
          align="center"
          className="mx-auto"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl"
        >
          <div className="rounded-3xl border border-charcoal/5 bg-white p-6 shadow-soft sm:p-10">
            <div className="mb-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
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
                download
                aria-label="Download CV"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                <Download aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-center gap-4 rounded-2xl border border-charcoal/5 bg-ivory/50 px-5 py-4 transition-colors hover:border-rose-gold/20 hover:bg-nude/30">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-gold/10">
                      <Icon
                        className="h-4 w-4 text-rose-gold-dark"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-charcoal/45">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium text-charcoal">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                if (item.href) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === "LinkedIn" ? "_blank" : undefined}
                      rel={
                        item.label === "LinkedIn"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold/50 focus-visible:ring-offset-2 rounded-2xl"
                    >
                      {content}
                    </a>
                  );
                }

                return <div key={item.label}>{content}</div>;
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
