// Run state + seeded RNG (deterministic screenshots and tests).
import { STARTER_DECK, NIGHTS, DIFFICULTIES } from './config.js';

export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function shuffle(rng, arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function newRun(seed, difficultyId = 'normal', endless = false) {
  return {
    seed, rng: makeRng(seed), difficulty: DIFFICULTIES.find(d => d.id === difficultyId) || DIFFICULTIES[1],
    endless, night: 0, loop: 0, screen: 'title',
    player: { hp: 60, maxHp: 60, block: 0 },
    deck: [...STARTER_DECK], relics: [], score: 0, wins: 0,
    duel: null, reward: null, log: [], lastFx: [],
  };
}
export function startDuel(run) {
  const base = NIGHTS[run.night % NIGHTS.length];
  const scale = 1 + run.loop * 0.35;
  const hp = Math.round(base.hp * run.difficulty.foeHp * scale);
  run.duel = {
    foe: { ...base, hp, maxHp: hp, block: 0, burn: 0, burnTurns: 0, hand: 5 },
    drawPile: shuffle(run.rng, run.deck), discard: [], hand: [],
    flame: 3, maxFlame: 3, turn: 1, tideIdx: 0, intentIdx: 0,
    intent: 0, playedSuits: {}, firstCardFree: false, anchorUsed: false,
  };
  if (run.relics.includes('mirror2')) run.player.block = 8;
  return run.duel;
}
export function foeIntent(run) {
  const d = run.duel;
  const raw = d.foe.pattern[d.intentIdx % d.foe.pattern.length];
  return Math.max(0, Math.round(raw * run.difficulty.foeDmg * (1 + run.loop * 0.2)) - (d.weaken || 0));
}
