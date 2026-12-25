import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

export type Exchange = {
  key: string;
  ask: string;
  replies: ReactNode[];
};

type ChatProps = {
  /** What Diana says before the visitor picks a reply */
  opening?: ReactNode;
  exchanges: Exchange[];
  /** Accessible name of the reply buttons */
  repliesLabel: string;
  onAsk?: (key: string) => void;
};

// The visitor taps a reply and the answer joins the conversation. Nothing is
// typed or simulated: every answer is site copy.
export function Chat({ opening, exchanges, repliesLabel, onAsk }: ChatProps) {
  const [asked, setAsked] = useState<string[]>([]);
  const lastAsk = useRef<HTMLParagraphElement>(null);
  const replies = useRef<HTMLDivElement>(null);
  const pending = exchanges.filter((item) => !asked.includes(item.key));

  // The tapped button is gone: keyboard focus continues from the new message
  useEffect(() => {
    if (asked.length > 0) lastAsk.current?.focus({ preventScroll: true });
  }, [asked]);

  // The tapped reply turns into the visitor's message, and the others slide to their place
  function ask(key: string, button: HTMLButtonElement) {
    const update = () => {
      setAsked([...asked, key]);
      onAsk?.(key);
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update();
      return;
    }
    const others = [...(replies.current?.children ?? [])].filter((item) => item !== button) as HTMLElement[];
    others.forEach((item, index) => (item.style.viewTransitionName = `reply-${index}`));
    button.style.viewTransitionName = "ask";
    const transition = document.startViewTransition(() => {
      flushSync(update);
      if (lastAsk.current) lastAsk.current.style.viewTransitionName = "ask";
    });
    transition.finished.finally(() => {
      for (const item of [...others, lastAsk.current]) item?.style.removeProperty("view-transition-name");
    });
  }

  return (
    <>
      <div className="talk__log" role="log">
        {opening && <div className="bubble bubble--opening">{opening}</div>}
        {asked.map((key) => {
          const exchange = exchanges.find((item) => item.key === key);
          if (!exchange) return null;
          return [
            <p key={key} ref={lastAsk} tabIndex={-1} className="bubble bubble--visitor bubble--new">
              {exchange.ask}
            </p>,
            ...exchange.replies.map((reply, index) => (
              <div key={`${key}-${index}`} className="bubble bubble--new" style={{ "--i": index } as CSSProperties}>
                {reply}
              </div>
            )),
          ];
        })}
      </div>
      {pending.length > 0 && (
        <div ref={replies} className="replies" role="group" aria-label={repliesLabel}>
          {pending.map((item, index) => (
            <button
              key={item.key}
              type="button"
              style={{ "--i": index } as CSSProperties}
              onClick={(event) => ask(item.key, event.currentTarget)}
            >
              {item.ask}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
