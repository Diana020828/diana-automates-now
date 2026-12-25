import { useEffect, useRef, useState } from "react";
import dianaFace from "@/assets/diana-face.webp";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Pile } from "@/lib/pile";

// The visitor's own problem, in their hands: unanswered messages bury the headline until
// one button answers them all.
export function HeroSection() {
  const { language, t } = useLanguage();
  const [answered, setAnswered] = useState(false);
  const pile = useRef<Pile>();
  const root = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const portrait = useRef<HTMLImageElement>(null);
  const messages = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let cancelled = false;

    // The page reads fine without the physics engine, so it loads apart
    async function start() {
      const [{ createPile }] = await Promise.all([import("@/lib/pile"), document.fonts.ready]);
      if (cancelled) return;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      pile.current = createPile({
        root: root.current!,
        messages: [...messages.current!.children] as HTMLElement[],
        portrait: portrait.current!,
        portraitSlot: slot.current!,
        above: head.current!,
        obstacle: button.current!,
      });
      if (still) pile.current.place();
      else pile.current.drop();
      root.current!.dataset.ready = "true";
      setAnswered(still);
    }

    start();
    return () => {
      cancelled = true;
      pile.current?.destroy();
    };
  }, [language]);

  function toggle() {
    if (answered) pile.current?.drop();
    else pile.current?.sort();
    setAnswered(!answered);
  }

  return (
    <section ref={root} className="hero" data-answered={answered}>
      <div ref={head} className="hero__head">
        <h1 className="display">{t.hero.title}</h1>
        <div className="hero__action">
          <span ref={slot} className="hero__slot" />
          <button ref={button} type="button" className="btn hero__button" onClick={toggle}>
            {answered ? t.hero.drop : t.hero.answer}
          </button>
        </div>
      </div>
      <ul key={language} ref={messages} aria-hidden="true">
        {t.hero.messages.map(([message, reply]) => (
          <li key={message} className="hero__message">
            <span>{message}</span>
            <span>{reply}</span>
          </li>
        ))}
      </ul>
      <img ref={portrait} className="hero__face" src={dianaFace} alt="" width={288} height={288} draggable={false} />
    </section>
  );
}
