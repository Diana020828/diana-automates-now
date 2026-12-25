import { Link } from "react-router-dom";
import dianaFace from "@/assets/diana-face.webp";
import { Chat } from "@/components/chat";
import { useLanguage } from "@/contexts/LanguageContext";

export function HeroSection() {
  const { language, t } = useLanguage();
  const copy = t.diagnosis;

  const exchanges = copy.items.map((item) => ({
    key: item.key,
    ask: item.problem,
    replies: [
      <p key="today">{item.today}</p>,
      <>
        <p>{item.fix}</p>
        <p>{`${copy.toolsLabel} ${item.tools.join(", ")}.`}</p>
        <Link className="link" to={`/projects#${item.caseKey}`}>
          {copy.caseLabel}
        </Link>
      </>,
    ],
  }));

  return (
    <section className="talk">
      <img className="talk__face" src={dianaFace} alt={t.about.portraitAlt} width={288} height={288} />
      <h1 className="display">{t.hero.title}</h1>
      {/* A new conversation per language */}
      <Chat
        key={language}
        opening={
          <>
            <p>{t.hero.intro}</p>
            <p>
              <strong>{copy.title}</strong>
            </p>
          </>
        }
        exchanges={exchanges}
        repliesLabel={copy.title}
      />
    </section>
  );
}
