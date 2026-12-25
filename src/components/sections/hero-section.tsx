import { Link } from "react-router-dom";
import dianaProfile from "@/assets/diana-profile.webp";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL } from "@/lib/links";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="hero on-lavender">
      <div className="hero__copy">
        <h1 className="display">{t.hero.title}</h1>
        <p className="lead">{t.hero.intro}</p>
        <div className="actions">
          <a className="btn" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            {t.hero.primaryCta}
          </a>
          <Link className="link" to="/projects">
            {t.hero.secondaryCta}
          </Link>
        </div>
      </div>
      <img className="hero__portrait" src={dianaProfile} alt={t.about.portraitAlt} width={800} height={1000} />
    </section>
  );
}
