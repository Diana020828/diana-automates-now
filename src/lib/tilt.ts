import type { PointerEvent } from "react";

const DEGREES = 3;

/** Leans the tile under the mouse towards it. Goes on the container of the tiles. */
export function tiltTiles(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const container = event.currentTarget;
  for (const tile of container.children as HTMLCollectionOf<HTMLElement>) {
    if (event.type === "pointerleave" || !tile.contains(event.target as Node)) {
      tile.style.removeProperty("--lean-x");
      tile.style.removeProperty("--lean-y");
      continue;
    }
    const box = tile.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    tile.style.setProperty("--lean-x", `${(-y * 2 * DEGREES).toFixed(2)}deg`);
    tile.style.setProperty("--lean-y", `${(x * 2 * DEGREES).toFixed(2)}deg`);
  }
}
