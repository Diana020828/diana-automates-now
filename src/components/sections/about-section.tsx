import dianaProfile from "@/assets/diana-profile.webp";
import { useLanguage } from "@/contexts/LanguageContext";
import { VULCANO_URL } from "@/lib/links";

export function AboutSection() {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <section id="sobre-mi" className="about">
      <img
        className="about__photo"
        src={dianaProfile}
        alt={about.portraitAlt}
        width={800}
        height={1000}
        loading="lazy"
      />
      <div className="about__text">
        <h2 className="shout">{about.title}</h2>
        <p className="title">{about.paragraphs[0]}</p>
        <p>{about.paragraphs[1]}</p>
        <ul className="bullets">
          {about.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <div className="stack">
          <h3 className="title">{`${about.vulcanoLabel} ${about.vulcanoTitle}`}</h3>
          <p>{about.vulcanoBody}</p>
          <a className="link" href={VULCANO_URL} target="_blank" rel="noopener noreferrer">
            {about.vulcanoCta}
          </a>
        </div>
      </div>
    </section>
  );
}
