// DOM rendering: title map, duel table (both hands), reward, win, loss.
import { SUITS, CARD_BY_ID, RELICS, NIGHTS, TIDES, DIFFICULTIES } from './config.js';
import { intentLabel } from './ai.js';
import { cardCost } from './combat.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export function cardHtml(id, opts = {}) {
  const c = CARD_BY_ID[id], s = SUITS[c.suit];
  const cost = opts.cost ?? c.cost;
  return `<button class="card suit-${c.suit} ${opts.dim ? 'dim' : ''}" data-act="${opts.act || ''}" data-i="${opts.i ?? ''}" style="--suit:${s.color}">
    <span class="cost">${cost}🔥</span><span class="shape">${s.shape}</span>
    <span class="cname">${esc(c.name)}</span>
    <span class="cval">${c.n || '✦'}</span>
    <span class="ctext">${esc(c.text)}</span>
    <span class="csuit">${s.shape} ${s.name}</span></button>`;
}
function hpBar(hp, max, cls) {
  const pct = Math.max(0, Math.min(100, hp / max * 100));
  return `<div class="hpbar ${cls}"><i style="width:${pct}%"></i><b>${Math.max(0, hp)} / ${max} HP</b></div>`;
}
function relicRow(run) {
  if (!run.relics.length) return '<div class="relics empty">No relics yet — win a night to draft one of 12</div>';
  return `<div class="relics">${run.relics.map(id => {
    const r = RELICS.find(x => x.id === id);
    return `<span class="relic" title="${esc(r.text)}">${r.icon} ${esc(r.name)}</span>`;
  }).join('')}</div>`;
}
export function renderTitle(run) {
  const nights = NIGHTS.map((n, i) =>
    `<div class="night ${n.boss ? 'boss' : ''}"><span>${n.icon}</span><b>${esc(n.name)}</b><small>${esc(n.foe)} · ${n.hp} HP</small></div>`).join('');
  return `<section class="screen title">
    <h1>🏮 LANTERN DUEL</h1>
    <p class="pitch">7 nights · 24 cards · 12 relics · 3 bosses — attack on Ember tide,
    block on Tide, read the foe's face-up intent, combo two cards of one suit.</p>
    <div class="nights">${nights}</div>
    <div class="row">
      ${DIFFICULTIES.map(d => `<button class="btn ${run.difficulty.id === d.id ? 'sel' : ''}" data-act="diff" data-i="${d.id}">${d.label}</button>`).join('')}
      <button class="btn ${run.endless ? 'sel' : ''}" data-act="endless">♾ Endless ${run.endless ? 'ON' : 'OFF'}</button>
    </div>
    <button class="btn big" data-act="start">▶ Start Night 1 — click cards to play</button>
    <p class="how">🖱 Mouse only: click a card to play it · click END TURN when done.
    ▲ Ember attack · ● Tide block · ◆ Leaf heal · ★ Star draw — tide rotates every turn.</p>
  </section>`;
}
export function renderDuel(run) {
  const d = run.duel, tide = TIDES[d.tideIdx];
  const foeHand = Array.from({ length: d.foe.hand }, () => '<span class="back">🏮</span>').join('');
  const hand = d.hand.map((id, i) => {
    const c = CARD_BY_ID[id];
    return cardHtml(id, { act: 'play', i, cost: cardCost(run, c), dim: cardCost(run, c) > d.flame });
  }).join('');
  return `<section class="screen duel">
    <header class="topbar">
      <b>${esc(d.foe.name)}${run.loop ? ` · Loop ${run.loop + 1}` : ''}</b>
      <span class="tide" style="--suit:${tide.color}">${tide.label}</span>
      <span>Turn ${d.turn}</span><span>Score ${run.score}</span><span>Deck ${run.deck.length}</span>
    </header>
    ${relicRow(run)}
    <div class="foe">
      <div class="avatar">${d.foe.icon}</div>
      <div class="foeinfo"><h2>${esc(d.foe.foe)} ${d.foe.boss ? '👑 BOSS' : ''}</h2>
      ${hpBar(d.foe.hp, d.foe.maxHp, 'foe-hp')}
      <div class="badges"><span>🛡 Block ${d.foe.block}</span>${d.foe.burn ? `<span>🔥 Burn ${d.foe.burn}×${d.foe.burnTurns}</span>` : ''}
      <span class="intent">${intentLabel(run)}</span></div></div>
      <div class="foehand"><small>Foe hand</small><div>${foeHand}</div></div>
    </div>
    <div class="fx">${run.lastFx.map(esc).join(' · ') || 'Your move — click a card'}</div>
    <div class="playerrow">
      <div class="pile left"><b>${d.drawPile.length}</b><small>◀ DRAW pile</small></div>
      <div class="you"><h3>🧑 You · 🔥 Flame ${d.flame}/${d.maxFlame} · 🛡 Block ${run.player.block}</h3>
      ${hpBar(run.player.hp, run.player.maxHp, 'you-hp')}</div>
      <div class="pile right"><b>${d.discard.length}</b><small>DISCARD ▶</small></div>
    </div>
    <div class="hand">${hand || '<p class="empty">Hand empty — END TURN to draw</p>'}</div>
    <div class="row"><button class="btn big" data-act="end">END TURN ▶</button>
    <button class="btn" data-act="restart">↺ Restart run</button></div>
  </section>`;
}
export function renderReward(run) {
  const choices = run.reward.map((r, i) => {
    if (r.type === 'card') return `<div class="choice"><h3>New card</h3>${cardHtml(r.id, { act: 'reward', i })}</div>`;
    if (r.type === 'relic') {
      const rel = RELICS.find(x => x.id === r.id);
      return `<div class="choice"><h3>Relic</h3><button class="card reliccard" data-act="reward" data-i="${i}">
        <span class="shape">${rel.icon}</span><span class="cname">${esc(rel.name)}</span>
        <span class="ctext">${esc(rel.text)}</span><span class="csuit">RELIC ${run.relics.length + 1}/12</span></button></div>`;
    }
    return `<div class="choice"><h3>Rest</h3><button class="card reliccard" data-act="reward" data-i="${i}">
      <span class="shape">🌙</span><span class="cname">Sleep</span><span class="ctext">Heal 18 HP</span></button></div>`;
  }).join('');
  return `<section class="screen reward"><h1>🌅 Night won!</h1>
    <p class="pitch">Score ${run.score} · Life ${run.player.hp}/${run.player.maxHp} · Deck ${run.deck.length} cards.
    Draft 1 of 3 — next: ${esc(NIGHTS[run.night % 7].name)} vs ${esc(NIGHTS[run.night % 7].foe)}</p>
    ${relicRow(run)}<div class="choices">${choices}</div></section>`;
}
export function renderEnd(run, won) {
  return `<section class="screen end ${won ? 'win' : 'loss'}">
    <h1>${won ? '🏆 YOU WIN — Dawn over the harbour!' : '💀 YOU LOSE — The lanterns go dark'}</h1>
    <p class="pitch">${won ? 'All 7 nights cleared, 3 bosses beaten.' : `Fell on ${esc(NIGHTS[run.night % 7].name)} vs ${esc(NIGHTS[run.night % 7].foe)}.`}
    Final score <b>${run.score}</b> · Nights won ${run.wins} · Deck ${run.deck.length} · Relics ${run.relics.length}/12</p>
    ${relicRow(run)}
    <h3>Your final deck (${run.deck.length} cards)</h3>
    <div class="hand">${run.deck.slice(0, 7).map(id => cardHtml(id)).join('')}</div>
    <div class="row"><button class="btn big" data-act="restart">▶ Play again</button>
    <button class="btn" data-act="endless-run">♾ Endless mode</button></div>
  </section>`;
}
export function render(run, root) {
  root.innerHTML =
    run.screen === 'title' ? renderTitle(run) :
    run.screen === 'duel' ? renderDuel(run) :
    run.screen === 'reward' ? renderReward(run) :
    renderEnd(run, run.screen === 'win');
}
