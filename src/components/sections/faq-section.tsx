import { useLanguage } from "@/contexts/LanguageContext";

export function FaqSection() {
  const { t } = useLanguage();

  return (
    <section className="section on-sand">
      <div className="shell split">
        <h2 className="title">{t.faq.title}</h2>
        <div className="faq">
          {t.faq.items.map((item) => (
            <details key={item.q}>
              <summary className="lead strong">{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
