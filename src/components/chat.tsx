import { type ReactNode, useEffect, useRef, useState } from "react";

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
};

// The visitor taps a reply and the answer joins the conversation. Nothing is
// typed or simulated: every answer is site copy.
export function Chat({ opening, exchanges, repliesLabel }: ChatProps) {
  const [asked, setAsked] = useState<string[]>([]);
  const lastAsk = useRef<HTMLParagraphElement>(null);
  const pending = exchanges.filter((item) => !asked.includes(item.key));

  // The tapped button is gone: keyboard focus continues from the new message
  useEffect(() => {
    if (asked.length > 0) lastAsk.current?.focus({ preventScroll: true });
  }, [asked]);

  return (
    <>
      <div className="talk__log" role="log">
        {opening && <div className="bubble">{opening}</div>}
        {asked.map((key) => {
          const exchange = exchanges.find((item) => item.key === key);
          if (!exchange) return null;
          return [
            <p key={key} ref={lastAsk} tabIndex={-1} className="bubble bubble--visitor bubble--new">
              {exchange.ask}
            </p>,
            ...exchange.replies.map((reply, index) => (
              <div key={`${key}-${index}`} className="bubble bubble--new">
                {reply}
              </div>
            )),
          ];
        })}
      </div>
      {pending.length > 0 && (
        <div className="replies" role="group" aria-label={repliesLabel}>
          {pending.map((item) => (
            <button key={item.key} type="button" onClick={() => setAsked([...asked, item.key])}>
              {item.ask}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
