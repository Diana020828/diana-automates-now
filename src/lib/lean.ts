import type { PointerEvent } from "react";

/** Publishes the mouse position in the element, from -1 to 1, for its styles to lean with it. */
export function leanTowardsPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const { style } = event.currentTarget;
  if (event.type === "pointerleave") {
    style.removeProperty("--lean-x");
    style.removeProperty("--lean-y");
    return;
  }
  const box = event.currentTarget.getBoundingClientRect();
  style.setProperty("--lean-x", (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
  style.setProperty("--lean-y", (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
}
