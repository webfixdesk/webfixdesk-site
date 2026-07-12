import { CaseStudySection } from "@/components/case-study-section";
import { ContactSection } from "@/components/contact-section";
import { DeliverySection } from "@/components/delivery-section";
import { Hero } from "@/components/hero";
import { PilotSection } from "@/components/pilot-section";
import { ProblemSection } from "@/components/problem-section";
import { ProcessSection } from "@/components/process-section";
import { ScopeSection } from "@/components/scope-section";
import { ServicesSection } from "@/components/services-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <ProblemSection />
        <ServicesSection />
        <CaseStudySection />
        <ProcessSection />
        <DeliverySection />
        <ScopeSection />
        <PilotSection />
        <ContactSection email={contactEmail} />
      </main>
      <SiteFooter />
    </>
  );
}
