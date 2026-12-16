# Mirrorwick Atelier — Spot the Difference

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jibulbulish/spot16-20261216/rank.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jibulbulish/spot16-20261216/reward.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261216-0400)

Eight hand-painted plates hang in the Mirrorwick Atelier — a dawn market, a
lighthouse harbour, a rainy bookshop, an alpine station, a coral reef, a
night festival street, a botanical glasshouse, and an astronomer's rooftop.
Each plate is painted twice: once true, once with **ten details quietly
altered** (80 differences in all). Compare the twins side by side and click
each change on either picture.

Every scene is drawn in code on canvas — gradients, grain, glow, crowds,
coral, fireworks, a milky way — with no image assets, no fonts, no network
requests and no sound. It plays offline in a desktop browser from static
files.

## How to play

- **Gallery** — pick any of the eight plates (Gentle → Expert); stars and
  best scores are remembered between visits.
- **Click either picture** to ring a difference. Rings appear on both twins,
  with a counter of how many are still hiding and a row of progress pips.
- **Streaks** earn bonus points (+20 per link); wrong clicks cost 25 points
  and break the streak.
- **Hints** (3 per plate, −50) pulse a dashed ring around a hidden change
  and name the region. **Lens** magnifies whichever picture you hover.
- **Relaxed** mode counts up; **Against the clock** counts down per tier,
  wrong clicks burn five seconds, and leftover time converts to score.
- **Keyboard**: arrow keys / WASD move a reticle, Enter marks, Q/E switch
  picture, H hint, L lens, Esc back to the gallery.
- Finish a plate for a star rating (mistakes and hints count against it)
  and a full score breakdown; finish all eight to complete the atelier.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or serve `game/` with any static file server and open `game/index.html`.

## Layout

- `game/index.html` — page, styling, gallery/HUD/overlay markup
- `game/src/paint.js` — shared painter's kit (seeded detail, lanterns, cats…)
- `game/src/scenes-a.js`, `game/src/scenes-b.js` — the eight plates; each
  painter draws both twins, flipping exactly its ten listed differences
- `game/src/main.js` — gallery, marking, hints, lens, timer, keyboard, shots
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts` (kit copy, unchanged)
- `screenshots/` — real renders of the game (`?shot=play1|play2|play3|gallery`)

Dry-run the hand-in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

## License

MIT — see `LICENSE`.
