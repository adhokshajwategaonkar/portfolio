// The BookMyShow case as a page: a short story in parts that each look different, with
// the concept in the middle as an app you can use. app.js opens it into #viewer.
// All words and sample events are in bms-content.js. The page frame and the phone are in kit.js.
// The concept follows the layout of a ticketing app. It carries no BookMyShow logo or
// wordmark, every screen is labelled as a concept, and nothing in it is real.
import { HEAD, PROBLEM, USER, CAUSES, TODAY, CONCEPT, HARD, METRICS, LIMITS, FOOT, CITY, DAYS, SLOTS, CHIPS, CATS, EVENTS, HOME_ROW, DEMO } from './bms-content.js';
import { pad, $, $$, rupee, seed, IC, kick, paras, page, phoneHTML, todoHTML, makePhone, wire } from './kit.js';

let X = null, el = null, R = null, app = null;   // what app.js passed, the page element, the running state, the phone
const paint = d => app.paint(d), toast = t => app.toast(t);

/* ------------------------------------------------------------------ small helpers */
const tix = n => `${n} ${n === 1 ? 'ticket' : 'tickets'}`;
const clock = m => { const h = Math.floor(m / 60) % 24, mi = m % 60; return `${h % 12 || 12}${mi ? ':' + pad(mi) : ''}${h < 12 ? 'am' : 'pm'}`; };
const span = t => `${clock(t[0])} to ${clock(t[1])}`;
const ev = id => EVENTS.find(e => e.id === id);
const day = id => DAYS.find(d => d.id === id);
const slotName = k => { const [d, s] = k.split('-'); return `${day(d).name} ${SLOTS[s]}`; };
const KEYS = DAYS.flatMap(d => d.slots.map(s => `${d.id}-${s}`));
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// the coming Friday, Saturday and Sunday, so the concept is always about this weekend
function dates() {
  const now = new Date(), add = (5 - now.getDay() + 7) % 7, out = {};
  DAYS.forEach((d, i) => { const x = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add + i); out[d.id] = `${x.getDate()} ${MON[x.getMonth()]}`; });
  return out;
}

/* ------------------------------------------------------------------ posters, drawn here
   Each event gets a poster made from its category's two colours and one simple shape. */
function poster(e) {
  const [, bg, fg] = CATS[e.cat], r = seed(e.id), n = (a, b) => +(a + r() * (b - a)).toFixed(1), id = 'pg' + e.id;
  let m = '';
  const k = e.cat;
  if (k === 'comedy') m = `<path d="M${n(30, 50)} -4 L${n(70, 90)} -4 L112 154 L8 154Z" fill="${fg}" opacity=".16"/><rect x="52" y="${n(52, 62)}" width="16" height="30" rx="8" fill="${fg}"/><path d="M44 80a16 16 0 0 0 32 0M60 96v20M48 118h24" stroke="${fg}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`;
  else if (k === 'music' || k === 'dance') m = [0, 1, 2, 3, 4, 5, 6].map(i => { const hh = n(18, 96); return `<rect x="${12 + i * 14.500}" y="${118 - hh}" width="9" height="${hh}" rx="4.500" fill="${fg}" opacity="${(0.45 + r() * 0.55).toFixed(2)}"/>`; }).join('') + `<circle cx="${n(30, 90)}" cy="${n(20, 34)}" r="${n(6, 11)}" fill="${fg}" opacity=".5"/>`;
  else if (k === 'art' || k === 'theatre') m = `<rect x="${n(14, 24)}" y="${n(20, 30)}" width="56" height="74" fill="none" stroke="${fg}" stroke-width="4" transform="rotate(${n(-9, -3)} 60 70)"/><rect x="${n(46, 56)}" y="${n(46, 58)}" width="50" height="62" fill="${fg}" opacity=".85" transform="rotate(${n(3, 9)} 70 80)"/><circle cx="${n(34, 50)}" cy="${n(108, 122)}" r="${n(10, 16)}" fill="${fg}" opacity=".4"/>`;
  else if (k === 'outdoors') m = `<circle cx="${n(70, 92)}" cy="${n(30, 44)}" r="${n(12, 17)}" fill="${fg}"/><path d="M-6 128 ${n(30, 44)} ${n(58, 70)} 78 128Z" fill="${fg}" opacity=".55"/><path d="M40 128 ${n(80, 94)} ${n(76, 88)} 128 128Z" fill="${fg}" opacity=".85"/>`;
  else if (k === 'fitness') m = [0, 1, 2, 3].map(i => `<rect x="${14 + i * 9}" y="${26 + i * 9}" width="${92 - i * 18}" height="${98 - i * 18}" rx="${46 - i * 9}" fill="none" stroke="${fg}" stroke-width="3.500" opacity="${1 - i * 0.2}"/>`).join('') + `<circle cx="${n(22, 98)}" cy="26" r="5" fill="${fg}"/>`;
  else if (k === 'learn') m = Array.from({ length: 30 }, (_, i) => `<circle cx="${18 + (i % 5) * 21}" cy="${24 + Math.floor(i / 5) * 19}" r="${r() > 0.72 ? 6 : 2.500}" fill="${fg}" opacity="${r() > 0.5 ? 1 : 0.45}"/>`).join('');
  else if (k === 'food') m = `<circle cx="60" cy="${n(66, 76)}" r="38" fill="none" stroke="${fg}" stroke-width="3.500"/><circle cx="60" cy="${n(66, 76)}" r="${n(16, 24)}" fill="${fg}" opacity=".8"/><path d="M${n(12, 18)} 22v30M106 22v30" stroke="${fg}" stroke-width="3.500" stroke-linecap="round" opacity=".6"/>`;
  else if (k === 'photo') m = `<circle cx="60" cy="72" r="34" fill="none" stroke="${fg}" stroke-width="3.500"/><circle cx="60" cy="72" r="${n(10, 18)}" fill="${fg}"/><path d="M16 34V20h14M104 34V20H90M16 110v14h14M104 110v14H90" stroke="${fg}" stroke-width="3.500" fill="none" opacity=".7"/>`;
  else if (k === 'books') m = [0, 1, 2, 3, 4].map(i => `<rect x="${n(14, 30)}" y="${36 + i * 17}" width="${n(56, 84)}" height="12" rx="2" fill="${fg}" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`).join('');
  else if (k === 'dogs') m = `<ellipse cx="60" cy="88" rx="24" ry="20" fill="${fg}"/>` + [[-26, 60], [-10, 44], [10, 44], [26, 60]].map(([dx, y]) => `<ellipse cx="${60 + dx}" cy="${y}" rx="8" ry="10" fill="${fg}" opacity=".85"/>`).join('');
  else if (k === 'film') m = `<rect x="34" y="-6" width="52" height="162" fill="${fg}" opacity=".9"/>` + [0, 1, 2, 3, 4].map(i => `<rect x="42" y="${8 + i * 29}" width="36" height="21" rx="2" fill="${bg}"/>`).join('');
  else m = `<rect x="${n(18, 26)}" y="${n(30, 40)}" width="44" height="44" rx="9" fill="${fg}" transform="rotate(${n(-14, -6)} 44 60)"/><rect x="${n(54, 62)}" y="${n(68, 78)}" width="44" height="44" rx="9" fill="none" stroke="${fg}" stroke-width="3.500" transform="rotate(${n(6, 14)} 78 96)"/><circle cx="40" cy="56" r="4" fill="${bg}"/><circle cx="52" cy="68" r="4" fill="${bg}"/>`;
  return `<svg class="pa-art" viewBox="0 0 120 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="color-mix(in srgb, ${bg} 62%, ${fg})"/></linearGradient></defs><rect width="120" height="150" fill="url(#${id})"/>${m}</svg>`;
}

/* ================================================================== the page, part by part */
function weekFig() {
  // seven rows of 24 hours. The weekend runs from Friday 6pm to Sunday 9pm.
  let lit = 0;
  const rows = PROBLEM.days.map((d, r) => `<div class="bx-wk-r"><b>${d}</b>${Array.from({ length: 24 }, (_, hh) => {
    const on = (r === 4 && hh >= 18) || r === 5 || (r === 6 && hh < 21);
    return `<i${on ? ` class="on" style="--n:${lit++}"` : ''}></i>`;
  }).join('')}</div>`).join('');
  return `<div class="bx-fig bx-wk rv" style="--d:2">
    <div class="bx-wk-h" aria-hidden="true"><span>12am</span><span>6am</span><span>12pm</span><span>6pm</span></div>
    <div class="bx-wk-g" role="img" aria-label="A week as seven rows of 24 hours. Friday 6pm to Sunday 9pm is lit.">${rows}</div>
    <blockquote class="bx-wk-q"><p>${PROBLEM.quote}</p><cite>${PROBLEM.quoteBy}</cite></blockquote>
  </div>`;
}
// Anant's interests as posters. A highlight hops between them and never settles.
const tilesFig = () => `<div class="bx-fig bx-tiles rv" style="--d:1">
    <p class="bx-ask"><span>${USER.ask}</span><b></b></p>
    <ul>${USER.likes.map(([t, cat], i) => `<li style="--i:${i}">${poster({ id: 'u' + i, cat })}<span>${t}</span></li>`).join('')}</ul>
  </div>`;
// The six reasons as one bar, split by weight.
function stackFig() {
  const L = CAUSES.list;
  return `<div class="bx-fig bx-stk rv" style="--d:1">
    <p class="bx-hint">${CAUSES.hint}</p>
    <div class="bx-stk-bar">${L.map((c, i) => `<button data-cause="${i}" aria-pressed="${i === 0}" aria-label="${c.t}, ${c.w}%" class="${c.fix ? 'fix' : ''}${c.w < 10 ? ' sm' : ''}" style="flex:${c.w};--i:${i}"><b>${c.w}%</b></button>`).join('')}</div>
    <div class="bx-stk-cols">${[true, false].map((f, g) => `<div class="${f ? 'fix' : ''}"><p class="bx-lab">${CAUSES.groups[g]}</p>${L.map((c, i) => !!c.fix === f ? `<button class="bx-stk-i" data-cause="${i}" aria-pressed="${i === 0}"><span>${c.t}</span><em>${c.w}%</em><small>${c.p}</small></button>` : '').join('')}</div>`).join('')}</div>
  </div>`;
}
// The journey as six cards. Each card sits lower when his mood is lower.
function filmFig() {
  const face = m => m === 2 ? '<path d="M-5 1.5a5.2 5.2 0 0 0 10 0"/>' : m === 1 ? '<path d="M-4.5 3h9"/>' : m === 0 ? '<path d="M-5 4.5a5.2 5.2 0 0 1 10 0"/>' : '<path d="M-5 5.5a5.2 5.2 0 0 1 10 0M-6.5-5.5l3.5 1.5M6.5-5.5 3-4"/>';
  return `<div class="bx-fig bx-film rv" style="--d:1"><p class="bx-hint">${TODAY.hint}</p>
    <ol class="bx-film-l">${TODAY.stages.map((s, i) => `<li style="--m:${2 - s.mood};--i:${i}" data-mood="${s.mood}"><span class="n">${pad(i + 1)}</span><svg class="f" viewBox="-18 -18 36 36" aria-hidden="true"><circle r="15"/><circle class="e" cx="-5" cy="-3" r="1.4"/><circle class="e" cx="5" cy="-3" r="1.4"/>${face(s.mood)}</svg><b>${s.t}</b><q>${s.says}</q></li>`).join('')}</ol>
  </div>`;
}
function wallFig() {
  const tones = ['a', 'b', 'c', 'd'], r = seed('wall');
  return `<div class="bx-fig bx-wall" aria-hidden="true"><div class="bx-wall-s"><div class="bx-wall-g">${Array.from({ length: 230 }, () => `<i class="${tones[Math.floor(r() * 4)]}"></i>`).join('')}</div></div><p>${TODAY.wallK}</p></div>`;
}
const body = () => `
    <section class="bx-sec lay-split" data-tone="base" data-name="${PROBLEM.k}">
      <div class="bx-text">${kick(1, PROBLEM.k)}
        <p class="bx-big bx-fig rv"><b class="bx-count" data-to="${PROBLEM.big[0]}">${PROBLEM.big[0]}</b><span>${PROBLEM.big[1]}</span></p>
        <h2 class="rv">${PROBLEM.h}</h2>${paras(PROBLEM.p)}<p class="bx-note rv" style="--d:3">${PROBLEM.aim}</p></div>
      ${weekFig()}
    </section>

    <section class="bx-sec lay-split flip" data-tone="flip" data-name="${USER.k}">
      ${tilesFig()}
      <div class="bx-text">${kick(2, USER.k)}
        <p class="bx-who rv"><b>${USER.name[0]}</b><span>${USER.name}<small>${USER.meta}</small></span></p>
        <h2 class="rv">${USER.h}</h2>${paras(USER.p)}<p class="bx-note rv" style="--d:3">${USER.note}</p></div>
    </section>

    <section class="bx-sec lay-stack" data-tone="lift" data-name="${CAUSES.k}">
      <div class="bx-text">${kick(3, CAUSES.k)}<h2 class="rv">${CAUSES.h}</h2>${paras(CAUSES.p)}</div>
      ${stackFig()}
      <div class="bx-call rv"><p>${CAUSES.call}</p><p>${CAUSES.aside}</p></div>
    </section>

    <section class="bx-sec lay-stack" data-tone="base" data-name="${TODAY.k}">
      <div class="bx-text">${kick(4, TODAY.k)}<h2 class="rv">${TODAY.h}</h2>${paras(TODAY.p)}</div>
      ${filmFig()}
    </section>
    <section class="bx-sec bx-band" data-tone="acc">
      <div><p class="bx-line rv">${TODAY.line}</p><p class="bx-fail rv" style="--d:1">${TODAY.fail}</p></div>
      ${wallFig()}
    </section>

    <section class="bx-sec bx-sol" data-tone="glow" data-name="${CONCEPT.k}" id="bx-concept">
      <div class="bx-sol-l">
        <div class="bx-text">${kick(5, CONCEPT.k)}<p class="bx-badge rv"><i></i>${CONCEPT.badge}</p><h2 class="rv">${CONCEPT.h}</h2>${paras(CONCEPT.p)}</div>
        ${todoHTML(CONCEPT.todoK, CONCEPT.todo)}
        <div class="bx-chg rv"><p class="bx-lab">${CONCEPT.changesK}</p><dl>${CONCEPT.changes.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}<div class="bet"><dt>${CONCEPT.bet[0]}</dt><dd>${CONCEPT.bet[1]}</dd></div></dl></div>
        <div class="bx-hard" data-name="${HARD.k}">
          ${kick(6, HARD.k)}<h3 class="rv">${HARD.h}</h3>
          <div class="bx-hard-l">${HARD.list.map((h, i) => `<div class="rv" style="--d:${i}"><b>${h.t}</b><p>${h.p}</p><button class="btn" data-demo="${h.id}">${HARD.go} <span aria-hidden="true">→</span></button></div>`).join('')}</div>
          <p class="bx-note rv">${HARD.keep}</p>
        </div>
        <p class="bx-own rv">${CONCEPT.own}</p>
      </div>
      <div class="bx-sol-r"><p class="bx-nudge" aria-hidden="true">${CONCEPT.nudge}</p>${phoneHTML(CONCEPT.label, CONCEPT.open)}</div>
    </section>

    <section class="bx-sec lay-stack" data-tone="flip" data-name="${METRICS.k}">
      <div class="bx-text">${kick(7, METRICS.k)}<h2 class="rv">${METRICS.h}</h2></div>
      <div class="bx-fig bx-mx">${METRICS.list.map((m, i) => `<div class="rv${m.run ? ' key' : ''}" style="--d:${i}">
        <b>${m.t}</b><div class="bx-frac"><span>${m.f[0]}</span><i></i><span>${m.f[1]}</span></div><p>${m.p}</p>
        ${m.run ? `<p class="bx-run" aria-live="polite"><small>${METRICS.run[0]}</small><span>${METRICS.run[2]}</span></p>` : ''}
      </div>`).join('')}</div>
    </section>

    <section class="bx-sec lay-split" data-tone="base" data-name="${LIMITS.k}">
      <div class="bx-text">${kick(8, LIMITS.k)}<h2 class="rv">${LIMITS.h}</h2></div>
      <dl class="bx-lim">${LIMITS.list.map(([a, b], i) => `<div class="rv" style="--d:${i}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    </section>`;

/* ================================================================== the concept, running */
const fresh = () => ({ screen: 'home', day: 'sat', chips: new Set(), plan: {}, det: null, solo: null, gone: null, goneId: null, pay: 'upi', paid: null, cancelled: new Set(), asking: null, hist: [], just: null, swap: null, demo: null });
let P = fresh(), DT = dates(), toastT = 0;
const STEP = { home: 0, planner: 1, detail: 2, review: 3, checkout: 4, done: 5 };

const entries = () => KEYS.filter(k => P.plan[k]).map(k => ({ k, ...P.plan[k], e: ev(P.plan[k].id) }));
const sum = list => list.reduce((a, x) => a + x.e.price * x.qty, 0);
const when = (k, x) => `${day(k.split('-')[0]).short} ${DT[k.split('-')[0]]} · ${span(x.e.t[x.show])}`;
// another pick on the same day whose time overlaps this one
function clash(e, show, ownKey) {
  const [a, b] = e.t[show];
  return entries().find(x => x.k !== ownKey && x.e.d === e.d && x.e.id !== e.id && a < x.e.t[x.show][1] && x.e.t[x.show][0] < b) || null;
}
const matches = e => e.tags.filter(t => P.chips.has(t));
function picks(d, s) {
  const l = EVENTS.filter(e => e.d === d && e.s === s);
  return P.chips.size ? [...l].sort((a, b) => matches(b).length - matches(a).length) : l;
}

const card = e => { const m = matches(e); return `<button class="pa-card" data-act="ev" data-id="${e.id}">${poster(e)}<b>${e.name}</b><span>${clock(e.t[0][0])} · ${e.area}</span><span class="pr">${rupee(e.price)}</span>${m.length ? `<em>${CHIPS.find(c => c[0] === m[0])[1]}</em>` : ''}</button>`; };
const stepper = (k, q, act) => `<span class="pa-qty"><button data-act="${act}" data-k="${k}" data-n="-1" aria-label="One ticket fewer"${q <= 1 ? ' disabled' : ''}>${IC.minus}</button><b>${q}</b><button data-act="${act}" data-k="${k}" data-n="1" aria-label="One ticket more"${q >= 6 ? ' disabled' : ''}>${IC.plus}</button></span>`;

const SCREENS = {
  home() {
    const n = EVENTS.length;
    return { cls: 'home', head: `<div class="pa-top"><button class="pa-city" data-act="noop">${CITY} ${IC.down}</button><span class="pa-top-i"><button data-act="noop" aria-label="Search">${IC.search}</button><button data-act="noop" aria-label="Alerts">${IC.bell}</button></span></div>`,
      body: `<div class="pa-cats">${[['film', 'Movies'], ['play', 'Stream'], ['note', 'Music'], ['mic', 'Comedy'], ['tent', 'Adventure'], ['ball', 'Sports']].map(([i, t]) => `<button data-act="noop">${IC[i]}<span>${t}</span></button>`).join('')}</div>
        <div class="pa-promo" aria-hidden="true"><i></i><i></i><i></i><span>Sample banner</span></div>
        <button class="pa-wk" data-act="planner" data-coach="${CONCEPT.coach}"><span class="pa-wk-a" aria-hidden="true"><i></i><i></i><i></i></span><span class="pa-wk-t"><b>Plan your weekend</b><span>Friday evening to Sunday, one slot at a time</span><small>${n} events this weekend</small></span>${IC.chev}</button>
        <div class="pa-rowh"><b>Recommended</b><span>See all</span></div>
        <div class="pa-row">${HOME_ROW.map(id => card(ev(id))).join('')}</div>`,
      foot: `<nav class="pa-tabs" aria-label="Sections of the app">${[['home', 'Home', 1], ['film', 'Movies'], ['live', 'Live events'], ['user', 'Profile']].map(([i, t, on]) => `<button data-act="noop"${on ? ' class="on"' : ''}>${IC[i]}<span>${t}</span></button>`).join('')}</nav>` };
  },
  planner() {
    const d = day(P.day), list = entries(), filled = list.length;
    const slots = d.slots.map(s => {
      const k = `${d.id}-${s}`, it = P.plan[k], l = picks(d.id, s);
      if (it) { const e = ev(it.id), sw = P.swap === k; return `<section class="pa-slot got${P.just === k ? ' just' : ''}" data-slot="${k}"><h3><span>${d.name} ${SLOTS[s]}</span><em>${IC.check} In your plan</em></h3>
        <div class="pa-got">${poster(e)}<div><b>${e.name}</b><span>${span(e.t[it.show])}</span><span>${e.venue}, ${e.area}</span></div><div class="pa-got-a"><button data-act="${sw ? 'keep' : 'change'}" data-k="${k}">${sw ? 'Keep' : 'Change'}</button><button data-act="rm" data-k="${k}" aria-label="Remove ${e.name}">${IC.x}</button></div></div>${sw ? `<p class="pa-swap">Pick another to replace it</p><div class="pa-row">${l.filter(o => o.id !== it.id).map(card).join('')}</div>` : ''}</section>`; }
      return `<section class="pa-slot" data-slot="${k}"><h3><span>${d.name} ${SLOTS[s]}</span><em class="empty">Empty · ${l.length} to pick from</em></h3><div class="pa-row">${l.map(card).join('')}</div></section>`;
    }).join('');
    return { cls: 'planner', head: `<div class="pa-top sub"><button data-act="back" aria-label="Back">${IC.back}</button><div><b>Plan your weekend</b><span>${CITY} · ${EVENTS.length} events</span></div><span class="pa-top-i"><button data-act="noop" aria-label="Search">${IC.search}</button></span></div>
        <div class="pa-days" role="tablist">${DAYS.map(x => { const c = x.slots.filter(s => P.plan[`${x.id}-${s}`]).length; return `<button role="tab" aria-selected="${x.id === P.day}" data-act="day" data-d="${x.id}"><b>${x.short}${x.id === 'fri' ? ' eve' : ''}</b><span>${DT[x.id]}</span>${c ? `<i>${c}</i>` : ''}</button>`; }).join('')}</div>`,
      body: `<div class="pa-chips"><span>I’m up for</span><div class="pa-keep">${CHIPS.map(([id, t]) => `<button data-act="chip" data-c="${id}" aria-pressed="${P.chips.has(id)}">${t}</button>`).join('')}</div></div>${slots}`,
      foot: `<div class="pa-bar${filled ? '' : ' none'}"><div><b>${filled ? `${filled} of ${KEYS.length} slots filled` : 'Your weekend is empty'}</b><span>${filled ? rupee(sum(list)) + ' so far' : 'Tap an event to add it'}</span></div><button class="pa-cta" data-act="review"${filled ? '' : ' disabled'}>Review plan</button></div>` };
  },
  detail() {
    const { id, show, qty } = P.det, e = ev(id), k = `${e.d}-${e.s}`, c = clash(e, show, k), cur = P.plan[k], same = cur && cur.id === id;
    const other = c && e.t.findIndex((t, i) => i !== show && !clash(e, i, k));
    return { cls: 'detail', head: '',
      body: `<div class="pa-hero">${poster(e)}<button class="pa-hero-b" data-act="back" aria-label="Back">${IC.back}</button></div>
        <div class="pa-det">
          <p class="pa-tag">${CATS[e.cat][0]}</p><h2>${e.name}</h2>
          <p class="pa-meta">${IC.time}<span>${day(e.d).name} ${DT[e.d]} · ${span(e.t[show])}</span></p>
          <p class="pa-meta">${IC.pin}<span>${e.venue}, ${e.area}</span></p>
          ${e.t.length > 1 ? `<div class="pa-shows"><span>Showtimes</span>${e.t.map((t, i) => `<button data-act="show" data-i="${i}" aria-pressed="${i === show}"${clash(e, i, k) ? ' class="hit"' : ''}>${clock(t[0])}</button>`).join('')}</div>` : ''}
          ${c ? `<div class="pa-warn" role="alert">${IC.warn}<div><b>This overlaps with ${c.e.name}</b><p>${c.e.name} runs until ${clock(c.e.t[c.show][1])}. ${other >= 0 && other !== false ? `The ${clock(e.t[other][0])} show fits.` : 'Adding this will leave you a choice to make at the venue.'}</p>${other >= 0 && other !== false ? `<button data-act="show" data-i="${other}">Switch to ${clock(e.t[other][0])}</button>` : `<button data-act="rm-other" data-k="${c.k}">Remove ${c.e.name}</button>`}</div></div>` : ''}
          <ul class="pa-info">${e.info.map(x => `<li>${x}</li>`).join('')}</ul>
          <p class="pa-about">${e.about}</p>
          <div class="pa-tix"><span>Tickets</span>${stepper('det', qty, 'qty')}</div>
          ${cur && !same ? `<p class="pa-note">${slotName(k)} already has ${ev(cur.id).name}. Adding this replaces it.</p>` : ''}
        </div>`,
      foot: `<div class="pa-bar two"><div><b>${rupee(e.price * qty)}</b><button class="pa-solo" data-act="solo">Book only this</button></div><button class="pa-cta" data-act="add">${same ? 'Update plan' : `Add to ${day(e.d).name} ${SLOTS[e.s]}`}</button></div>` };
  },
  review() {
    const list = entries();
    const body = DAYS.map(d => `<section class="pa-pd"><h3>${d.name}<span>${DT[d.id]}</span></h3>${d.slots.map(s => {
      const k = `${d.id}-${s}`, it = P.plan[k];
      if (!it) return `<div class="pa-free"><span>${SLOTS[s]}</span><em>Free</em><button data-act="free" data-k="${k}">${IC.plus} Add</button></div>`;
      const e = ev(it.id), c = clash(e, it.show, k);
      return `<div class="pa-item">${poster(e)}<div class="pa-item-t"><small>${SLOTS[s]} · ${span(e.t[it.show])}</small><b>${e.name}</b><span>${e.venue}, ${e.area}</span>${c ? `<span class="hit">${IC.warn} Overlaps with ${c.e.name}</span>` : ''}<div class="pa-item-b">${stepper(k, it.qty, 'pqty')}<b>${rupee(e.price * it.qty)}</b></div></div><button class="pa-item-x" data-act="rm" data-k="${k}" aria-label="Remove ${e.name}">${IC.x}</button></div>`;
    }).join('')}</section>`).join('');
    return { cls: 'review', head: `<div class="pa-top sub"><button data-act="back" aria-label="Back">${IC.back}</button><div><b>Your weekend plan</b><span>${list.length} ${list.length === 1 ? 'event' : 'events'} · ${CITY}</span></div></div>`,
      body: body + `<div class="pa-total"><span>Weekend total</span><b>${rupee(sum(list))}</b></div>`,
      foot: `<div class="pa-bar"><div><b>${rupee(sum(list))}</b><span>${tix(list.reduce((a, x) => a + x.qty, 0))}, one payment</span></div><button class="pa-cta" data-act="checkout"${list.length ? '' : ' disabled'}>Book the weekend</button></div>` };
  },
  checkout() {
    const list = P.solo ? [{ k: `${ev(P.solo.id).d}-${ev(P.solo.id).s}`, ...P.solo, e: ev(P.solo.id) }] : entries();
    const ok = list.filter(x => x.k !== P.gone), total = sum(ok);
    const alt = P.gone && picks(...P.gone.split('-')).find(e => e.id !== P.goneId);
    return { cls: 'checkout', head: `<div class="pa-top sub"><button data-act="back" aria-label="Back">${IC.back}</button><div><b>Review and pay</b><span>${P.solo ? 'One ticket' : 'Your weekend, one payment'}</span></div></div>`,
      body: `<div class="pa-co">${list.map(x => x.k === P.gone ? `<div class="pa-co-i gone">${poster(x.e)}<div><b>${x.e.name}</b><span class="hit">${IC.warn} Sold out while you were planning</span><p>The rest of your plan is safe.</p><div class="pa-co-a">${alt ? `<button data-act="swap" data-id="${alt.id}">${IC.swap} Swap for ${alt.name}, ${rupee(alt.price)}</button>` : ''}<button data-act="drop">Pay without it</button></div></div></div>`
        : `<div class="pa-co-i">${poster(x.e)}<div><b>${x.e.name}</b><span>${when(x.k, x)}</span><span>${x.qty} × ${rupee(x.e.price)}</span></div><b class="amt">${rupee(x.e.price * x.qty)}</b></div>`).join('')}</div>
        <div class="pa-total"><span>Total payable</span><b>${rupee(total)}</b></div>
        <fieldset class="pa-pay"><legend>Pay with</legend>${[['upi', 'UPI'], ['card', 'Debit or credit card'], ['wallet', 'Wallet']].map(([id, t]) => `<button data-act="paym" data-m="${id}" role="radio" aria-checked="${P.pay === id}"><i></i>${t}</button>`).join('')}</fieldset>
        <p class="pa-fine">This is a concept. Nothing is charged and no details are taken.</p>`,
      foot: `<div class="pa-bar"><div><b>${rupee(total)}</b><span>${tix(ok.reduce((a, x) => a + x.qty, 0))}</span></div><button class="pa-cta" data-act="pay"${ok.length && !P.gone ? '' : ' disabled'}>${P.gone ? 'Choose above first' : total ? 'Pay ' + rupee(total) : 'Confirm'}</button></div>` };
  },
  done() {
    const list = P.paid, live = list.filter(x => !P.cancelled.has(x.k)), one = list.length === 1;
    return { cls: 'done', head: '',
      body: `<div class="pa-ok"><span class="pa-ok-c">${IC.check}</span><h2>${one ? 'Your ticket is booked' : 'Your weekend is booked'}</h2><p>${list.length} ${one ? 'event' : 'events'}, one payment of ${rupee(sum(list))}</p>
          <div class="pa-wkd" aria-hidden="true">${DAYS.map(d => `<div><b>${d.short}</b>${d.slots.map(s => `<i class="${live.some(x => x.k === `${d.id}-${s}`) ? 'on' : ''}"></i>`).join('')}</div>`).join('')}</div></div>
        <div class="pa-stubs">${list.map((x, i) => { const off = P.cancelled.has(x.k), ask = P.asking === x.k; return `<div class="pa-stub${off ? ' off' : ''}" style="--i:${i}">${poster(x.e)}<div><small>${when(x.k, x)}</small><b>${x.e.name}</b><span>${x.e.venue}, ${x.e.area} · ${tix(x.qty)}</span>
          ${off ? `<p class="pa-ref">${IC.check} Cancelled. ${x.e.price ? rupee(x.e.price * x.qty) + ' goes back to you.' : ''} ${live.length ? 'The rest of your weekend stays booked.' : ''}</p>`
            : ask ? `<p class="pa-ask">Cancel this one only? ${x.e.price ? rupee(x.e.price * x.qty) + ' is refunded.' : ''}<span class="pa-ask-b"><button data-act="cancel-yes" data-k="${x.k}">Yes, cancel</button><button data-act="cancel-no">Keep it</button></span></p>`
            : `<button class="pa-cancel" data-act="cancel" data-k="${x.k}">Cancel this ticket</button>`}</div></div>`; }).join('')}</div>`,
      foot: `<div class="pa-bar"><div><b>${live.length} ${live.length === 1 ? 'event' : 'events'} booked</b><span>Concept only, nothing was charged</span></div><button class="pa-cta ghost" data-act="again">Start again</button></div>` };
  },
};

function nav(to, dir = 1) {
  if (dir > 0) P.hist.push(P.screen);
  P.screen = to; paint(dir);
}
function back() {
  if (P.screen === 'checkout') { P.gone = null; P.goneId = null; P.solo = null; }
  const to = P.hist.pop() || 'home'; P.screen = to; paint(-1);
}
function showSlot(k) { requestAnimationFrame(() => { const s = $(`.pa-scr:last-of-type [data-slot="${k}"]`, el); if (!s) return; const b = s.closest('.pa-body'); b.scrollTo({ top: s.offsetTop - b.offsetTop - 8, behavior: X.reduce ? 'auto' : 'smooth' }); }); }

const ACT = {
  noop() { toast('Only the weekend plan works in this concept'); },
  planner() { if (P.demo) P = fresh(); nav('planner'); },
  back,
  day(b) { P.day = b.dataset.d; P.swap = null; X.sfx.tick(1.1); paint(); $('.pa-scr:last-of-type .pa-body', el).scrollTop = 0; },
  chip(b) { const c = b.dataset.c; P.chips.has(c) ? P.chips.delete(c) : P.chips.add(c); X.sfx.tick(1.3); paint(); $$('.pa-scr:last-of-type .pa-row', el).forEach(r => { r.scrollLeft = 0; }); },
  ev(b) { const e = ev(b.dataset.id), k = `${e.d}-${e.s}`, cur = P.plan[k]; P.det = cur && cur.id === e.id ? { id: e.id, show: cur.show, qty: cur.qty } : { id: e.id, show: 0, qty: 1 }; if (clash(e, P.det.show, k)) X.sfx.err(); nav('detail'); },
  show(b) { P.det.show = Number(b.dataset.i); X.sfx.tick(1.1); paint(); },
  qty(b) { P.det.qty = Math.max(1, Math.min(6, P.det.qty + Number(b.dataset.n))); paint(); },
  add() {
    const e = ev(P.det.id), k = `${e.d}-${e.s}`;
    P.plan[k] = { ...P.det }; P.day = e.d; P.just = k; P.swap = null; X.sfx.detent();
    // back to the planner, with the slot now filled
    while (P.hist.length && P.hist[P.hist.length - 1] !== 'planner' && P.hist[P.hist.length - 1] !== 'review') P.hist.pop();
    const to = P.hist.pop() || 'planner'; if (to === 'planner' && !P.hist.length) P.hist.push('home');
    P.screen = to; paint(-1); if (to === 'planner') showSlot(k);
  },
  solo() { P.solo = { ...P.det }; nav('checkout'); },
  change(b) { P.swap = b.dataset.k; paint(); showSlot(P.swap); },
  keep() { P.swap = null; paint(); },
  rm(b) { delete P.plan[b.dataset.k]; X.sfx.tick(.8); paint(); },
  'rm-other'(b) { delete P.plan[b.dataset.k]; paint(); },
  review() { nav('review'); },
  pqty(b) { const it = P.plan[b.dataset.k]; it.qty = Math.max(1, Math.min(6, it.qty + Number(b.dataset.n))); paint(); },
  free(b) { const k = b.dataset.k; P.day = k.split('-')[0]; nav('planner'); showSlot(k); },
  checkout() { nav('checkout'); },
  paym(b) { P.pay = b.dataset.m; paint(); },
  swap(b) { const e = ev(b.dataset.id); P.plan[P.gone] = { id: e.id, show: 0, qty: P.plan[P.gone].qty }; P.gone = null; P.goneId = null; X.sfx.detent(); paint(); toast('Swapped. The rest is unchanged.'); },
  drop() { delete P.plan[P.gone]; P.gone = null; P.goneId = null; paint(); toast('Removed. The rest is unchanged.'); },
  pay(b) {
    b.disabled = true; b.classList.add('busy'); b.textContent = 'Paying';
    setTimeout(() => {
      if (!R || !b.isConnected) return;   // he went back while it was paying
      P.paid = P.solo ? [{ k: `${ev(P.solo.id).d}-${ev(P.solo.id).s}`, ...P.solo, e: ev(P.solo.id) }] : entries();
      const solo = !!P.solo; P.solo = null; P.hist = []; X.sfx.ok();
      ran(P.paid.length, solo); nav('done'); P.hist = [];
    }, X.reduce ? 0 : 900);
  },
  cancel(b) { P.asking = b.dataset.k; paint(); },
  'cancel-no'() { P.asking = null; paint(); },
  'cancel-yes'(b) { P.cancelled.add(b.dataset.k); P.asking = null; X.sfx.tick(.8); paint(); },
  again() { const chips = P.chips; P = fresh(); P.chips = chips; P.hist = ['home']; P.screen = 'planner'; paint(-1); },
};

/* ------------------------------------------------------------------ around the phone */
// the checklist ticks itself, and the phone's top line says what to try next
function tick() {
  // a "Show me" case is set up for the reader, so it ticks nothing
  if (P.demo) { app.hint(HARD.list.find(h => h.id === P.demo).t); return; }
  const n = entries().length, d = R.did;
  d[0] = d[0] || P.screen !== 'home'; d[1] = d[1] || n >= 1; d[2] = d[2] || n >= 2; d[3] = d[3] || !!P.paid;
  const lis = $$('[data-todo]', el); let next = -1;
  lis.forEach((li, i) => { li.classList.toggle('done', !!d[i]); li.classList.remove('next'); if (next < 0 && !d[i]) next = i; });
  if (next >= 0) lis[next].classList.add('next');
  app.hint(next >= 0 ? `<span>${next + 1}/${lis.length}</span>${CONCEPT.todo[next]}` : CONCEPT.done);
}
// the three "Show me" buttons put the phone into a hard case
function demo(id) {
  const d = DEMO[id]; P = fresh(); P.demo = id;
  Object.entries(d.plan).forEach(([k, [i, sh, q]]) => { P.plan[k] = { id: i, show: sh, qty: q }; });
  if (id === 'sold') { P.gone = d.gone; P.goneId = P.plan[d.gone].id; P.hist = ['home', 'planner', 'review']; P.screen = 'checkout'; X.sfx.err(); }
  else if (id === 'clash') { P.det = { id: d.open, show: 0, qty: 1 }; P.day = ev(d.open).d; P.hist = ['home', 'planner']; P.screen = 'detail'; X.sfx.err(); }
  else { P.paid = entries(); P.asking = P.paid[1].k; P.screen = 'done'; }
  paint(1); app.focus();
}
// "From your run" on the metrics card
function ran(n, solo) {
  const r = $('.bx-run span', el); if (!r) return;
  r.innerHTML = solo ? `<b>1</b> event in one payment. That’s the app today.` : `<b>${n}</b> ${n === 1 ? METRICS.run[1].replace('events', 'event') : METRICS.run[1]}${n > 1 ? `. Today that’s ${n} checkouts.` : '.'}`;
  r.parentNode.classList.add('got');
}

/* ================================================================== open and close */
export function open(target, x) {
  X = x; el = target; P = fresh(); DT = dates();
  el.classList.add('bx-root'); el.dataset.case = 'bms';
  el.innerHTML = page({ x, key: x.c.key, head: HEAD, first: PROBLEM.k, skip: HEAD.skip, body: body(), foot: FOOT });
  R = { did: [], hop: 0 };
  app = makePhone({ el, x, own: CONCEPT.strip, screens: SCREENS, acts: ACT, get: () => P, onPaint: () => { P.just = null; tick(); } });

  // reasons: the bar and the list select each other
  const cz = $$('[data-cause]', el);
  cz.forEach(b => b.addEventListener('click', () => { cz.forEach(o => o.setAttribute('aria-pressed', o.dataset.cause === b.dataset.cause)); x.sfx.tick(1.1); }));
  // Anant's tiles: the highlight hops while the figure is on screen
  const tiles = $$('.bx-tiles li', el), ask = $('.bx-ask b', el), fig = $('.bx-tiles', el); let cur = -1;
  const hop = () => {
    if (!fig.classList.contains('go')) return; const r = fig.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    let n = cur; while (n === cur) n = Math.floor(Math.random() * tiles.length);
    tiles.forEach((t, i) => t.classList.toggle('on', i === n)); cur = n; ask.textContent = USER.likes[n][0] + '?';
  };
  ask.textContent = USER.likes[0][0] + '?';
  if (!x.reduce) R.hop = setInterval(hop, 900);
  $$('[data-demo]', el).forEach(b => b.addEventListener('click', () => demo(b.dataset.demo)));

  app.paint();
  R.unwire = wire(el, x, app);
}
export function close() {
  if (!R) return;
  clearInterval(R.hop); R.unwire(); app.off();
  el.classList.remove('bx-root'); delete el.dataset.case;
  R = null; el = null; X = null; app = null;
}
