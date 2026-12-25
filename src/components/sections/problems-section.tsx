import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

export function ProblemsSection() {
  const { t } = useLanguage();
  const copy = t.diagnosis;

  return (
    <section className="band problems">
      <p className="title">{t.hero.intro}</p>
      <h2 className="lead">{copy.title}</h2>
      <div>
        {copy.items.map((item) => (
          <details key={item.key} name="problem" className="problem">
            <summary className="shout">{item.problem}</summary>
            <div className="problem__answer">
              <p className="lead">{item.today}</p>
              <div className="stack">
                <p className="lead">{item.fix}</p>
                <p>{`${copy.toolsLabel} ${item.tools.join(", ")}.`}</p>
                <Link className="link" to={`/projects#${item.caseKey}`}>
                  {copy.caseLabel}
                </Link>
              </div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
