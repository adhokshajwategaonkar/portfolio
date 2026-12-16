// The Zomato case as a page: a short story in parts that each look different, with the
// concept in the middle as an app you can use. app.js opens it into #viewer.
// All words and sample dishes are in zomato-content.js. The page frame and the phone are in kit.js.
// The concept follows the layout of a food delivery app. It carries no Zomato logo or
// wordmark, every screen is labelled as a concept, and nothing in it is real.
import { HEAD, BRIEF, USER, TODAY, PICK, CONCEPT, HARD, METRICS, LIMITS, FOOT, PLACE, PARTY_AT, RESTS, FILTERS, CATS, DEMO } from './zomato-content.js';
import { pad, $, $$, rupee, seed, IC, kick, paras, page, phoneHTML, todoHTML, makePhone, wire } from './kit.js';

let X = null, el = null, R = null, app = null, P = null;

/* ------------------------------------------------------------------ dishes and the cart */
const DISH = {};
RESTS.forEach(r => r.dishes.forEach(([id, name, price, veg]) => { DISH[id] = { id, name, price, veg: !!veg, r }; }));
const lead = r => DISH[r.dishes[0][0]];
const items = () => Object.keys(P.cart).filter(id => P.cart[id] > 0).map(id => ({ d: DISH[id], q: P.cart[id] }));
const total = () => items().reduce((a, x) => a + x.d.price * x.q, 0);
const count = () => items().reduce((a, x) => a + x.q, 0);
const rests = () => [...new Set(items().map(x => x.d.r))];
const unlocked = () => total() >= PARTY_AT;
// a dish can go in if the cart is empty, its restaurant is already in, or Party is unlocked
const canAdd = r => !items().length || rests().includes(r) || unlocked();
const fresh = () => ({ screen: 'home', sel: null, cart: {}, filt: new Set(), mode: 'each', off: null, placed: null, hist: [], demo: null });
const hit = r => { const d = lead(r); return (!P.filt.has('fast') || r.mins < 15) && (!P.filt.has('cheap') || d.price < 250) && (!P.filt.has('veg') || d.veg); };

/* ------------------------------------------------------------------ drawings
   A dish is a plate with food in its restaurant's two colours. No photos are used. */
function plate(d) {
  const [a, b] = d.r.col, r = seed(d.id), n = (lo, hi) => +(lo + r() * (hi - lo)).toFixed(1);
  const bits = Array.from({ length: 6 }, () => `<circle cx="${n(22, 42)}" cy="${n(22, 42)}" r="${n(2, 4.500)}" fill="${b}" opacity="${n(0.55, 1)}"/>`).join('');
  return `<svg class="pa-art zm-plate" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#fff"/><circle cx="32" cy="32" r="29" fill="none" stroke="#e6e0d8" stroke-width="2"/><circle cx="32" cy="32" r="${n(17, 20)}" fill="${a}"/>${bits}<path d="M${n(20, 26)} ${n(36, 42)}q${n(8, 12)} ${n(-10, -6)} ${n(16, 22)} ${n(-2, 4)}" fill="none" stroke="${b}" stroke-width="2.500" stroke-linecap="round" opacity=".7"/></svg>`;
}
const vegMark = v => `<i class="zm-veg${v ? '' : ' non'}" aria-label="${v ? 'Vegetarian' : 'Non-vegetarian'}"></i>`;
// a made-up patch of streets, with a park
const MAP = `<svg class="pa-art zm-roads" viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true"><rect width="100" height="130" fill="#eceae4"/>
  <path d="M-5 28 40 18 105 34M-5 70 30 64 105 82M-5 108 55 100 105 112" stroke="#fff" stroke-width="5" fill="none"/>
  <path d="M22 -5 30 64 24 135M58 -5 55 100 60 135M86 -5 80 60 90 135" stroke="#fff" stroke-width="4" fill="none"/>
  <path d="M40 18 55 100M30 64 80 60" stroke="#fff" stroke-width="2.500" fill="none"/>
  <path d="M34 32 50 30 51 52 35 54Z" fill="#d5e6c3"/><ellipse cx="70" cy="100" rx="9" ry="6" fill="#cfe1ee"/></svg>`;

/* ================================================================== the page, part by part */
const leversFig = () => `<div class="bx-fig bx-lev rv" style="--d:1">${BRIEF.levers.map(([t, k], i) => `<div class="l${i}"><span class="bx-lab">${k}</span><b>${t}</b><div class="g" aria-hidden="true">${i ? '<i></i><i></i><i></i><i></i>' : Array.from({ length: 14 }, (_, j) => `<i style="--n:${j}"${[1, 4, 6, 9, 11, 13].includes(j) ? ' class="on"' : [0, 8].includes(j) ? ' class="was"' : ''}></i>`).join('')}</div></div>`).join('<span class="x" aria-hidden="true">×</span>')}</div>`;
function stepsFig() {
  const face = m => m === 2 ? '<path d="M-5 1.5a5.2 5.2 0 0 0 10 0"/>' : m === 1 ? '<path d="M-4.5 3h9"/>' : '<path d="M-5 4.5a5.2 5.2 0 0 1 10 0"/>';
  return `<div class="bx-fig bx-st12 rv" style="--d:1"><p class="bx-hint">${TODAY.hint}</p>
    <ol>${TODAY.steps.map(([t, m, says], i) => `<li data-mood="${m}" style="--i:${i}"${i === 10 ? ' class="bill"' : ''}><span class="n">${pad(i + 1)}</span><svg class="f" viewBox="-18 -18 36 36" aria-hidden="true"><circle r="15"/><circle class="e" cx="-5" cy="-3" r="1.4"/><circle class="e" cx="5" cy="-3" r="1.4"/>${face(m)}</svg><b>${t}</b>${says ? `<q>${says}</q>` : ''}</li>`).join('')}</ol>
  </div>`;
}
const billFig = () => `<div class="bx-fig bx-bill rv" style="--d:2"><p class="bx-lab">${TODAY.billK}</p>${TODAY.bill.map(([a, b], i) => `<div class="r${i}"><span>${a}</span><b>${b}</b></div>`).join('')}<p>${TODAY.billP}</p></div>`;
function pickFig() {
  const max = Math.max(...PICK.list.map(p => p.r * p.i));
  return `<div class="bx-fig bx-pick rv" style="--d:1"><div class="h" aria-hidden="true"><span></span>${PICK.cols.map(c => `<span>${c}</span>`).join('')}</div>
    ${PICK.list.map((p, i) => `<div class="row${p.fix ? ' fix' : ''}" style="--w:${(p.r * p.i / max * 100).toFixed(0)}%;--i:${i}"><p><b>${p.t}</b>${p.fix ? `<em>${p.fix}</em>` : ''}</p><span>${p.r}</span><span>${p.i}</span><span class="s">${p.r * p.i}</span><i></i></div>`).join('')}
  </div>`;
}
const body = () => `
    <section class="bx-sec lay-stack" data-tone="base" data-name="${BRIEF.k}">
      <div class="bx-text">${kick(1, BRIEF.k)}<h2 class="rv">${BRIEF.h}</h2>${paras(BRIEF.p)}</div>
      ${leversFig()}
      <div class="bx-facts3 rv"><p class="bx-lab">${BRIEF.factsK}</p><dl>${BRIEF.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
    </section>

    <section class="bx-sec lay-split" data-tone="flip" data-name="${USER.k}">
      <div class="bx-text">${kick(2, USER.k)}
        <p class="bx-who rv"><b>${USER.name[0]}</b><span>${USER.name}<small>${USER.meta}</small></span></p>
        <h2 class="rv">${USER.h}</h2>${paras(USER.p)}</div>
      <div class="bx-fig bx-wants rv" style="--d:1"><p class="bx-lab">${USER.wantsK}</p>${USER.wants.map(([a, b], i) => `<div style="--i:${i}"><i aria-hidden="true">${[IC.time, IC.fork, IC.check][i]}</i><b>${a}</b><p>${b}</p></div>`).join('')}</div>
    </section>

    <section class="bx-sec lay-stack" data-tone="lift" data-name="${TODAY.k}">
      <div class="bx-text">${kick(3, TODAY.k)}<h2 class="rv">${TODAY.h}</h2></div>
      ${stepsFig()}
      <div class="bx-two"><div class="bx-text">${paras(TODAY.p)}</div>${billFig()}</div>
    </section>

    <section class="bx-sec lay-split wide" data-tone="base" data-name="${PICK.k}">
      <div class="bx-text">${kick(4, PICK.k)}<h2 class="rv">${PICK.h}</h2>${paras(PICK.p)}<p class="bx-note rv" style="--d:2">${PICK.left}</p></div>
      ${pickFig()}
    </section>

    <section class="bx-sec bx-sol" data-tone="glow" data-name="${CONCEPT.k}" id="bx-concept">
      <div class="bx-sol-l">
        <div class="bx-text">${kick(5, CONCEPT.k)}<p class="bx-badge rv"><i></i>${CONCEPT.badge}</p><h2 class="rv">${CONCEPT.h}</h2></div>
        <div class="bx-fixes rv">${CONCEPT.fixes.map(([a, b, c]) => `<div><span class="bx-lab">${b}</span><b>${a}</b><p>${c}</p></div>`).join('')}</div>
        ${todoHTML(CONCEPT.todoK, CONCEPT.todo)}
        <div class="bx-hard" data-name="${HARD.k}">
          ${kick(6, HARD.k)}<h3 class="rv">${HARD.h}</h3>
          <div class="bx-hard-l">${HARD.list.map((h, i) => `<div class="rv" style="--d:${i}"><b>${h.t}</b><p>${h.p}</p><button class="btn" data-demo="${h.id}">${HARD.go} <span aria-hidden="true">→</span></button></div>`).join('')}</div>
          <p class="bx-note rv">${HARD.keep}</p>
        </div>
        <p class="bx-own rv">${CONCEPT.own}</p>
      </div>
      <div class="bx-sol-r"><p class="bx-nudge" aria-hidden="true">${CONCEPT.nudge}</p>${phoneHTML(CONCEPT.label, CONCEPT.open)}</div>
    </section>

    <section class="bx-sec lay-stack" data-tone="acc" data-name="${METRICS.k}">
      <div class="bx-text">${kick(7, METRICS.k)}<h2 class="rv">${METRICS.h}</h2><p class="rv" style="--d:1">${METRICS.p}</p></div>
      <div class="bx-fig bx-m2">${METRICS.groups.map(([g, l], i) => `<div class="rv" style="--d:${i}"><p class="bx-lab">${g}</p>${l.map(([t, dir, p]) => `<div class="${dir}"><i aria-hidden="true">${dir === 'up' ? '↑' : '↓'}</i><b>${t}</b><p>${p}</p></div>`).join('')}</div>`).join('')}
        <p class="bx-run rv" aria-live="polite"><small>${METRICS.run[0]}</small><span>${METRICS.run[1]}</span></p></div>
    </section>

    <section class="bx-sec lay-split" data-tone="base" data-name="${LIMITS.k}">
      <div class="bx-text">${kick(8, LIMITS.k)}<h2 class="rv">${LIMITS.h}</h2></div>
      <dl class="bx-lim">${LIMITS.list.map(([a, b], i) => `<div class="rv" style="--d:${i}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
    </section>`;

/* ================================================================== the concept, running */
const qty = d => { const q = P.cart[d.id] || 0, ok = canAdd(d.r); return q ? `<span class="pa-qty"><button data-act="less" data-id="${d.id}" aria-label="One fewer">${IC.minus}</button><b>${q}</b><button data-act="add" data-id="${d.id}" aria-label="One more"${q >= 6 ? ' disabled' : ''}>${IC.plus}</button></span>` : `<button class="zm-add" data-act="add" data-id="${d.id}"${ok ? '' : ' disabled'}>${ok ? 'Add' : IC.lock}</button>`; };
const dishRow = d => `<div class="zm-dish">${plate(d)}<div><b>${vegMark(d.veg)}${d.name}</b><span>${rupee(d.price)} final price</span></div>${qty(d)}</div>`;
const cartBar = (label, act) => { const n = count(); return n ? `<div class="pa-bar"><div><b>${n} ${n === 1 ? 'item' : 'items'} · ${rupee(total())}</b><span>${rests().length > 1 ? `${rests().length} restaurants, one payment` : rests()[0].name}</span></div><button class="pa-cta" data-act="${act}">${label}</button></div>` : ''; };
function meter() {
  const t = total(), n = rests().length, left = PARTY_AT - t;
  if (n > 1 && t >= PARTY_AT) return `<div class="zm-party on">${IC.party}<div><b>Party order</b><span>${n} restaurants, one payment.</span></div></div>`;
  if (t >= PARTY_AT) return `<div class="zm-party on just">${IC.party}<div><b>Party unlocked</b><span>You can add food from another restaurant to this order.</span><button data-act="more">Add from another restaurant</button></div></div>`;
  return `<div class="zm-party">${IC.party}<div><b>${rupee(left)} more unlocks Party</b><span>Then you can order from a second restaurant in this cart.</span><i class="bar"><i style="width:${Math.min(100, t / PARTY_AT * 100).toFixed(0)}%"></i></i></div></div>`;
}

const SCREENS = {
  home() {
    return { cls: 'zhome', head: `<div class="zm-loc"><span class="p">${IC.pin}</span><div><b>${PLACE[0]} ${IC.down}</b><span>${PLACE[1]}</span></div><button data-act="noop" aria-label="Profile">${IC.user}</button></div>
        <button class="zm-search" data-act="noop">${IC.search}<span>Search for a dish or a restaurant</span></button>`,
      body: `<button class="zm-qm" data-act="map" data-coach="${CONCEPT.coach}"><span class="tag">Quick Meals</span><b>See the final price before you pick</b><span>Dishes near you, on a map, with delivery times.</span><em>Start ordering ${IC.chev}</em><i aria-hidden="true">${plate(DISH.gb1)}${plate(DISH.rr1)}</i></button>
        <p class="zm-h">What’s on your mind?</p>
        <div class="zm-cats">${CATS.map((c, i) => `<button data-act="noop">${plate(lead(RESTS[i % RESTS.length]))}<span>${c}</span></button>`).join('')}</div>
        <p class="zm-h">Near you</p>
        ${RESTS.slice(0, 3).map(r => `<button class="zm-rest" data-act="near" data-id="${r.id}">${plate(lead(r))}<div><b>${r.name}</b><span>${r.mins} min · ${lead(r).name}</span></div></button>`).join('')}`,
      foot: `<nav class="pa-tabs three" aria-label="Sections of the app">${[['bike', 'Delivery', 1], ['fork', 'Dining'], ['user', 'Profile']].map(([i, t, o]) => `<button data-act="noop"${o ? ' class="on"' : ''}>${IC[i]}<span>${t}</span></button>`).join('')}</nav>` };
  },
  map() {
    const s = P.sel && RESTS.find(r => r.id === P.sel), any = items().length;
    const sheet = s ? `<div class="zm-sheet"><button class="x" data-act="unsel" aria-label="Close">${IC.x}</button><h3>${s.name}</h3><p class="t">${IC.bike} ${s.mins} min to you</p>
        ${canAdd(s) ? '' : `<p class="zm-lock">${IC.lock}<span>Add ${rupee(PARTY_AT - total())} more from ${rests()[0].name} to order from here too.</span></p>`}
        ${s.dishes.map(([id]) => dishRow(DISH[id])).join('')}</div>`
      : `<p class="zm-tip">${any ? 'Tap another pin, or view your cart.' : 'Tap a price to see the dish.'}</p>`;
    return { cls: 'zmap', head: `<div class="pa-top sub zm-red"><button data-act="back" aria-label="Back">${IC.back}</button><div><b>Quick Meals</b><span>Final prices near ${PLACE[1].split(',')[0]}</span></div></div>
        <div class="zm-filt pa-keep">${FILTERS.map(([id, t]) => `<button data-act="filt" data-f="${id}" aria-pressed="${P.filt.has(id)}">${t}</button>`).join('')}</div>`,
      body: `<div class="zm-map">${MAP}<span class="zm-you" style="left:48%;top:50%"><i></i>You</span>
        ${RESTS.map(r => { const d = lead(r), inCart = rests().includes(r), lock = !canAdd(r); return `<button class="zm-pin${P.sel === r.id ? ' sel' : ''}${hit(r) ? '' : ' dim'}${inCart ? ' in' : ''}${lock ? ' lock' : ''}" style="left:${r.x}%;top:max(58px, ${r.y}%)" data-act="pin" data-id="${r.id}" aria-label="${d.name} from ${r.name}, ${rupee(d.price)}, ${r.mins} minutes"><b>${rupee(d.price)}</b><span>${r.mins} min</span></button>`; }).join('')}
        </div>${sheet}`,
      foot: cartBar('View cart', 'cart') };
  },
  cart() {
    const list = items(), rs = rests(), t = list.reduce((a, x) => a + (x.d.r.id === P.off ? 0 : x.d.price * x.q), 0), two = rs.length > 1, under = two && !P.off && t < PARTY_AT, slow = Math.max(...rs.map(r => r.mins), 0);
    const live = rs.filter(r => r.id !== P.off), pay = list.length && !under && !P.off;
    return { cls: 'zcart', head: `<div class="pa-top sub zm-red"><button data-act="back" aria-label="Back">${IC.back}</button><div><b>Your order</b><span>${count()} ${count() === 1 ? 'item' : 'items'}</span></div></div>`,
      body: (list.length && !under && !P.off ? meter() : '') + rs.map(r => `<section class="zm-grp${P.off === r.id ? ' off' : ''}"><h3><span>${r.name}</span><em>${IC.bike} ${r.mins} min</em></h3>
          ${P.off === r.id ? `<div class="pa-warn" role="alert">${IC.warn}<div><b>${r.name} can’t take orders right now</b><p>${live.length ? `Your food from ${live[0].name} is still coming.` : ''} ${rupee(list.filter(x => x.d.r === r).reduce((a, x) => a + x.d.price * x.q, 0))} comes off the bill.</p><button data-act="drop" data-id="${r.id}">Remove it</button></div></div>` : ''}
          ${list.filter(x => x.d.r === r).map(x => dishRow(x.d)).join('')}</section>`).join('')
        + (under ? `<div class="pa-warn" role="alert">${IC.warn}<div><b>Party needs ${rupee(PARTY_AT)}</b><p>You’re ${rupee(PARTY_AT - t)} short. Add a little more, or order from one restaurant.</p><div class="pa-ask-b"><button data-act="more">Add more</button><button data-act="drop" data-id="${rs[1].id}">Keep only ${rs[0].name}</button></div></div></div>` : '')
        + (two && !under && !P.off ? `<fieldset class="pa-pay"><legend>Delivery</legend><button data-act="mode" data-m="each" role="radio" aria-checked="${P.mode === 'each'}"><i></i>Each when it’s ready: ${rs.map(r => r.mins + ' min').join(' and ')}</button><button data-act="mode" data-m="both" role="radio" aria-checked="${P.mode === 'both'}"><i></i>Both together: ${slow} min</button></fieldset>` : '')
        + (list.length ? `<div class="pa-total"><span>Total, final</span><b>${rupee(t)}</b></div><p class="pa-fine">Taxes and charges are already in. This is a concept, so nothing is charged.</p>` : `<p class="zm-empty">Your cart is empty.</p>`),
      foot: !list.length ? `<div class="pa-bar"><div><b>Nothing here yet</b></div><button class="pa-cta" data-act="more">Find a dish</button></div>` : `<div class="pa-bar"><div><b>${rupee(t)}</b><span>${two ? 'One payment' : 'Nothing added later'}</span></div><button class="pa-cta" data-act="pay"${pay ? '' : ' disabled'}>${P.off || under ? 'Fix the order first' : 'Pay ' + rupee(t)}</button></div>` };
  },
  placed() {
    const o = P.placed, slow = Math.max(...o.rs.map(r => r.mins));
    return { cls: 'zdone', head: '',
      body: `<div class="pa-ok"><span class="pa-ok-c">${IC.check}</span><h2>Order placed</h2><p>${o.n} ${o.n === 1 ? 'item' : 'items'}, one payment of ${rupee(o.t)}</p></div>
        <div class="pa-stubs">${o.rs.map((r, i) => `<div class="zm-eta" style="--i:${i}">${plate(lead(r))}<div><small>${r.name}</small><b>Arrives in ${o.mode === 'both' ? slow : r.mins} min</b><span class="bar"><i style="--t:${o.mode === 'both' ? slow : r.mins}"></i></span></div></div>`).join('')}</div>`,
      foot: `<div class="pa-bar"><div><b>${o.rs.length === 1 ? '1 restaurant' : o.rs.length + ' restaurants'}</b><span>Concept only, nothing was charged</span></div><button class="pa-cta ghost" data-act="again">Start again</button></div>` };
  },
};

const paint = d => app.paint(d);
const ACT = {
  noop() { app.toast('Only Quick Meals works in this concept'); },
  map() { if (P.demo) P = fresh(); app.nav('map'); },
  near(b) { if (P.demo) P = fresh(); P.sel = b.dataset.id; app.nav('map'); },
  back() { P.sel = null; app.back(); },
  filt(b) { const f = b.dataset.f; P.filt.has(f) ? P.filt.delete(f) : P.filt.add(f); X.sfx.tick(1.3); paint(); },
  pin(b) { P.sel = P.sel === b.dataset.id ? null : b.dataset.id; X.sfx.tick(1.1); paint(); },
  unsel() { P.sel = null; paint(); },
  add(b) {
    const d = DISH[b.dataset.id], was = unlocked();
    if (!canAdd(d.r)) return;
    P.cart[d.id] = (P.cart[d.id] || 0) + 1; X.sfx.detent(); paint();
    if (!was && unlocked()) { X.sfx.ok(); app.toast('Party unlocked: add from another restaurant'); }
  },
  less(b) { const id = b.dataset.id; P.cart[id] = Math.max(0, (P.cart[id] || 0) - 1); if (!P.cart[id]) delete P.cart[id]; if (P.off && !rests().some(r => r.id === P.off)) P.off = null; X.sfx.tick(.8); paint(); },
  cart() { P.sel = null; app.nav('cart'); },
  more() { P.sel = null; P.hist = ['home']; P.screen = 'map'; paint(-1); },
  mode(b) { P.mode = b.dataset.m; paint(); },
  drop(b) { Object.keys(P.cart).forEach(id => { if (DISH[id].r.id === b.dataset.id) delete P.cart[id]; }); P.off = null; paint(); app.toast('Removed. The rest is unchanged.'); },
  pay(b) {
    b.disabled = true; b.classList.add('busy'); b.textContent = 'Paying';
    setTimeout(() => {
      if (!R || !b.isConnected) return;   // he went back while it was paying
      P.placed = { rs: rests(), t: total(), n: count(), mode: P.mode }; X.sfx.ok(); ran(P.placed);
      P.hist = []; P.screen = 'placed'; paint(1);
    }, X.reduce ? 0 : 900);
  },
  again() { P = fresh(); P.hist = ['home']; P.screen = 'map'; paint(-1); },
};

/* ------------------------------------------------------------------ around the phone */
function tick() {
  // a "Show me" case is set up for the reader, so it ticks nothing
  if (P.demo) { app.hint(HARD.list.find(h => h.id === P.demo).t); return; }
  const d = R.did, n = rests().length;
  d[0] = d[0] || P.screen !== 'home'; d[1] = d[1] || count() > 0; d[2] = d[2] || unlocked(); d[3] = d[3] || n > 1; d[4] = d[4] || !!P.placed;
  const lis = $$('[data-todo]', el); let next = -1;
  lis.forEach((li, i) => { li.classList.toggle('done', !!d[i]); li.classList.remove('next'); if (next < 0 && !d[i]) next = i; });
  if (next >= 0) lis[next].classList.add('next');
  app.hint(next >= 0 ? `<span>${next + 1}/${lis.length}</span>${CONCEPT.todo[next]}` : CONCEPT.done);
}
function demo(id) {
  P = fresh(); P.demo = id; P.cart = { ...DEMO[id].cart }; P.off = DEMO[id].off || null; P.hist = ['home', 'map']; P.screen = 'cart';
  if (id !== 'eta') X.sfx.err();
  paint(1); app.focus();
}
function ran(o) {
  const r = $('.bx-run span', el); if (!r) return;
  r.innerHTML = `<b>${rupee(o.t)}</b> from ${o.rs.length === 1 ? 'one restaurant' : o.rs.length + ' restaurants'}, in one payment.`;
  r.parentNode.classList.add('got');
}

/* ================================================================== open and close */
export function open(target, x) {
  X = x; el = target; P = fresh();
  el.classList.add('bx-root'); el.dataset.case = 'zomato';
  el.innerHTML = page({ x, key: x.c.key, head: HEAD, first: BRIEF.k, skip: HEAD.skip, body: body(), foot: FOOT });
  R = { did: [] };
  app = makePhone({ el, x, own: CONCEPT.strip, screens: SCREENS, acts: ACT, get: () => P, onPaint: tick });
  $$('[data-demo]', el).forEach(b => b.addEventListener('click', () => demo(b.dataset.demo)));
  app.paint();
  R.unwire = wire(el, x, app);
}
export function close() {
  if (!R) return;
  R.unwire(); app.off();
  el.classList.remove('bx-root'); delete el.dataset.case;
  R = null; el = null; X = null; app = null;
}
