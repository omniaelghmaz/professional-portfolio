import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Highlights } from "@/components/highlights";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Education } from "@/components/education";
import { ClinicalInterests } from "@/components/clinical-interests";
import { CasePortfolio } from "@/components/case-portfolio";
import { Skills } from "@/components/skills";
import { CareerVision } from "@/components/career-vision";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Highlights />
        <ExperienceTimeline />
        <Education />
        <ClinicalInterests />
        <CasePortfolio />
        <Skills />
        <CareerVision />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
