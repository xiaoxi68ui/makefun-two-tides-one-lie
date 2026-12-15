# TWO TIDES, ONE LIE: every wrong tap floods a street — bank the clue or drown the clock. 36 scenes, 288 differences, 12 tools, 48 curios

[![bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xiaoxi68ui/makefun-two-tides-one-lie/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xiaoxi68ui/makefun-two-tides-one-lie/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty **"Make the best spot the difference game"**:
<https://make.fun/bounty/best-spot-the-difference-game-20261215-0400>

Spot the difference where the harbor fights back. Two big pictures — THEN
vs NOW — hide 8 lies around one giant subject: a lighthouse, a moon bell,
a ferris wheel, a whale. **Every wrong tap floods one of six streets**,
and the water rises in both pictures where you can watch it. Three decoy
reflections shimmer in the flood and lie about being differences. Every
find pays one clue: spend clues on 12 tide-fighting tools, or **bank them
for time and points**. Bank the clue, or drown the clock.

## How to play

- Find all **8 differences** in 90 seconds, before the tide floods street 6.
- Tap either picture with the mouse, or drive the red cursor with arrow
  keys and tap with `Enter`. Found lies ring gold and number up 1–8.
- Wrong tap = tide rises one street. Decoy reflections count as wrong.
- Keys `1`–`9`, `0`, `Q`, `W` fire the 12 tools; `B` banks clues
  (+4 seconds and +25 points each); `H` help, `P` pause, `M` mute,
  `Esc` campaign map.

## Content

- **36 scenes** — 9 districts x 4 stops, each district built around one
  giant hero subject with its own palette, seeded and deterministic.
- **288 differences** — exactly 8 per scene, one of each kind every time:
  missing, colour, count, flipped, lit, size, moved, symbol.
- **12 tools** — Hint, Freeze, Drain, Sandbag, Lantern, Compass, Bell,
  Net, Anchor, Spyglass, Chart and the 2nd Bell, all paid in clues.
- **48 harbor curios** — one per scene plus twelve for perfect dry
  finishes, tracked in the codex; campaign map with stars and locks;
  a ledger of stars, curios and tool prices.
- Procedural canvas art and WebAudio sound. No libraries, no network,
  progress in `localStorage` with forged-save sanitising.

## Run it

Open `game/index.html` in any desktop browser (works from `file://`).
Screenshot presets pose real game states:
`game/index.html?shot=cover|night|map|ledger`.

## Tests

```sh
node --test tests/*.test.mjs
```

They prove 36 scenes x 8 tappable differences (288), deterministic
seeding, every tool's effect and clue cost, six-street flooding, decoy
traps, banking, clock loss, star/curio/unlock awards, forged-save
clamping, and the layout rule that the twin pictures own 65%+ of the frame.

## Source map

| Area | Files |
| --- | --- |
| `game/js/core/` | Seeded RNG + layout constants, boot + frame loop + screenshot presets |
| `game/js/data/` | 9 districts / 36 scenes, 12-tool clue economy, 48 curios |
| `game/js/world/` | Big tappable slots, 8 difference kinds, 3 decoy reflections, seeded generator |
| `game/js/tide/` | 6-street flooding, drain/freeze/sandbag tool effects + banking |
| `game/js/rules/` | Tap judging, combo clock, win/lose stars and unlocks |
| `game/js/art/` | Sky/sun/moon, houses, boat, street furniture, lamp/flag/clock, cat, flood, twin panels + 9 heroes |
| `game/js/ui/` | Signal row + numeric strip, centre tide gauge, 12-tool belt, map, codex, ledger, help/pause/result |
| `game/js/fx/` | Numbered gold found rings, miss X, particles, message pill |
| `game/js/audio/` | Procedural WebAudio chimes and splashes |
| `game/js/input/` | Mouse tap either panel, keyboard cursor + tool keys |
| `game/js/state/` | Forged-save sanitising, game state + screen router |
| `tests/` | Script loader, 288-difference proof, tide/tools/save regressions |

## License

MIT — see `LICENSE`.
