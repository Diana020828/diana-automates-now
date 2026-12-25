import { Chat } from "@/components/chat";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL, EMAIL } from "@/lib/links";

export function ContactSection() {
  const { language, t } = useLanguage();
  const copy = t.contact;

  return (
    <>
      <section className="band band--mist doubts">
        <h2 className="shout">{t.faq.title}</h2>
        <div className="talk">
          <Chat
            key={language}
            exchanges={t.faq.items.map((item) => ({ key: item.q, ask: item.q, reply: item.a }))}
            repliesLabel={t.faq.title}
          />
        </div>
      </section>
      <section id="contacto" className="band band--lavender contact">
        <h2 className="display">{copy.title}</h2>
        <div className="stack">
          <p className="lead">{copy.body}</p>
          <p>{copy.location}</p>
          <a className="link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
        <a className="contact__book shout" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
          {copy.bookCall}
        </a>
      </section>
    </>
  );
}
