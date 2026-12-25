import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL, EMAIL } from "@/lib/links";

export function ContactSection() {
  const { t } = useLanguage();
  const copy = t.contact;

  return (
    <section id="contacto" className="section on-lavender">
      <div className="shell stack contact">
        <h2 className="display">{copy.title}</h2>
        <p className="lead">{copy.body}</p>
        <div className="actions">
          <a className="btn" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
            {copy.bookCall}
          </a>
          <a className="link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        <p>{copy.location}</p>
      </div>
    </section>
  );
}
