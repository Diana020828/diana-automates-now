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

Only as an answer to an action, 150 to 180 ms. A new message comes up from the replies; screenshots fade when they change. Nothing moves on load, on scroll or on a timer. The video plays only when asked.

## Copy

Name the problem and what is built. No figures without a source, no simulated data shown as real, no em dashes. Screenshots of client projects use dummy data.
