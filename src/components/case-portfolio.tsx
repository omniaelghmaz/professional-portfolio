"use client";

import { motion } from "framer-motion";
import { ImageOff, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { getWhatsAppUrl, CASE_PORTFOLIO_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/section-heading";
import { BlurredClinicalImage } from "@/components/blurred-clinical-image";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function CasePortfolio() {
  const { casePortfolio } = profile;

  return (
    <section id="portfolio" className="section-padding">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Case Portfolio"
          title={casePortfolio.title}
          description="Representative clinical cases presented with privacy-first, text-only summaries. No patient-identifying information is included."
          align="center"
          className="mx-auto"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <BlurredClinicalImage
            className="aspect-[21/9] w-full"
            overlayText={casePortfolio.bannerOverlay}
            variant="banner"
          />
        </motion.div>

        <div className="mb-10 rounded-2xl border border-sage/20 bg-sage/5 px-5 py-4 sm:px-6 sm:py-5">
          <p className="text-sm leading-relaxed text-charcoal/75 sm:text-base">
            {casePortfolio.privacyNote}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {profile.cases.map((caseStudy, index) => (
            <motion.div
              key={caseStudy.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <Card className="flex h-full flex-col">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      Case {index + 1}
                    </Badge>
                    <Badge variant="sage" className="text-[10px]">
                      <ImageOff className="h-3 w-3" aria-hidden="true" />
                      {caseStudy.imageStatus}
                    </Badge>
                  </div>
                  <CardTitle>{caseStudy.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col">
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-charcoal/45">
                        Patient Concern
                      </p>
                      <CardDescription className="mt-1">
                        {caseStudy.concern}
                      </CardDescription>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-charcoal/45">
                        Clinical Approach
                      </p>
                      <CardDescription className="mt-1">
                        {caseStudy.approach}
                      </CardDescription>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-charcoal/45">
                        Treatment Direction
                      </p>
                      <CardDescription className="mt-1">
                        {caseStudy.treatmentDirection}
                      </CardDescription>
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-charcoal/45">
                        Follow-up Focus
                      </p>
                      <CardDescription className="mt-1">
                        {caseStudy.followUpFocus}
                      </CardDescription>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl(CASE_PORTFOLIO_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "whatsapp" }),
                      "mt-6 w-full"
                    )}
                  >
                    <MessageCircle aria-hidden="true" />
                    Request Case Images
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
