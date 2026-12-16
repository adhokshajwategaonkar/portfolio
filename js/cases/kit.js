// Shared by the case pages (bms.js, zomato.js): the page frame, the phone that runs a
// concept, and the small helpers both use. A case passes its own words, sections and screens.
export const pad = n => String(n).padStart(2, '0');
export const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
export const rupee = n => n ? '₹' + n.toLocaleString('en-IN') : 'Free';
export const small = () => matchMedia('(max-width: 900px)').matches;
export function seed(str) { let s = 2166136261; for (const c of str) s = Math.imul(s ^ c.charCodeAt(0), 16777619); return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909), (s ^= s >>> 16) >>> 0) / 4294967296); }

/* ------------------------------------------------------------------ icons, drawn here */
export const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const IC = {
  back: I('<path d="M14.5 5.5 8 12l6.5 6.5"/>'), search: I('<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>'),
  bell: I('<path d="M6.5 16.5v-5a5.5 5.5 0 0 1 11 0v5l1.5 2h-14z"/><path d="M10.5 20.5h3"/>'), chev: I('<path d="m9.5 6 6 6-6 6"/>'),
  down: I('<path d="m7 10 5 5 5-5"/>'), pin: I('<path d="M12 20.5s6-5.6 6-10.3A6 6 0 0 0 6 10.2c0 4.7 6 10.3 6 10.3z"/><circle cx="12" cy="10" r="2.2"/>'),
  time: I('<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>'), x: I('<path d="m7 7 10 10M17 7 7 17"/>'),
  check: I('<path d="m5.5 12.5 4.2 4.2L18.5 7.5"/>'), warn: I('<path d="M12 4.5 21 19.5H3z"/><path d="M12 10v4.5M12 17v.3"/>'),
  home: I('<path d="M4.5 11 12 4.5 19.5 11v8.5h-5v-5h-5v5h-5z"/>'), film: I('<rect x="4" y="5.5" width="16" height="13" rx="2"/><path d="M8 5.5v13M16 5.5v13M4 10h4M4 14h4M16 10h4M16 14h4"/>'),
  live: I('<circle cx="12" cy="12" r="2.5"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9M16.5 7.5a6.4 6.4 0 0 1 0 9M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>'),
  user: I('<circle cx="12" cy="9" r="3.5"/><path d="M5 19.5c1-3.300 3.700-5 7-5s6 1.700 7 5"/>'), mic: I('<rect x="9.5" y="4" width="5" height="9" rx="2.5"/><path d="M6.5 11.5a5.5 5.5 0 0 0 11 0M12 17v3"/>'),
  note: I('<path d="M9.5 17.5V6l9-1.500V15"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="16.5" cy="15" r="2"/>'), play: I('<path d="M8 5.5v13l10-6.500z"/>'),
  tent: I('<path d="M3.5 19 12 5l8.5 14zM12 5v14M9 19l3-5 3 5"/>'), ball: I('<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4a12 12 0 0 1 0 16M12 4a12 12 0 0 0 0 16"/>'),
  plus: I('<path d="M12 6v12M6 12h12"/>'), minus: I('<path d="M6 12h12"/>'), swap: I('<path d="M5 8.5h13l-3-3M19 15.5H6l3 3"/>'),
  bike: I('<circle cx="6" cy="16.5" r="3"/><circle cx="18" cy="16.5" r="3"/><path d="M6 16.5 10 9h5l3 7.500M9 9h-2M14.500 9l-1.500-3h-2"/>'),
  fork: I('<path d="M8 4v7a2 2 0 0 0 2 2v7M6 4v5M10 4v5M16 20V4c-2 1.500-3 4-3 7h3"/>'), bag: I('<path d="M6 8.500h12l-1 11H7z"/><path d="M9 8.500V7a3 3 0 0 1 6 0v1.500"/>'),
  lock: I('<rect x="6" y="10.500" width="12" height="9" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>'), party: I('<path d="m4.500 19.500 3.500-10 6.500 6.500z"/><path d="M14 5.500v-1M18.500 10h1M16.500 7.500l1.500-1.500M12 8c1-1 1-2 0-3M16 12c1-1 2-1 3 0"/>'),
};
export const SND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.2L12 5.5v13l-4.800-4H4z"/><g class="w"><path d="M15.500 9a4 4 0 0 1 0 6"/><path d="M18 6.500a7.500 7.500 0 0 1 0 11"/></g><path class="x" d="M16 10l4 4m0-4l-4 4"/></svg>';

/* ------------------------------------------------------------------ the page frame */
export const kick = (n, t) => `<p class="bx-kick rv"><span>${pad(n)}</span>${t}</p>`;
export const paras = (p, d = 1) => p.map((t, i) => `<p class="rv" style="--d:${d + i}">${t}</p>`).join('');
// The phone and what sits around it. On a small screen it is a still with a button,
// and it opens over the whole screen.
export const phoneHTML = (label, open) => `
  <div class="bx-px" id="bx-px">
    <div class="bx-px-top"><button class="btn" data-px="close"><span aria-hidden="true">←</span> Close</button><p class="bx-px-t" aria-live="polite"></p></div>
    <div class="bx-phone"><div class="pa" tabindex="-1" role="group" aria-label="${label}"></div></div>
    <button class="bx-px-veil" data-px="open"><span class="btn pri">${open} <i aria-hidden="true">→</i></span></button>
  </div>`;
// The checklist beside the phone. Each item ticks itself when the reader has done it.
export const todoHTML = (k, list) => `<div class="bx-todo rv"><p class="bx-lab">${k}</p><ol>${list.map((t, i) => `<li data-todo="${i}"><i aria-hidden="true">${IC.check}</i><span>${t}</span></li>`).join('')}</ol></div>`;
export function page({ x, key, head, first, skip, body, foot }) {
  const o = x.other;
  return `
  <header class="dv-bar bx-bar">
    <a class="btn back" href="#cases"><span aria-hidden="true">←</span> Back</a>
    <div class="dv-prog" aria-hidden="true"><span class="bx-where">${first}</span><div class="dv-track"><i></i></div></div>
    <div class="bx-tools">
      <button class="btn snd" aria-pressed="${x.S.on}">${SND}<span class="snd-t">Sound on</span></button>
      <button class="btn pri bx-skip" data-skip>${skip}</button>
    </div>
  </header>
  <div class="bx">
    <header class="bx-hero">
      <div>
        <p class="dv-k rv">${head.kicker}</p>
        <h1 class="rv" style="--d:1">${head.title}</h1>
        <p class="bx-dek rv" style="--d:2">${head.dek}</p>
        <div class="bx-ways rv" style="--d:3">
          <button class="bx-way pri" data-walk><b>${head.walk[0]}</b><span>${head.walk[1]}</span><i aria-hidden="true">↓</i></button>
          <a class="bx-way" href="#case-${key}-deck"><b>${head.deck[0]}</b><span>${head.deck[1]}</span><i aria-hidden="true">→</i></a>
        </div>
      </div>
      <nav class="bx-toc rv" style="--d:4" aria-label="Contents"><p class="bx-lab">Contents</p><ol></ol></nav>
    </header>
    ${body}
  </div>
  <footer class="dv-foot bx-foot">
    <a class="w-next" href="#case-${o.key}"><span class="dv-k">${foot.nextK}</span><b>${o.title} <span aria-hidden="true">→</span></b><span>${o.name}</span></a>
    <a class="btn" href="#cases"><span aria-hidden="true">←</span> ${foot.back}</a>
  </footer>`;
}

/* ------------------------------------------------------------------ the phone
   screens[name](P) returns { cls, head, body, foot }. acts[name](button) runs a tap.
   get() returns the case's state, which holds `screen` and `hist`. */
export function makePhone({ el, x, own, screens, acts, get, onPaint }) {
  const pa = $('.pa', el), px = $('#bx-px', el), off = [];
  const on = (t, n, f, o) => { t.addEventListener(n, f, o); off.push(() => t.removeEventListener(n, f, o)); };
  let toastT = 0;
  const api = {
    paint(dir) {
      const P = get(), s = screens[P.screen](P), all = $$('.pa-scr', pa), old = all.pop();
      all.forEach(o => o.remove());
      // each screen keeps its scroll, so Back returns to the same place
      const seen = P.seen || (P.seen = {}); if (old && old.isConnected) seen[old.dataset.s] = $('.pa-body', old).scrollTop;
      // a screen still sliding out from the last move
      const html = `<div class="pa-own" aria-hidden="true">${own}</div>${s.head ? `<header class="pa-head">${s.head}</header>` : ''}<div class="pa-body">${s.body}</div><footer class="pa-foot">${s.foot || ''}</footer><div class="pa-toast" role="status"></div>`;
      if (!dir && old && old.dataset.s === P.screen) {
        const keep = sel => $$(sel, old).map(r => [r.scrollLeft, r.scrollTop]), a = keep('.pa-body, .pa-row, .pa-keep');
        old.innerHTML = html;
        $$('.pa-body, .pa-row, .pa-keep', old).forEach((r, i) => { if (a[i]) { r.scrollLeft = a[i][0]; r.scrollTop = a[i][1]; } });
      } else {
        const scr = document.createElement('div'); scr.className = `pa-scr ${s.cls}`; scr.dataset.s = P.screen; scr.innerHTML = html;
        if (old && dir && !x.reduce) {
          scr.classList.add(dir > 0 ? 'in-r' : 'in-l'); old.classList.add(dir > 0 ? 'out-l' : 'out-r');
          pa.appendChild(scr); void scr.offsetWidth; scr.classList.remove('in-r', 'in-l');
          setTimeout(() => old.remove(), 400);
        } else { if (old) old.remove(); pa.appendChild(scr); }
        if (dir < 0 && seen[P.screen]) $('.pa-body', scr).scrollTop = seen[P.screen];
      }
      onPaint && onPaint(P);
    },
    nav(to, dir = 1) { const P = get(); if (dir > 0) P.hist.push(P.screen); P.screen = to; api.paint(dir); },
    back() { const P = get(); P.screen = P.hist.pop() || 'home'; api.paint(-1); },
    scr: () => $('.pa-scr:last-of-type', pa),
    toast(t) { const b = $('.pa-scr:last-of-type .pa-toast', pa); if (!b) return; b.textContent = t; b.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => b.classList.remove('on'), 2200); },
    hint(t) { const h = $('.bx-px-t', el); if (h) h.innerHTML = t; },
    full(on, popped) {
      if (px.classList.contains('full') === on) return;
      // an entry in the history, so the phone's own Back closes the app and not the case
      if (on) history.pushState({ px: 1 }, ''); else if (!popped && history.state && history.state.px) history.back();
      px.classList.toggle('full', on); document.body.classList.toggle('staged', on);
      if (on) pa.focus({ preventScroll: true });
    },
    // bring the phone into view after a button elsewhere on the page changed it
    focus() {
      if (small()) { api.full(true); return; }
      const r = px.getBoundingClientRect();
      if (r.top < 60 || r.bottom > innerHeight) px.scrollIntoView({ block: 'center', behavior: x.reduce ? 'auto' : 'smooth' });
      px.classList.remove('flash'); void px.offsetWidth; px.classList.add('flash');
    },
    off() { off.forEach(f => f()); clearTimeout(toastT); document.body.classList.remove('staged'); },
  };
  on(pa, 'click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled || !pa.contains(b)) return; px.classList.add('used'); const f = acts[b.dataset.act]; f && f(b); });
  on(px, 'click', e => { const b = e.target.closest('[data-px]'); if (b) api.full(b.dataset.px === 'open'); });
  // Escape closes the full-screen phone before app.js takes it as Back
  on(window, 'keydown', e => { if (e.key === 'Escape' && px.classList.contains('full')) { e.stopImmediatePropagation(); api.full(false); } }, true);
  on(window, 'popstate', () => { if (!(history.state && history.state.px)) api.full(false, true); });
  on(window, 'resize', () => { if (!small()) api.full(false); });
  return api;
}

/* ------------------------------------------------------------------ the page's own behaviour */
export function wire(el, x, app) {
  const off = [], on = (t, n, f, o) => { t.addEventListener(n, f, o); off.push(() => t.removeEventListener(n, f, o)); };
  const smooth = x.reduce ? 'auto' : 'smooth';
  $$('.bx-bar a, .bx-foot a, a.bx-way', el).forEach(a => on(a, 'click', e => { e.preventDefault(); x.go(a.getAttribute('href'), e); }));
  on($('.snd', el), 'click', () => x.toggleSound()); x.paintSnd();
  on($('[data-walk]', el), 'click', () => $('.bx-sec', el).scrollIntoView({ behavior: smooth, block: 'start' }));
  on($('[data-skip]', el), 'click', () => { $('#bx-concept', el).scrollIntoView({ behavior: smooth, block: 'start' }); });
  // figures start when they come into view
  const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; en.target.classList.add('go'); io.unobserve(en.target);
    const c = $('.bx-count', en.target);
    if (c && !x.reduce) { const to = Number(c.dataset.to), t0 = performance.now(); const f = now => { const p = Math.min(1, (now - t0) / 900); c.textContent = Math.round(to * p); if (p < 1 && el.isConnected) requestAnimationFrame(f); }; c.textContent = '0'; requestAnimationFrame(f); }
  }), { threshold: 0.3 });
  $$('.bx-fig', el).forEach(f => io.observe(f)); off.push(() => io.disconnect());
  // where you are, in the bar
  const secs = $$('[data-name]', el), where = $('.bx-where', el), track = $('.dv-track i', el), bar = $('.bx-bar', el), skip = $('[data-skip]', el), sol = $('#bx-concept', el);
  // the contents list at the start: one line for each part
  $('.bx-toc ol', el).innerHTML = secs.map((s, i) => `<li><button data-to="${i}"><span>${pad(i + 1)}</span>${s.dataset.name}</button></li>`).join('');
  $$('.bx-toc button', el).forEach(b => on(b, 'click', () => secs[b.dataset.to].scrollIntoView({ behavior: smooth, block: 'start' })));
  const onScroll = () => {
    let cur = secs[0]; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.45) cur = s; });
    if (where.textContent !== cur.dataset.name) where.textContent = cur.dataset.name;
    const max = document.documentElement.scrollHeight - innerHeight;
    track.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    bar.classList.toggle('scrolled', scrollY > 8);
    skip.hidden = (sol.getBoundingClientRect().top < innerHeight * 0.6);
  };
  on(window, 'scroll', onScroll, { passive: true }); onScroll();
  x.reveal(el);
  return () => off.forEach(f => f());
}
// one of a set of buttons is selected at a time
export function tabs(list, pick) { list.forEach((b, i) => b.addEventListener('click', () => pick(i))); }
