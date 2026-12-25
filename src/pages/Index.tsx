import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { OmwCase } from "@/components/sections/omw-case";
import { ProblemsSection } from "@/components/sections/problems-section";
import { ServicesSection } from "@/components/sections/services-section";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSeo } from "@/hooks/use-seo";

const Index = () => {
  const { t } = useLanguage();
  useSeo({ title: t.pageTitles.home, description: t.pageDescriptions.home });

  return (
    <>
      <HeroSection />
      <ProblemsSection />
      <ServicesSection />
      <OmwCase />
      <AboutSection />
      <ContactSection />
    </>
  );
};

export default Index;
