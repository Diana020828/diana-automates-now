# Design

A visitor should know in one screen what Diana does, see her, and be able to book a call.

## Color

| Token | Value | Use |
|---|---|---|
| `--lavender` | `#bba8f2` | First screen, contact, selected option |
| `--plum` | `#2a1b2e` | Text, buttons, problem selector |
| `--paper` | `#faf8fd` | Reading background, text on plum |
| `--mist` | `#ede8f8` | Alternate reading background |

One violet family, from paper to plum. The warm colors of the page come only from the portrait and the screenshots; do not add a second accent. Contrast: plum on paper 15:1, plum on lavender 7.6:1.

## Type

- **Fraunces** 700 for the headings, **Instrument Sans** 400 and 700 for everything else. Self-hosted in `public/fonts`.
- Four sizes: `--text-display`, `--text-title`, `--text-lead`, `--text-base`. Do not add a fifth.

## Layout

- Full-bleed color fields separate sections. No dividers, blurred shapes, rounded labels or section kickers.
- The first screen is a headline on lavender beside the portrait.
- The problem selector replaces the usual feature cards: the visitor picks a problem and reads what Diana builds for it. Panels share one grid cell, so the page does not move.
- The cases page has a sticky index and one large screenshot per case.

## Motion

Only as an answer to an action, 150 to 180 ms. The highlight of the problem selector slides to the chosen row; panels and screenshots fade. Nothing moves on load, on scroll or on a timer. The video plays only when asked.

## Copy

Name the problem and what is built. No figures without a source, no simulated data shown as real, no em dashes. Screenshots of client projects use dummy data.
