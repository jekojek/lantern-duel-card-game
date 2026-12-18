// Combat rules: one click plays a card. Tide boosts one suit each turn;
// two cards of the same suit in a turn trigger that suit's combo.
import { CARD_BY_ID, RELICS, CARDS, TIDES } from './config.js';
import { shuffle, startDuel, foeIntent } from './state.js';

export function drawCards(run, n) {
  const d = run.duel;
  for (let i = 0; i < n; i++) {
    if (!d.drawPile.length) { d.drawPile = shuffle(run.rng, d.discard); d.discard = []; }
    if (d.drawPile.length && d.hand.length < 9) d.hand.push(d.drawPile.pop());
  }
}
export function beginTurn(run) {
  const d = run.duel;
  const keepBlock = run.relics.includes('anchor') && !d.anchorUsed && run.player.block > 0;
  if (keepBlock) d.anchorUsed = true; else if (d.turn > 1) run.player.block = 0;
  d.maxFlame = 3 + (run.relics.includes('oil') ? 1 : 0);
  d.flame = d.maxFlame;
  d.playedSuits = {};
  d.firstCardFree = run.relics.includes('bell');
  d.weaken = 0;
  d.intent = foeIntent(run);
  drawCards(run, 5 + (run.relics.includes('lens') ? 1 : 0));
  run.log.push(`Turn ${d.turn} · ${TIDES[d.tideIdx].label} · foe intends ${d.intent}`);
}
export function cardCost(run, card) {
  return run.duel.firstCardFree ? 0 : card.cost;
}
function comboBonus(run, suit) {
  const mult = run.relics.includes('kite') ? 2 : 1;
  const d = run.duel;
  if (suit === 'ember') { d.foe.hp -= 4 * mult; run.lastFx.push(`▲ combo −${4 * mult}`); }
  if (suit === 'tide') { run.player.block += 5 * mult; run.lastFx.push(`● combo +${5 * mult} block`); }
  if (suit === 'leaf') { heal(run, 4 * mult); run.lastFx.push(`◆ combo heal ${4 * mult}`); }
  if (suit === 'star') { drawCards(run, mult); d.flame += mult; run.lastFx.push(`★ combo draw+flame`); }
}
export function heal(run, n) {
  run.player.hp = Math.min(run.player.maxHp, run.player.hp + n);
}
function hurtFoe(run, n) {
  const d = run.duel;
  const through = Math.max(0, n - d.foe.block);
  d.foe.block = Math.max(0, d.foe.block - n);
  d.foe.hp -= through;
  run.lastFx.push(`−${through} foe HP`);
}
export function playCard(run, handIdx) {
  const d = run.duel;
  const id = d.hand[handIdx];
  if (!id) return false;
  const card = CARD_BY_ID[id];
  const cost = cardCost(run, card);
  if (cost > d.flame) { run.lastFx = ['Not enough flame']; return false; }
  d.flame -= cost;
  d.firstCardFree = false;
  d.hand.splice(handIdx, 1);
  d.discard.push(id);
  run.lastFx = [`${card.name}`];
  const tideSuit = TIDES[d.tideIdx].id;
  const onTide = card.suit === tideSuit;
  let n = card.n;
  if (card.kind === 'attack') {
    if (onTide) n += 3;
    if (run.relics.includes('wick')) n += 2;
    hurtFoe(run, n);
    if (card.m && card.suit === 'leaf') heal(run, card.m);
    if (card.m && card.suit === 'star') drawCards(run, card.m);
    if (card.m && card.suit === 'ember') d.weaken = (d.weaken || 0) + card.m;
  } else if (card.kind === 'block') {
    if (onTide) n += 4;
    if (run.relics.includes('shell')) n += 3;
    run.player.block += n; run.lastFx.push(`+${n} block`);
    if (card.m && card.suit === 'leaf') heal(run, card.m);
    if (card.m && card.suit === 'star') drawCards(run, card.m);
  } else if (card.kind === 'heal') {
    if (onTide) n += 4;
    heal(run, n); run.lastFx.push(`heal ${n}`);
    if (card.m) drawCards(run, card.m);
  } else if (card.kind === 'draw') {
    drawCards(run, n + (onTide ? 1 : 0));
    if (card.id === 'kindle') d.flame += 1;
    run.lastFx.push(`draw ${n}`);
  } else if (card.kind === 'burn') {
    d.foe.burn += n; d.foe.burnTurns = 3; run.lastFx.push(`burn ${d.foe.burn}/turn`);
  } else if (card.kind === 'double') {
    d.foe.burn *= 2; run.lastFx.push(`burn doubled to ${d.foe.burn}`);
  } else if (card.kind === 'weaken') {
    const w = n + (run.relics.includes('ink') ? 3 : 0);
    d.weaken = (d.weaken || 0) + w; run.lastFx.push(`intent −${w}`);
  } else if (card.kind === 'mirror') {
    run.player.block += d.intent; run.lastFx.push(`+${d.intent} block`);
  } else if (card.kind === 'wish') {
    d.flame += 2; run.lastFx.push('+2 flame');
  }
  if (card.id === 'deluge') run.player.block += card.m;
  if (card.id === 'eclipse') d.weaken = (d.weaken || 0) + card.m;
  d.intent = foeIntent(run);
  d.playedSuits[card.suit] = (d.playedSuits[card.suit] || 0) + 1;
  if (d.playedSuits[card.suit] === 2) comboBonus(run, card.suit);
  run.score += 5;
  if (d.foe.hp <= 0) winDuel(run);
  return true;
}
export function endTurn(run) {
  const d = run.duel;
  run.lastFx = [];
  if (d.foe.burnTurns > 0 && d.foe.burn > 0) {
    const tick = d.foe.burn + (run.relics.includes('coal') ? 2 : 0);
    d.foe.hp -= tick; d.foe.burnTurns--;
    run.lastFx.push(`🔥 burn −${tick}`);
    if (d.foe.hp <= 0) return winDuel(run);
  }
  const intent = d.intent;
  if (intent === 0) {
    d.foe.block += 8 + run.night * 2;
    run.lastFx.push(`Foe charges: +${8 + run.night * 2} block`);
  } else {
    const through = Math.max(0, intent - run.player.block);
    run.player.block = Math.max(0, run.player.block - intent);
    run.player.hp -= through;
    run.lastFx.push(`Foe hits ${intent} (−${through} HP)`);
  }
  d.intentIdx++;
  d.discard.push(...d.hand); d.hand = [];
  d.turn++;
  d.tideIdx = (d.tideIdx + 1) % TIDES.length;
  if (run.player.hp <= 0) { run.screen = 'loss'; return; }
  beginTurn(run);
}
export function winDuel(run) {
  run.wins++;
  run.score += 100 + run.night * 25;
  if (run.relics.includes('seed')) heal(run, 3);
  const lastNight = run.night >= 6;
  if (lastNight && !run.endless) { run.screen = 'win'; return; }
  if (lastNight && run.endless) { run.loop++; run.night = 0; }
  else run.night++;
  run.reward = makeReward(run);
  run.screen = 'reward';
}
export function makeReward(run) {
  const pool = shuffle(run.rng, CARDS.map(c => c.id)).slice(0, 2)
    .map(id => ({ type: 'card', id }));
  const relicPool = RELICS.filter(r => !run.relics.includes(r.id));
  if (relicPool.length) pool.push({ type: 'relic', id: shuffle(run.rng, relicPool)[0].id });
  else pool.push({ type: 'heal', id: 'heal' });
  return shuffle(run.rng, pool);
}
export function takeReward(run, idx) {
  const r = run.reward[idx];
  if (!r) return;
  if (r.type === 'card') run.deck.push(r.id);
  if (r.type === 'relic') {
    run.relics.push(r.id);
    if (r.id === 'heart') { run.player.maxHp += 14; heal(run, 14); }
  }
  if (r.type === 'heal') heal(run, 18);
  run.reward = null;
  startDuel(run);
  run.screen = 'duel';
  beginTurn(run);
}
