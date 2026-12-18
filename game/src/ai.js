// Readable opponent + a greedy bot used for balance validation (README).
// The foe's intent is always face-up: charge (0) means it gains block next.
import { CARD_BY_ID } from './config.js';
import { playCard, endTurn, cardCost } from './combat.js';

export function intentLabel(run) {
  const d = run.duel;
  return d.intent === 0 ? '⚡ CHARGING — gains block' : `⚔ Will hit for ${d.intent}`;
}
// Greedy bot: block enough to cover intent, heal when low, else attack.
export function botTurn(run) {
  let guard = 0;
  while (run.screen === 'duel' && guard++ < 12) {
    const d = run.duel;
    let best = -1, bestScore = 0;
    d.hand.forEach((id, i) => {
      const c = CARD_BY_ID[id];
      if (cardCost(run, c) > d.flame) return;
      let s = 1;
      if (c.kind === 'attack' || c.kind === 'burn') s = c.n * 1.2;
      if (c.kind === 'block' || c.kind === 'mirror') s = run.player.block < d.intent ? c.n * 1.4 : 2;
      if (c.kind === 'heal') s = run.player.hp < 25 ? c.n * 1.6 : 1;
      if (c.kind === 'draw' || c.kind === 'wish') s = 6;
      if (c.kind === 'weaken') s = d.intent >= 12 ? 9 : 3;
      if (s > bestScore) { bestScore = s; best = i; }
    });
    if (best < 0) break;
    if (!playCard(run, best)) break;
  }
  if (run.screen === 'duel') endTurn(run);
}
