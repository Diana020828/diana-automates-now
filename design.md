# Design

The site behaves like what Diana builds: a conversation. The visitor says what is going on and gets an answer, then sees the work in a mosaic of soft tiles.

## Color

| Token | Value | Use |
|---|---|---|
| `--paper` | `#faf8fd` | Page background, text on plum |
| `--mist` | `#ede8f8` | What Diana says, tiles |
| `--lavender` | `#bba8f2` | What the visitor says, main action, highlighted tiles |
| `--plum` | `#2a1b2e` | Text, dock, booking tile |

One violet family. The warm colors come only from the portrait and the screenshots; do not add a second accent. Contrast: plum on paper 15:1, plum on lavender 7.7:1.

## Type

- **Fraunces** 400 for the headings, **Instrument Sans** 400 and 700 for everything else. Self-hosted in `public/fonts`.
- Four sizes: `--text-display`, `--text-title`, `--text-lead`, `--text-base`. Do not add a fifth.

## Layout

- Centered column of 47rem for the conversations, mosaic of 80rem for services, work and profile. No full-width color bands.
- Three radii: `--radius-s` for buttons and images, `--radius` for bubbles, `--radius-l` for tiles.
- The navigation is a dock at the bottom of the screen, on every width. There is no top bar and no menu button.

## Conversation

`src/components/chat.tsx` runs the opening (problems) and the closing (questions before booking). A tapped reply becomes a message and its answers join the log; the other replies stay available. Every answer is site copy: no typing indicators, invented messages or fake delays. The prerendered HTML carries all the answers for readers without JavaScript.

## Motion

Soft and springy, like a chat. One easing, `--spring`, for everything that arrives.

- **On load**, under two seconds: the headline words settle, the opening bubble grows from its tail, the replies pop and the tools spring out of the portrait (`tool-balls.tsx`).
- **On tap**: the reply turns into the visitor's message (View Transitions in `chat.tsx`), the answers pop one by one, and the tools that answer uses turn plum and come closer. The screens of the featured case are a deck, and the chosen one comes to the front.
- **Pointer**: the tools step aside, tiles lean up to three degrees, buttons give way.
- **Scroll**: tiles land as they enter (CSS `view()` timelines, with no fallback: other browsers show them in place).

No loops, no typing indicators and no fake delays. With `prefers-reduced-motion` everything stays in its final place.

## Depth

One shadow, `--lift`: long, soft and tinted with plum. It goes on what floats (tools, dock, deck, the tile under the pointer), never on every tile at once.

## Copy

Name the problem and what is built. No figures without a source, no simulated data shown as real, no em dashes. Screenshots of client projects use dummy data.
