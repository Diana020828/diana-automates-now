import { useEffect, useRef } from "react";

// Resting place of each tool around the conversation: horizontal distance to the center in
// rem, vertical position in % of the opening, and diameter in rem.
const BALLS = [
  { name: "WhatsApp", x: -29, y: 12, size: 7.5 },
  { name: "n8n", x: -38, y: 30, size: 6 },
  { name: "HubSpot", x: -29.5, y: 42, size: 6.5 },
  { name: "Python", x: -37.5, y: 58, size: 7 },
  { name: "Apollo", x: -29, y: 71, size: 5.75 },
  { name: "TypeScript", x: -37, y: 86, size: 7 },
  { name: "GoHighLevel", x: 30, y: 10, size: 8.25 },
  { name: "Zapier", x: 38.5, y: 28, size: 6 },
  { name: "Django", x: 29.5, y: 41, size: 6.25 },
  { name: "SalesHandy", x: 37.5, y: 55, size: 7.25 },
  { name: "Next.js", x: 29, y: 69, size: 5.75 },
  { name: "Instantly", x: 37, y: 85, size: 6.5 },
];

const STIFFNESS = 90;
const DAMPING = 9;
const REACH = 150;
const PUSH = 5200;
// A tool in use moves this much closer to the conversation, in px
const APPROACH = 44;

// The tools of the opening's answers. They spring out of the portrait, step aside for the
// pointer and come closer when the chosen answer uses them. Decorative: the answers name them.
export function ToolBalls({ inUse }: { inUse: string[] }) {
  const root = useRef<HTMLDivElement>(null);
  const targets = useRef<string[]>(inUse);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    targets.current = inUse;
    wake.current();
  }, [inUse]);

  useEffect(() => {
    const element = root.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = [...element.children] as HTMLElement[];
    const pointer = { x: Infinity, y: Infinity };
    const box = element.getBoundingClientRect();
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const bodies = BALLS.map((ball) => ({
      x: -ball.x * rem,
      y: box.height * (0.08 - ball.y / 100),
      vx: 0,
      vy: 0,
    }));
    let frame = 0;
    let last = 0;

    const step = (now: number) => {
      // Fixed ceiling: after a background tab the first frame would be huge
      const dt = Math.min((now - last) / 1000, 1 / 40);
      last = now;
      const area = element.getBoundingClientRect();
      let moving = false;

      bodies.forEach((body, index) => {
        const ball = BALLS[index];
        const homeX = targets.current.includes(ball.name) ? -Math.sign(ball.x) * APPROACH : 0;
        const dx = area.left + area.width / 2 + ball.x * rem + body.x - pointer.x;
        const dy = area.top + (area.height * ball.y) / 100 + body.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const push = distance < REACH ? (PUSH * (1 - distance / REACH)) / Math.max(distance, 1) : 0;

        body.vx += ((homeX - body.x) * STIFFNESS - body.vx * DAMPING + dx * push) * dt;
        body.vy += (-body.y * STIFFNESS - body.vy * DAMPING + dy * push) * dt;
        body.x += body.vx * dt;
        body.y += body.vy * dt;
        moving ||= Math.abs(body.vx) + Math.abs(body.vy) > 1.5 || Math.abs(homeX - body.x) > 0.5;
        nodes[index].style.transform =
          `translate(-50%, -50%) translate(${body.x.toFixed(1)}px, ${body.y.toFixed(1)}px)`;
      });

      frame = moving ? requestAnimationFrame(step) : 0;
    };

    wake.current = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };
    const track = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      wake.current();
    };

    wake.current();
    addEventListener("pointermove", track);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", track);
      wake.current = () => {};
    };
  }, []);

  return (
    <div ref={root} className="balls" aria-hidden="true">
      {BALLS.map((ball) => (
        <span
          key={ball.name}
          data-in-use={inUse.includes(ball.name)}
          style={{ left: `calc(50% + ${ball.x}rem)`, top: `${ball.y}%`, width: `${ball.size}rem` }}
        >
          {ball.name}
        </span>
      ))}
    </div>
  );
}
