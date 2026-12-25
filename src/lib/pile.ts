import Matter from "matter-js";

const { Bodies, Body, Composite, Constraint, Engine, Query, Sleeping } = Matter;

const STEP = 1000 / 60;
const WALL = 400;
const MAX_THROW = 45;
// Spring that carries each message to its row
const STIFFNESS = 110;
const DAMPING = 15;
// Below this width there is one column, and the button would jam the pile
const WIDE = 960;
// Messages fall big and shrink to fit their row
const ROW_SCALE = 0.68;
const AXES = ["x", "y", "angle", "scale"] as const;

type Pose = { x: number; y: number; angle: number; scale: number };

type Item = Pose & {
  node: HTMLElement;
  body: Matter.Body;
  speed: Pose;
};

type PileOptions = {
  root: HTMLElement;
  /** In reading order; the ones hidden by the styles are ignored */
  messages: HTMLElement[];
  portrait: HTMLElement;
  /** Where the portrait rests once everything is in order */
  portraitSlot: HTMLElement;
  /** The rows of ordered messages start below this element */
  above: HTMLElement;
  obstacle: HTMLElement;
};

/** Messages with real weight: they fall, pile up, can be thrown, and line up when asked. */
export function createPile({ root, messages, portrait, portraitSlot, above, obstacle }: PileOptions) {
  let engine = Engine.create();
  let items: Item[] = [];
  let targets: Pose[] = [];
  let sorted = false;
  let frame = 0;
  let last = 0;
  let pending = 0;
  let visible = true;
  let grip: Matter.Constraint | undefined;
  let width = root.clientWidth;

  const shown = () => messages.filter((node) => node.offsetWidth > 0);

  function boxOf(node: HTMLElement) {
    const base = root.getBoundingClientRect();
    const box = node.getBoundingClientRect();
    return { x: box.left - base.left, y: box.top - base.top, width: box.width, height: box.height };
  }

  // The dock is fixed: measured from the bottom, it does not depend on the scroll
  function dockBox() {
    const dock = document.querySelector<HTMLElement>(".dock")!;
    return {
      x: dock.getBoundingClientRect().left,
      y: root.clientHeight - parseFloat(getComputedStyle(dock).bottom) - dock.offsetHeight,
      width: dock.offsetWidth,
      height: dock.offsetHeight,
    };
  }

  function buildWorld() {
    engine = Engine.create({ enableSleeping: true, gravity: { x: 0, y: 1.25 } });
    const height = root.clientHeight;
    const fixed = { isStatic: true, friction: 0.6 };
    Composite.add(engine.world, [
      Bodies.rectangle(width / 2, height + WALL / 2 - 10, width * 3, WALL, fixed),
      Bodies.rectangle(-WALL / 2, 0, WALL, height * 6, fixed),
      Bodies.rectangle(width + WALL / 2, 0, WALL, height * 6, fixed),
      ...(width < WIDE ? [dockBox()] : [boxOf(obstacle), dockBox()]).map((box) =>
        Bodies.rectangle(box.x + box.width / 2, box.y + box.height / 2, box.width, box.height, {
          ...fixed,
          chamfer: { radius: 14 },
        }),
      ),
    ]);
  }

  function spawn() {
    const material = { restitution: 0.3, friction: 0.35, frictionAir: 0.012, density: 0.0012 };
    const still = { x: 0, y: 0, angle: 0, scale: 0 };
    items = shown().map((node, index) => {
      // The golden ratio spreads them without a visible pattern
      const x = width * (0.12 + 0.76 * ((index * 0.618) % 1));
      const body = Bodies.rectangle(x, -80 - index * 110, node.offsetWidth, node.offsetHeight, {
        ...material,
        angle: ((index % 5) - 2) * 0.22,
        chamfer: { radius: 18 },
      });
      return { node, body, ...still, scale: 1, speed: { ...still } };
    });
    const face = Bodies.circle(width * 0.62, -320, portrait.offsetWidth / 2, { ...material, restitution: 0.55 });
    items.push({ node: portrait, body: face, ...still, scale: 1, speed: { ...still } });
    Composite.add(
      engine.world,
      items.map((item) => item.body),
    );
  }

  function slots(): Pose[] {
    const nodes = shown();
    const head = boxOf(above);
    const top = head.y + head.height + 20;
    const columns = width < WIDE ? 1 : 4;
    const rows = Math.ceil(nodes.length / columns);
    const column = head.width / columns;
    const room = (dockBox().y - 16 - top) / rows;
    const widest = Math.max(...nodes.map((node) => node.offsetWidth));
    const height = nodes[0].offsetHeight;
    const scale = Math.min(ROW_SCALE, (column - 12) / widest, (room - 6) / height);
    const row = Math.min(room, height * scale + 12);
    const face = boxOf(portraitSlot);
    return [
      ...nodes.map((node, index) => ({
        x: head.x + column * (index % columns) + (node.offsetWidth * scale) / 2,
        y: top + row * Math.floor(index / columns) + (height * scale) / 2,
        angle: 0,
        scale,
      })),
      { x: face.x + face.width / 2, y: face.y + face.height / 2, angle: 0, scale: 1 },
    ];
  }

  function paint({ node, x, y, angle, scale }: Item) {
    const left = (x - node.offsetWidth / 2).toFixed(1);
    const top = (y - node.offsetHeight / 2).toFixed(1);
    node.style.transform = `translate(${left}px, ${top}px) rotate(${angle.toFixed(4)}rad) scale(${scale.toFixed(3)})`;
  }

  function fall(elapsed: number) {
    pending = Math.min(pending + elapsed, STEP * 3);
    while (pending >= STEP) {
      Engine.update(engine, STEP);
      pending -= STEP;
    }
    for (const item of items) {
      item.x = item.body.position.x;
      item.y = item.body.position.y;
      item.angle = item.body.angle;
      paint(item);
    }
    return grip !== undefined || items.some((item) => !item.body.isSleeping);
  }

  function lineUp(elapsed: number) {
    const dt = Math.min(elapsed / 1000, 1 / 40);
    let moving = false;
    items.forEach((item, index) => {
      const goal = targets[index];
      for (const axis of AXES) {
        item.speed[axis] += ((goal[axis] - item[axis]) * STIFFNESS - item.speed[axis] * DAMPING) * dt;
        item[axis] += item.speed[axis] * dt;
        moving ||= Math.abs(goal[axis] - item[axis]) > 0.01 || Math.abs(item.speed[axis]) > 0.05;
      }
      paint(item);
    });
    return moving;
  }

  function tick(now: number) {
    const elapsed = now - last;
    last = now;
    const moving = sorted ? lineUp(elapsed) : fall(elapsed);
    frame = moving && visible ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    if (frame || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function drop() {
    release();
    sorted = false;
    buildWorld();
    spawn();
    wake();
  }

  function sort() {
    release();
    sorted = true;
    targets = slots();
    for (const item of items) {
      // The shortest way back to upright
      item.angle = Math.atan2(Math.sin(item.angle), Math.cos(item.angle));
      item.speed = { x: 0, y: 0, angle: 0, scale: 0 };
    }
    wake();
  }

  /** The ordered state with no movement */
  function place() {
    sorted = true;
    buildWorld();
    spawn();
    targets = slots();
    items.forEach((item, index) => paint(Object.assign(item, targets[index])));
  }

  function pointOf(event: PointerEvent) {
    const base = root.getBoundingClientRect();
    return { x: event.clientX - base.left, y: event.clientY - base.top };
  }

  function grab(event: PointerEvent) {
    if (sorted || event.button !== 0) return;
    const point = pointOf(event);
    const bodies = items.map((item) => item.body);
    const [body] = Query.point(bodies, point);
    if (!body) return;
    if (event.pointerType === "mouse") event.preventDefault();
    for (const other of bodies) Sleeping.set(other, false);
    grip = Constraint.create({
      pointA: point,
      bodyB: body,
      pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
      length: 0,
      stiffness: 0.12,
      damping: 0.1,
    });
    Composite.add(engine.world, grip);
    root.dataset.holding = "true";
    wake();
  }

  function pull(event: PointerEvent) {
    if (!grip?.bodyB) return;
    grip.pointA = pointOf(event);
    Sleeping.set(grip.bodyB, false);
  }

  function release() {
    if (!grip?.bodyB) return;
    const { bodyB: body } = grip;
    // A hard throw must not cross the walls
    if (body.speed > MAX_THROW) {
      const ratio = MAX_THROW / body.speed;
      Body.setVelocity(body, { x: body.velocity.x * ratio, y: body.velocity.y * ratio });
    }
    Composite.remove(engine.world, grip);
    grip = undefined;
    delete root.dataset.holding;
  }

  const resizing = new ResizeObserver(() => {
    if (root.clientWidth === width) return;
    width = root.clientWidth;
    if (sorted) place();
    else drop();
  });
  const watching = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });

  resizing.observe(root);
  watching.observe(root);
  root.addEventListener("pointerdown", grab);
  addEventListener("pointermove", pull);
  addEventListener("pointerup", release);
  addEventListener("pointercancel", release);

  return {
    drop,
    sort,
    place,
    destroy() {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      watching.disconnect();
      root.removeEventListener("pointerdown", grab);
      removeEventListener("pointermove", pull);
      removeEventListener("pointerup", release);
      removeEventListener("pointercancel", release);
    },
  };
}

export type Pile = ReturnType<typeof createPile>;
