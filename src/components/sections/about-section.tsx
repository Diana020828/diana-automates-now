import { useLanguage } from "@/contexts/LanguageContext";
import { VULCANO_URL } from "@/lib/links";

export function AboutSection() {
  const { t } = useLanguage();
  const copy = t.about;

  return (
    <section id="sobre-mi" className="section">
      <div className="shell split">
        <h2 className="title">{copy.title}</h2>
        <div className="stack">
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="lead">
              {paragraph}
            </p>
          ))}
          <ul className="bullets">
            {copy.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <div className="about__vulcano on-plum">
            <img src="/vulcano-logo.svg" alt="" width={72} height={72} loading="lazy" />
            <div className="stack">
              <h3 className="lead strong">{`${copy.vulcanoLabel} ${copy.vulcanoTitle}`}</h3>
              <p>{copy.vulcanoBody}</p>
              <a className="link" href={VULCANO_URL} target="_blank" rel="noopener noreferrer">
                {copy.vulcanoCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
