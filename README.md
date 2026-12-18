# lantern-duel-card-game

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/jekojek/lantern-duel-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/jekojek/lantern-duel-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**🏮 Lantern Duel — 7 nights, 24 cards, 12 relics, 3 bosses.** A roguelite card
duel: attack on Ember tide, block on Tide, heal on Leaf, draw on Star — the tide
rotates every turn, the foe's intent is always face-up, and playing two cards of
one suit triggers its combo. Win a night, draft 1 of 3 (card / relic / rest),
face a distinct boss on nights 3, 5 and 7. Mouse only: click a card, click
END TURN. Calm / Normal / Storm difficulty plus an endless loop mode.

Suits are told apart by colour **and** shape: ▲ Ember (orange, attack),
● Tide (blue, block), ◆ Leaf (green, heal), ★ Star (gold, draw).

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

Entrypoint for the grader: `node main.ts` copies `game/` + `screenshots/` to
`MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json`.

## Validation

- **Method:** a greedy bot (`game/src/ai.js`, same rules code as the game)
  plays full 7-night runs headlessly (`test-sim.mjs`, seeds 1–60 per
  difficulty), plus rule/orientation asserts (24 cards, 12 relics, 7 nights,
  3 bosses, draw pile left of discard, foe hand + intent + life shown,
  win/loss screens, deterministic seed).
- **Baseline / comparison:** difficulty ladder as the yardstick — the same bot
  should cruise Calm, contest Normal, and struggle on Storm.
- **Measured result (last run):** Calm 59/60 full-run wins (avg 6.98/7 nights),
  Normal 35/60 (6.42/7), Storm 16/60 (4.87/7); 12/12 asserts pass, twice.
- **Alternatives tried and dropped:** Normal at foe HP ×1.0 / damage ×1.0 gave
  the bot 52/60 wins (too easy, dropped); ×1.12 / ×1.18 kept (35/60).
- **Limitations:** bot balance is not human balance and not a judge score;
  screenshots are deterministic seeded scenes (`?shot=cover|title|win|loss&seed=7`,
  1280×800) of real game states.
- **Reproduce:** `node test-sim.mjs` from the entry folder; play via
  `node serve.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=xesesfrd&utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
