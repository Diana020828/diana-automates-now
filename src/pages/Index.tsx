import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { DiagnosisSection } from "@/components/sections/diagnosis-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OmwCase } from "@/components/sections/omw-case";
import { ServicesSection } from "@/components/sections/services-section";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSeo } from "@/hooks/use-seo";

const Index = () => {
  const { t } = useLanguage();
  useSeo({ title: t.pageTitles.home, description: t.pageDescriptions.home });

  return (
    <>
      <HeroSection />
      <DiagnosisSection />
      <ServicesSection />
      <OmwCase />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </>
  );
};

export default Index;
