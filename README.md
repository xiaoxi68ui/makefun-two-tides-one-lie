# TWO TIDES, ONE LIE: every wrong tap floods a street — bank the clue or drown the clock. 36 scenes, 288 differences, 12 tools, 9 districts

[![bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xiaoxi68ui/makefun-two-tides-one-lie/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/xiaoxi68ui/makefun-two-tides-one-lie/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty **"Make the best spot the difference game"**:
<https://make.fun/bounty/best-spot-the-difference-game-20261215-0400>

A spot-the-difference game where the harbor fights back. Two near-identical
panels — THEN vs NOW — hide 8 differences. Every wrong tap floods one of six
streets, the tide clock floods more, and flooded differences hide underwater
where you cannot tap them. Water reflections lie: they differ between panels
but are not differences, and tapping one steals a clue. Each find earns a
clue token. Spend clues on 12 tide-fighting tools, or bank them for score and
stars. Bank the clue, or drown the clock.

## How to play

- Find all **8 differences** before time runs out or the tide takes street 6.
- Tap either panel with mouse/touch, or move the ring cursor with arrow keys,
  switch panels with `Tab`, and tap with `Enter`.
- Wrong tap = tide rises one street. The tide clock also floods a street on
  a timer that gets faster in later districts.
- Flooded differences cannot be tapped. Drain the tide or wear Dry Boots.
- 3 reflection decoys per scene differ but are lies: tapping one costs a clue
  (or 5 seconds when broke) and breaks your combo, but never floods.
- Fast chains build combo; low-street finds pay elevation and rescue bonuses.
- Keys: `1`-`9`, `0`, `Q`, `W` tools · `H` help · `M` mute · `P` pause · `R` retry.

## Content

- **36 scenes** — 9 districts x 4 times of day, each with its own palette,
  deterministic seeded layout, and identical replay.
- **288 differences** — exactly 8 per scene, covering all 8 kinds in every
  scene: missing, extra, recolor, moved, flipped, resized, sign/flag change,
  and count change.
- **12 tools** — Drain Pump, Freeze Tide, Sandbag, Hint Lantern, Mirror
  Check, Second Look, Clock Wind, Clue Magnet, Tide Chart, Dry Boots, Bell
  Toll, and the Bank Vault.
- **48 harbor curios** — 36 scene curios, 9 district-perfect curios, and 3
  legend curios, tracked in the codex with x/48 progress.
- Campaign map with stars and locks, ledger settlement after every scene,
  procedural canvas art and WebAudio sound. No libraries, no network.
- Progress saves to `localStorage`; forged or corrupt saves are sanitised
  (clamped, deduped, unlocks capped at proven progress).

## Run it

Open `game/index.html` in any browser (works from `file://`), or serve the
folder: `python3 -m http.server` then visit `/game/`.
Screenshot presets: `game/index.html?shot=cover|night|map|ledger`.

## Tests

```sh
node tests/36-scenes-288-differences.test.mjs
node tests/tide-tools-and-save-regressions.test.mjs
```

They verify all 36 scenes x 8 tappable in-bounds differences (288 total),
decoys never masking a difference, deterministic regeneration, full simulated
playthroughs, wrong-tap flooding, every tool, win/lose, and save sanitising.

## Source map

| Area | Files |
| --- | --- |
| `game/js/core/` | Seeded RNG + clamp, boot + frame loop + screenshot presets |
| `game/js/data/` | 9 districts / 36 scene names, 12 tools clue economy, 48 curios codex |
| `game/js/world/` | Harbor object slots, 8 difference kinds, 3 decoy reflections, seeded scene generator |
| `game/js/tide/` | 6-street flooding + tide clock, drain/freeze/sandbag tool effects |
| `game/js/rules/` | Tap judging (found/miss/decoy/flooded), combo + elevation score, win/lose stars + unlocks |
| `game/js/art/` | Sky/sun/clouds/gulls, houses, boats, market stalls, lamps/bells/signs, cats/crabs, flood water, twin panels |
| `game/js/ui/` | HUD countdown + FOUND counter, center 5-LEFT badge with tide ring, 12-tool belt, campaign map, codex grid, ledger settlement, help/pause |
| `game/js/fx/` | Found rings + miss X + particles, floating score + signal banner |
| `game/js/audio/` | Procedural WebAudio chimes and splashes |
| `game/js/input/` | Mouse tap either panel, keyboard cursor + tool keys |
| `game/js/state/` | Save sanitising for forged progress, game state + screen router |
| `game/styles/` | Cream poster layout, big signal type, tool-belt and panels |
| `tests/` | Script loader harness, 288-difference proof, tide/tools/save regressions |

## License

MIT — see `LICENSE`.
