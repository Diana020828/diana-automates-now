import { useLanguage } from "@/contexts/LanguageContext";

export function ServicesSection() {
  const { t } = useLanguage();
  const copy = t.services;

  return (
    <section id="servicios" className="section">
      <div className="shell">
        <div className="split">
          <h2 className="title">{copy.title}</h2>
          <p className="lead">{copy.intro}</p>
        </div>
        {copy.list.map((service) => (
          <article key={service.title} className="split service">
            <div className="stack">
              <h3 className="lead strong">{service.title}</h3>
              <p>{`${copy.idealLabel} ${service.idealFor}`}</p>
            </div>
            <div className="stack">
              <p className="lead strong accent">{service.outcome}</p>
              <ul className="bullets">
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
