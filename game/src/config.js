// Lantern Duel data: 24 cards, 12 relics, 7 nights, 3 bosses, 4 suits.
// Suits are told apart by colour AND shape, never by text alone.
export const SUITS = {
  ember: { name: 'Ember', shape: '▲', color: '#ff7a3c', tide: 'attack' },
  tide:  { name: 'Tide',  shape: '●', color: '#3cc8ff', tide: 'block' },
  leaf:  { name: 'Leaf',  shape: '◆', color: '#7ee787', tide: 'heal' },
  star:  { name: 'Star',  shape: '★', color: '#ffd94d', tide: 'draw' },
};
// kind: attack | block | heal | draw | burn | drain | double | weaken
export const CARDS = [
  { id:'spark',   name:'Spark Jab',      suit:'ember', cost:1, kind:'attack', n:6,  text:'Deal 6' },
  { id:'flare',   name:'Flare Arc',      suit:'ember', cost:2, kind:'attack', n:11, text:'Deal 11' },
  { id:'cinder',  name:'Cinder Kiss',    suit:'ember', cost:1, kind:'burn',   n:3,  text:'Burn 3 × 3 turns' },
  { id:'meteor',  name:'Paper Meteor',   suit:'ember', cost:3, kind:'attack', n:19, text:'Deal 19' },
  { id:'kindle',  name:'Kindle',         suit:'ember', cost:0, kind:'draw',   n:1,  text:'Draw 1, gain 1 flame' },
  { id:'backdraft',name:'Backdraft',     suit:'ember', cost:2, kind:'double', n:0,  text:'Double your burn' },
  { id:'splash',  name:'Splash Guard',   suit:'tide',  cost:1, kind:'block',  n:7,  text:'Block 7' },
  { id:'wavewall',name:'Wave Wall',      suit:'tide',  cost:2, kind:'block',  n:13, text:'Block 13' },
  { id:'undertow',name:'Undertow',       suit:'tide',  cost:1, kind:'weaken', n:4,  text:'Foe intent −4' },
  { id:'mirror',  name:'Mirror Pool',    suit:'tide',  cost:2, kind:'mirror', n:0,  text:'Block = foe intent' },
  { id:'ripple',  name:'Ripple Step',    suit:'tide',  cost:0, kind:'block',  n:4,  text:'Block 4' },
  { id:'deluge',  name:'Deluge',         suit:'tide',  cost:3, kind:'attack', n:14, text:'Deal 14, Block 8', m:8 },
  { id:'moss',    name:'Moss Poultice',  suit:'leaf',  cost:1, kind:'heal',   n:6,  text:'Heal 6' },
  { id:'thorn',   name:'Thorn Fan',      suit:'leaf',  cost:1, kind:'attack', n:5,  text:'Deal 5, heal 2', m:2 },
  { id:'bloom',   name:'Night Bloom',    suit:'leaf',  cost:2, kind:'heal',   n:11, text:'Heal 11' },
  { id:'roots',   name:'Deep Roots',     suit:'leaf',  cost:2, kind:'block',  n:9,  text:'Block 9, heal 3', m:3 },
  { id:'spore',   name:'Spore Cloud',    suit:'leaf',  cost:1, kind:'weaken', n:6,  text:'Foe intent −6' },
  { id:'grove',   name:'Grove Heart',    suit:'leaf',  cost:3, kind:'heal',   n:16, text:'Heal 16, draw 1', m:1 },
  { id:'glint',   name:'Glint',          suit:'star',  cost:0, kind:'draw',   n:2,  text:'Draw 2' },
  { id:'comet',   name:'Comet Tail',     suit:'star',  cost:2, kind:'attack', n:9,  text:'Deal 9, draw 1', m:1 },
  { id:'wish',    name:'Small Wish',     suit:'star',  cost:1, kind:'wish',   n:0,  text:'Gain 2 flame' },
  { id:'eclipse', name:'Eclipse',        suit:'star',  cost:3, kind:'attack', n:16, text:'Deal 16, foe intent −6', m:6 },
  { id:'orbit',   name:'Orbit',          suit:'star',  cost:1, kind:'block',  n:5,  text:'Block 5, draw 1', m:1 },
  { id:'nova',    name:'Nova Letter',    suit:'star',  cost:2, kind:'burn',   n:5,  text:'Burn 5 × 3 turns' },
];
export const CARD_BY_ID = Object.fromEntries(CARDS.map(c => [c.id, c]));
export const STARTER_DECK = ['spark','spark','flare','splash','splash','wavewall','moss','thorn','glint','ripple'];
export const RELICS = [
  { id:'oil',    name:'Lamp Oil',      icon:'🪔', text:'+1 flame every turn' },
  { id:'wick',   name:'Long Wick',     icon:'🕯', text:'Attack cards +2' },
  { id:'shell',  name:'Tide Shell',    icon:'🐚', text:'Block cards +3' },
  { id:'seed',   name:'Moon Seed',     icon:'🌱', text:'Heal 3 each night won' },
  { id:'lens',   name:'Star Lens',     icon:'🔭', text:'Draw +1 card each turn' },
  { id:'coal',   name:'Slow Coal',     icon:'🔥', text:'Burn ticks +2' },
  { id:'mirror2',name:'Cracked Mirror',icon:'🪞', text:'Start each duel with 8 block' },
  { id:'bell',   name:'Harbour Bell',  icon:'🔔', text:'First card each turn costs 0' },
  { id:'ink',    name:'Squid Ink',     icon:'🦑', text:'Weaken effects +3' },
  { id:'heart',  name:'Paper Heart',   icon:'💛', text:'+14 max life, heal 14' },
  { id:'kite',   name:'Storm Kite',    icon:'🪁', text:'Suit combo bonus doubled' },
  { id:'anchor', name:'Brass Anchor',  icon:'⚓', text:'Block carries over once' },
];
// 7 nights; bosses on nights 3, 5, 7 with distinct readable patterns.
export const NIGHTS = [
  { name:'Night 1 · First Lantern', foe:'Moth Keeper',   hp:34,  icon:'🦋', pattern:[7,9,0,11] },
  { name:'Night 2 · Wet Steps',     foe:'Puddle Imp',    hp:44,  icon:'💧', pattern:[9,0,12,8] },
  { name:'Night 3 · BOSS',          foe:'The Drowned Bell', hp:62, icon:'🔔', boss:true, pattern:[12,0,16,9,18] },
  { name:'Night 4 · Paper Roofs',   foe:'Kite Witch',    hp:56,  icon:'🪁', pattern:[11,13,0,15] },
  { name:'Night 5 · BOSS',          foe:'Captain Undertow', hp:78, icon:'⚓', boss:true, pattern:[14,18,0,12,20] },
  { name:'Night 6 · Starless',      foe:'Void Usher',    hp:70,  icon:'🌑', pattern:[15,0,17,13] },
  { name:'Night 7 · FINAL BOSS',    foe:'The Last Lighthouse', hp:96, icon:'🗼', boss:true, pattern:[16,20,0,14,24] },
];
export const TIDES = [
  { id:'ember', label:'EMBER TIDE ▲ attack +3', color:'#ff7a3c' },
  { id:'tide',  label:'TIDE ● block +4',        color:'#3cc8ff' },
  { id:'leaf',  label:'LEAF TIDE ◆ heal +4',    color:'#7ee787' },
  { id:'star',  label:'STAR TIDE ★ draw +1',    color:'#ffd94d' },
];
export const DIFFICULTIES = [
  { id:'calm',   label:'Calm',   foeHp:0.85, foeDmg:0.8 },
  { id:'normal', label:'Normal', foeHp:1.12, foeDmg:1.18 },
  { id:'storm',  label:'Storm',  foeHp:1.35, foeDmg:1.45 },
];
