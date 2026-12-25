import { type CSSProperties, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";

// The visitor picks their problem and sees what Diana builds for it
export function DiagnosisSection() {
  const { t } = useLanguage();
  const copy = t.diagnosis;
  const [selected, setSelected] = useState(copy.items[0].key);
  const position = copy.items.findIndex((item) => item.key === selected);

  return (
    <section className="section on-plum">
      <div className="shell diagnosis">
        <fieldset>
          <legend className="title">{copy.title}</legend>
          <div className="diagnosis__options" style={{ "--selected": position } as CSSProperties}>
            {copy.items.map((item) => (
              <label key={item.key} className="diagnosis__option">
                <input
                  type="radio"
                  name="problem"
                  value={item.key}
                  checked={item.key === selected}
                  onChange={() => setSelected(item.key)}
                />
                {item.problem}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="diagnosis__panels" aria-live="polite">
          {copy.items.map((item) => (
            <div key={item.key} className="diagnosis__panel" data-active={item.key === selected}>
              <div>
                <h3>{copy.todayLabel}</h3>
                <p>{item.today}</p>
              </div>
              <div>
                <h3>{copy.fixLabel}</h3>
                <p className="lead">{item.fix}</p>
              </div>
              <div>
                <h3>{copy.toolsLabel}</h3>
                <p>{item.tools.join(", ")}</p>
              </div>
              <Link className="link" to={`/projects#${item.caseKey}`}>
                {copy.caseLabel}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
