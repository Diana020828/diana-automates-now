import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { MosaicSection } from "@/components/sections/mosaic-section";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSeo } from "@/hooks/use-seo";

const Index = () => {
  const { t } = useLanguage();
  useSeo({ title: t.pageTitles.home, description: t.pageDescriptions.home });

  return (
    <>
      <HeroSection />
      <MosaicSection />
      <ContactSection />
    </>
  );
};

export default Index;
