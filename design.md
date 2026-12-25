# Design

The visitor meets their own problem and solves it with one button: unanswered messages fall on the headline and pile up, and "Answer them all" lines them up with a reply. The rest of the page keeps that scale: one flat color per screen, one big sentence and one drawing.

## Color

| Token | Value | Use |
|---|---|---|
| `--lavender` | `#b39bff` | Opening, services, contact, main action |
| `--plum` | `#2a1b2e` | Text, dock, dark bands, answered messages |
| `--mist` | `#ede8f8` | Quiet bands |
| `--paper` | `#faf8fd` | Page background, messages, text on plum |

One violet family. The warm colors come only from the portrait and the screenshots; do not add a second accent.

## Type

- **Fraunces** 400 for headlines, **Instrument Sans** 400 and 700 for everything else. Self-hosted in `public/fonts`.
- Headlines: `--text-display` (opening, contact) and `--text-shout` (one per section). Reading: `--text-title`, `--text-lead`, `--text-base`. Do not add another.

## Layout

- `band`: every section goes from edge to edge in one color. Two neighbours never share it.
- Services are full screens that stack like cards. Below 60rem, or on short windows, they scroll as normal sections.
- The navigation is a dock at the bottom of the screen, on every width.

## The pile

`src/lib/pile.ts` runs the messages with matter-js, loaded after the page. The button and the dock are solid, so nothing hides them. Messages can be dragged and thrown; on touch, a vertical swipe still scrolls.

- The messages are samples and live in `hero.messages`: what a lead writes and a shorter answer, because both share the same bubble.
- Below 60rem only the first seven are used.
- It sleeps when everything is still or out of view. With `prefers-reduced-motion` the messages appear already answered and in order.

## Motion

One easing, `--spring`, for everything that arrives.

- **In view, once:** the drawing of each service (`service-drawing.tsx`).
- **Scroll:** headlines and the featured screens slide in (CSS `view()`, with no fallback: other browsers show them in place).
- **On tap:** a problem opens its answer, a question becomes the visitor's message (`chat.tsx`), the chosen screen comes to the front of the deck.
- **Pointer:** the deck of screens leans towards it.

No loops, no typing indicators and no fake delays.

## Copy

Name the problem and what is built. No figures without a source, no simulated data shown as real, no em dashes. Screenshots of client projects use dummy data.
