import type { CSSProperties } from "react";

/** A headline whose words settle one after another. Spaces stay outside, so it wraps as text. */
export function Words({ children }: { children: string }) {
  return children.split(" ").flatMap((word, index) => [
    index > 0 && " ",
    <span key={index} className="word" style={{ "--i": index } as CSSProperties}>
      {word}
    </span>,
  ]);
}
