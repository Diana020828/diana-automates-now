import { type CSSProperties, useEffect, useRef, useState } from "react";

// Same order as t.services.list
const KINDS = ["chat", "people", "board", "posts"];
// Prospects that match, among the 24 of the drawing
const MATCHES = [3, 8, 13, 16, 22];
const BARS = [38, 62, 47, 80, 58, 96];

const turn = (index: number) => ({ "--i": index }) as CSSProperties;

type ServiceDrawingProps = {
  index: number;
  /** Text of the drawings that have it */
  lines: string[];
};

/** What each service does, in flat shapes. It plays once, when it comes into view. */
export function ServiceDrawing({ index, lines }: ServiceDrawingProps) {
  const root = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const kind = KINDS[index];

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.45 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className={`drawing drawing--${kind}`} data-seen={seen} aria-hidden="true">
      {lines.map((line, i) => (
        <p key={line} style={turn(i)}>
          {line}
        </p>
      ))}
      {kind === "people" &&
        Array.from({ length: 24 }, (_, i) => <i key={i} style={turn(MATCHES.indexOf(i))} data-match={MATCHES.includes(i)} />)}
      {kind === "board" && BARS.map((height, i) => <i key={height} style={{ ...turn(i), height: `${height}%` }} />)}
    </div>
  );
}
