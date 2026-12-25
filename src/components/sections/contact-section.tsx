import { Chat } from "@/components/chat";
import { useLanguage } from "@/contexts/LanguageContext";
import { CALENDLY_URL, EMAIL } from "@/lib/links";

// The doubts before booking, and the booking itself, in one conversation
export function ContactSection() {
  const { language, t } = useLanguage();
  const copy = t.contact;

  return (
    <section id="contacto" className="talk">
      <h2 className="display">{t.faq.title}</h2>
      <Chat
        key={language}
        exchanges={t.faq.items.map((item) => ({ key: item.q, ask: item.q, replies: [item.a] }))}
        repliesLabel={t.faq.title}
      />
      <div className="tile tile--plum">
        <h3 className="title">{copy.title}</h3>
        <p>{copy.body}</p>
        <div className="stack">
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
