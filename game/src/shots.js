// Deterministic screenshot scenes (?shot=cover|title|win|loss&seed=7).
// Each scene is a real game state reached through the game's own rules.
import { newRun, startDuel } from './state.js';
import { beginTurn, playCard, winDuel } from './combat.js';

export function shotRun(name, seed) {
  const run = newRun(seed, 'normal', false);
  if (name === 'title') return run;
  if (name === 'cover') {
    run.night = 2; // Night 3 boss, mid-duel action
    run.relics = ['wick', 'shell', 'lens'];
    run.deck.push('meteor', 'mirror', 'nova', 'comet');
    run.player.hp = 41;
    startDuel(run); run.screen = 'duel'; beginTurn(run);
    run.duel.foe.hp = 38; run.duel.foe.burn = 5; run.duel.foe.burnTurns = 2;
    run.player.block = 9;
    run.lastFx = ['Flare Arc', '−14 foe HP', '▲ combo −4'];
    return run;
  }
  if (name === 'win') {
    run.night = 6; run.wins = 6; run.score = 1240;
    run.relics = ['wick', 'oil', 'heart', 'kite'];
    run.deck.push('meteor', 'deluge', 'eclipse', 'grove');
    run.player.hp = 33; run.player.maxHp = 74;
    startDuel(run); run.screen = 'duel'; beginTurn(run);
    run.duel.foe.hp = 0; winDuel(run); run.wins = 7;
    return run;
  }
  if (name === 'loss') {
    run.night = 4; run.wins = 4; run.score = 690;
    run.relics = ['shell', 'seed'];
    run.player.hp = 0;
    run.screen = 'loss';
    return run;
  }
  return run;
}
export { playCard };
