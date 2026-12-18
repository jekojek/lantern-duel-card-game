// Entry: mouse-only input (click card / click button), no keyboard needed.
import { newRun, startDuel } from './state.js';
import { beginTurn, playCard, endTurn, takeReward } from './combat.js';
import { render } from './render.js';
import { shotRun } from './shots.js';

const root = document.getElementById('app');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') || 7);
let run = params.get('shot') ? shotRun(params.get('shot'), seed) : newRun(seed);
let difficulty = 'normal', endless = false;

function show() { render(run, root); }
root.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, i = el.dataset.i;
  if (act === 'diff') { difficulty = i; run = newRun(seed, difficulty, endless); }
  if (act === 'endless') { endless = !endless; run = newRun(seed, difficulty, endless); }
  if (act === 'start' || act === 'restart') {
    run = newRun(seed + Math.floor(Math.random() * 9999), difficulty, endless);
    startDuel(run); run.screen = 'duel'; beginTurn(run);
  }
  if (act === 'endless-run') {
    endless = true;
    run = newRun(seed + 1, difficulty, true);
    startDuel(run); run.screen = 'duel'; beginTurn(run);
  }
  if (act === 'play') playCard(run, Number(i));
  if (act === 'end') endTurn(run);
  if (act === 'reward') takeReward(run, Number(i));
  show();
});
show();
