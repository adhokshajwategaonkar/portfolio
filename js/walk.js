// The walk's tile on the home page: the route seen from the side.
// The line is the real height of the path, sampled from the walk itself. The marks are
// where each song's place begins. The colours are the walk's own light table, held to a night
// range and eased over time, because the whole album goes by in one scroll of the page and the
// full range of light flashed. Scrolling the page walks the dot along it, which is how the walk
// works. A pointer over the tile, or a
// sideways drag on a phone, looks along the route. Nothing here is album artwork, and no
// sound is played.
//
// One entry in ROUTES per walk, under the same key the walk has in content.js (WALKS).
// To add a walk: sample its path height and copy its light table, as below.

const TOTAL = 3729;
// song, place, where it starts along the route
const PLACES = [
  ['Speak to Me', 'The far side', 0], ['Breathe', 'First morning', 361], ['On the Run', 'The runway', 706],
  ['Time', 'The sundial', 1086], ['The Great Gig in the Sky', 'The summit', 1514], ['Money', 'The gold cut', 2016],
  ['Us and Them', 'The causeway', 2382], ['Any Colour You Like', 'The dunes', 2740], ['Brain Damage', 'The lawn', 3083],
  ['Eclipse', 'The hill', 3430],
];
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
// height of the path at 161 even steps along the route
const PROFILE = [0,.1,.2,.2,.3,.4,.4,.5,.6,.6,.7,.8,.8,.9,1,1.2,1.7,3.4,5,6.9,8.9,10.1,9.8,7.9,6.2,4.5,3.9,3.6,3.2,2.8,2.6,.7,-.9,-.7,-.7,-.7,-.7,-.7,-.7,-.7,-.7,-.7,-.7,-.7,-.7,-.3,.1,.3,.3,.3,.3,.3,.3,.3,.3,.3,.6,1.6,2.7,2.2,1.3,.3,.3,.3,.3,.3,1.1,1.7,3.3,6.8,10.7,15,19.3,23.5,27.7,31.9,36,40.2,44.4,49.1,53.9,50.9,45.4,40.4,35.7,31.1,26.4,22.7,19.9,17.3,14.8,12.2,10.1,8.2,6.3,4.7,3.6,2.4,1.3,.3,-.7,-.7,-.8,.4,1.3,1.4,1.4,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.3,1.2,1.6,2.4,3.3,4.3,3.9,3.4,3,2.5,2.5,3.3,3.9,4.6,5.3,4.5,3.5,3.2,3.3,3.3,3.3,3.3,3.3,3.3,3.3,3.3,3.3,3.3,3.3,3.3,3.3,3.2,5.2,7.4,11,15.2,19.3,23.3,27.1,30.8,34.6,38.3,40.3,42.3,44.3];
// the walk's light: sky top, horizon, ground high and low, line, glow, text, stars, water, sun
const L = (top, hor, hi, lo, line, glow, ink, stars, water, sun) => ({ top, hor, hi, lo, line, glow, ink, stars, water, sun });
const far = L('#01020a', '#0c1226', '#0a1020', '#02030a', '#cfd8ff', '#ffd9b4', '#EDECE8', 1, 1, 1),
  dawn = L('#7c90a3', '#eedfca', '#d8cfb0', '#7f8873', '#5c6658', '#ffd9ad', '#15181b', 0, 0, 1),
  day = L('#8ea6ba', '#f2ead9', '#dfd9b8', '#838f70', '#5c6658', '#fff0d2', '#15181b', 0, 0, 1),
  run = L('#04050d', '#1c1830', '#191d30', '#06070e', '#ffb14a', '#ff6a2a', '#EDECE8', .9, 0, 0),
  pred = L('#070a1c', '#3d2e46', '#2b2a46', '#0a0b16', '#c9b08a', '#ffb98a', '#EDECE8', .8, 0, .8),
  tdawn = L('#6f8296', '#f2cfa6', '#e2c9a2', '#7d7262', '#6a5a48', '#ffd29a', '#17130f', 0, 0, 1),
  tnoon = L('#a3bccb', '#f5f0e4', '#f1ead4', '#9a937d', '#6a5a48', '#fff3d6', '#17130f', 0, 0, .8),
  tdusk = L('#40365a', '#ee8f5e', '#b06a4a', '#38282c', '#ffd9a8', '#ffb070', '#f6e7d2', .2, 0, 1.25),
  tnight = L('#060918', '#1b2140', '#1c2440', '#070a15', '#9aa6c8', '#cfd8ee', '#EDECE8', 1, 0, .5),
  gig0 = L('#343a62', '#dba99c', '#b98f9a', '#2f2b48', '#ffffff', '#fff1e4', '#EDECE8', .25, 0, .9),
  gig1 = L('#6a8fc6', '#f1e2dc', '#f1eaef', '#7b7ea6', '#9c88aa', '#ffffff', '#1d1c2c', 0, 0, 1.1),
  gig2 = L('#1c2748', '#8fa0c8', '#6f7ea8', '#1b2140', '#dfe6fa', '#dfe6fa', '#EDECE8', .9, 0, .6),
  money = L('#070d08', '#2c4222', '#3c5629', '#0b150c', '#f2d16b', '#e6d07a', '#EDECE8', .25, 0, 0),
  them = L('#17142a', '#665a7c', '#5f5576', '#221e36', '#ffffff', '#cfc4e6', '#EDECE8', .7, 1, 0),
  colour = L('#06040f', '#221a38', '#1c1730', '#090714', '#b9a8ff', '#b9a8ff', '#EDECE8', 1, 0, 0),
  lawn = L('#131a34', '#7d8fa0', '#6c965f', '#1b3526', '#cfe6c0', '#eef1f8', '#EDECE8', .8, 0, 1.5),
  gold = L('#3f6fb0', '#ffe9b8', '#ecd098', '#665436', '#8a6a3c', '#fff2d0', '#17130f', 0, 0, 1.1),
  total = L('#02030a', '#1a1420', '#1c1a26', '#040408', '#fff2d8', '#fff2d8', '#EDECE8', 1, 0, 1.1);
const MOON_KEYS = [[0, far], [260, far], [367, dawn], [551, dawn], [637, day], [660, day], [712, run], [1040, run], [1092, pred], [1200, pred],
  [1292, tdawn], [1359, tnoon], [1418, tdusk], [1452, tnight], [1468, tnight], [1520, gig0], [1759, gig0], [1855, gig1], [1899, gig1], [1965, gig2],
  [1970, gig2], [2022, money], [2336, money], [2388, them], [2694, them], [2746, colour], [3037, colour], [3089, lawn], [3384, lawn], [3436, gold],
  [3564, gold], [3633, total], [TOTAL, total]];

const LIGHT = [237, 236, 232];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const sm = t => t * t * (3 - 2 * t);
const rgb = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
for (const [, p] of MOON_KEYS) if (typeof p.top === 'string') for (const k of ['top', 'hor', 'hi', 'lo', 'line', 'glow', 'ink']) p[k] = rgb(p[k]);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
// The tile's version of a light: same colours, never brighter than a night sky and its ground.
const lumOf = c => (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255;
const cap = (c, max) => { const l = lumOf(c); return l > max ? c.map(v => v * max / l) : c; };
const night = p => Object.assign({}, p, { top: cap(p.top, 0.1), hor: cap(p.hor, 0.3), hi: cap(p.hi, 0.24), lo: cap(p.lo, 0.08) });
export const ROUTES = {
  // The Long Way Round the Moon. ECLIPSE: the moon leaves the sun over the first stretch and returns over the last.
  moon: { TOTAL, PLACES, PROFILE, KEYS: MOON_KEYS, ECLIPSE: { off: 330, on: 3560, span: 110 } },
};

export function mountRoute(box, key, { reduce = false, onPlace } = {}) {
  if (!ROUTES[key]) return null;   // a walk with no route drawn yet keeps a plain dark tile
  const { TOTAL, PLACES, PROFILE, ECLIPSE } = ROUTES[key], PEAK = Math.max(...PROFILE);
  const dimmed = new Map(), KEYS = ROUTES[key].KEYS.map(([at, p]) => { if (!dimmed.has(p)) dimmed.set(p, night(p)); return [at, dimmed.get(p)]; });
  function lightAt(s) {
    let i = 0; while (i < KEYS.length - 2 && s >= KEYS[i + 1][0]) i++;
    const a = KEYS[i][1], b = KEYS[i + 1][1]; if (a === b) return a;
    const t = sm(clamp((s - KEYS[i][0]) / (KEYS[i + 1][0] - KEYS[i][0]), 0, 1)), o = {};
    for (const k in a) o[k] = Array.isArray(a[k]) ? mix(a[k], b[k], t) : lerp(a[k], b[k], t);
    return o;
  }
  function heightAt(s) { const x = clamp(s / TOTAL, 0, 1) * (PROFILE.length - 1), i = Math.min(PROFILE.length - 2, x | 0); return lerp(PROFILE[i], PROFILE[i + 1], x - i); }
  const placeAt = s => { let i = 0; while (i < PLACES.length - 1 && s >= PLACES[i + 1][2]) i++; return i; };
  const cv = box.querySelector('canvas'), cx = cv.getContext('2d');
  const now = box.querySelector('.mw-now');
  let w = 0, h = 0, raf = 0, seen = false, s = 0, target = 0, held = null, place = -1, eclipse = 0, t0 = performance.now(), cur = null, last = 0;
  // the light on screen follows the light of the place over about half a second, so a fast scroll glides through the colours
  function ease(dt) {
    const to = lightAt(s);
    if (!cur || reduce) { cur = {}; for (const k in to) cur[k] = Array.isArray(to[k]) ? to[k].slice() : to[k]; return; }
    const a = 1 - Math.exp(-dt / 420);
    for (const k in to) cur[k] = Array.isArray(to[k]) ? mix(cur[k], to[k], a) : lerp(cur[k], to[k], a);
  }
  // words, lines and the key stay light: the tile is always a night scene
  for (const [n, v] of [['--mw-top', css(LIGHT)], ['--mw-ink', css(LIGHT)], ['--mw-halo', 'rgba(0,0,0,.5)'], ['--mw-halo-top', 'rgba(0,0,0,.5)'], ['--hk-ink', css(LIGHT)], ['--hk-acc', css(LIGHT)], ['--hk-on', '#0B0B0C']]) box.style.setProperty(n, v);
  const stars = Array.from({ length: 70 }, (_, i) => ({ x: (i * 0.61803 + 0.13) % 1, y: ((i * 0.41421) % 1) * 0.62, r: 0.5 + ((i * 7) % 5) * 0.16, p: i * 1.7 }));
  function size() {
    const d = Math.min(2, devicePixelRatio || 1), r = box.getBoundingClientRect();
    w = Math.round(r.width); h = Math.round(r.height); cv.width = w * d; cv.height = h * d; cx.setTransform(d, 0, 0, d, 0, 0); draw();
  }
  // where the page scroll puts the walker: the tile's way up the screen is the way along the route
  function fromScroll() {
    const r = box.getBoundingClientRect(), vh = innerHeight || 1;
    const mid = (r.top + r.height / 2) / vh;
    return clamp((0.86 - mid) / 0.62, 0, 1) * TOTAL;
  }
  const X = v => { const pad = Math.max(18, w * 0.045); return pad + (w - pad * 2) * (v / TOTAL); };
  function geo() { const base = h * 0.7, k = Math.min(h * 0.36, w * 0.2) / PEAK; return { base, k, Y: v => base - heightAt(v) * k }; }

  function draw() {
    if (!w) return;
    if (!cur) ease(0);
    const { base, k, Y } = geo(), p = Object.assign({}, cur, { ink: LIGHT }), t = s / TOTAL, time = (performance.now() - t0) / 1000;
    cx.clearRect(0, 0, w, h);
    // sky
    let g = cx.createLinearGradient(0, 0, 0, base + 8); g.addColorStop(0, css(p.top)); g.addColorStop(1, css(p.hor)); cx.fillStyle = g; cx.fillRect(0, 0, w, h);
    // stars
    { const lvl = 0.3 + 0.7 * clamp(p.stars, 0, 1); for (const st of stars) { const a = lvl * (0.35 + 0.65 * (reduce ? 0.7 : 0.5 + 0.5 * Math.sin(time * 1.3 + st.p))); cx.fillStyle = `rgba(232,236,246,${a * 0.9})`; cx.beginPath(); cx.arc(st.x * w, st.y * h, st.r, 0, 7); cx.fill(); } }
    // the sun, and the moon that covers it at both ends of the walk
    const bx = w * (w < 520 ? 0.75 : 0.7), by = base - h * (0.27 + 0.13 * Math.sin(Math.PI * clamp(t, 0, 1))), br = clamp(h * 0.042, 9, 17);
    // the sun never leaves the sky: its glow follows the place, the disc stays. Only the moon covers it, once at each end.
    const lit = 0.55 + 0.45 * clamp(p.sun, 0, 1);
    {
      g = cx.createRadialGradient(bx, by, br * 0.6, bx, by, br * 7); g.addColorStop(0, css(p.glow, 0.5 * lit)); g.addColorStop(0.35, css(p.glow, 0.14 * lit)); g.addColorStop(1, css(p.glow, 0));
      cx.fillStyle = g; cx.fillRect(bx - br * 7, by - br * 7, br * 14, br * 14);
      cx.fillStyle = css(mix(p.glow, [255, 255, 255], 0.4)); cx.beginPath(); cx.arc(bx, by, br, 0, 7); cx.fill();
    }
    // the moon slides off the sun as you leave the first place and back on as you reach the last
    const cover = Math.max(ECLIPSE ? 1 - sm(clamp(s / ECLIPSE.off, 0, 1)) : 0, ECLIPSE ? sm(clamp((s - ECLIPSE.on) / ECLIPSE.span, 0, 1)) : 0, eclipse);
    if (cover > 0.01) {
      const off = (1 - cover) * br * 2.6;
      cx.fillStyle = css(mix(p.top, [0, 0, 0], 0.55), clamp(cover * 1.8, 0, 1)); cx.beginPath(); cx.arc(bx - off, by + off * 0.18, br * 1.02, 0, 7); cx.fill();   // it fades into the sky as it leaves
      if (cover > 0.9) { cx.strokeStyle = css(p.glow, (cover - 0.9) * 6); cx.lineWidth = 1; cx.beginPath(); cx.arc(bx, by, br * (w < 520 ? 2.15 : 2.5), 0, 7); cx.stroke(); }
    }
    // the route, filled down to the bottom of the tile
    const N = PROFILE.length - 1, px = i => X(i / N * TOTAL), py = i => base - PROFILE[i] * k;
    const route = () => { cx.beginPath(); for (let i = 0; i <= N; i++) i ? cx.lineTo(px(i), py(i)) : cx.moveTo(px(i), py(i)); };
    // the ground runs on past both ends: flat before the start, and down the far side of the last hill
    const path = () => { cx.beginPath(); cx.moveTo(0, py(0)); for (let i = 0; i <= N; i++) cx.lineTo(px(i), py(i)); cx.quadraticCurveTo(px(N) + (w - px(N)) * 0.45, py(N) - 2, w, py(N) + (w - px(N)) * 0.9); };
    path(); cx.lineTo(w, h); cx.lineTo(0, h); cx.closePath();
    g = cx.createLinearGradient(0, base - PEAK * k, 0, h); g.addColorStop(0, css(p.hi)); g.addColorStop(0.5, css(mix(p.hi, p.lo, 0.75))); g.addColorStop(1, css(p.lo)); cx.fillStyle = g; cx.fill();
    // light on the water under the sun
    if (p.water > 0.02) { cx.save(); path(); cx.lineTo(w, h); cx.lineTo(0, h); cx.clip(); cx.translate(bx, base); cx.scale(1.5, 1.5); g = cx.createRadialGradient(0, 0, 0, 0, 0, br * 2.6); g.addColorStop(0, css(p.glow, 0.15 * p.water * lit)); g.addColorStop(1, css(p.glow, 0)); cx.fillStyle = g; cx.fillRect(-br * 3, -2, br * 6, br * 3); cx.restore(); }
    // contour lines under the route
    cx.save(); path(); cx.lineTo(w, h); cx.lineTo(0, h); cx.clip();
    for (let n = 1; n <= 4; n++) { cx.strokeStyle = css(p.line, 0.3 - n * 0.06); cx.lineWidth = 1; cx.beginPath(); for (let i = 0; i <= N; i++) { const x = px(i), y = base - PROFILE[i] * k * (1 - n * 0.16) + n * 9; i ? cx.lineTo(x, y) : (cx.moveTo(0, y), cx.lineTo(x, y)); } cx.lineTo(w, base - PROFILE[N] * k * (1 - n * 0.16) + n * 9 + (w - px(N)) * 0.9); cx.stroke(); }
    cx.restore();
    // the route itself: dim ahead, bright behind
    cx.lineJoin = 'round'; cx.lineCap = 'round';
    route(); cx.strokeStyle = css(p.ink, 0.32); cx.lineWidth = 1.25; cx.stroke();
    cx.save(); cx.beginPath(); cx.rect(0, 0, X(s), h); cx.clip(); route(); cx.strokeStyle = css(p.ink, 0.95); cx.lineWidth = 1.75; cx.stroke(); cx.restore();
    // ten marks, new moon to full, where each place begins
    PLACES.forEach(([, , at], i) => {
      const x = X(at), y = Y(at), r = w > 700 ? 5 : 4.2, on = s >= at - 1;
      cx.fillStyle = css(mix(p.hi, p.lo, 0.4)); cx.beginPath(); cx.arc(x, y, r + 1.5, 0, 7); cx.fill();
      cx.strokeStyle = css(p.ink, on ? 0.95 : 0.5); cx.lineWidth = 1.1; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.stroke();
      cx.fillStyle = css(p.ink, on ? 0.95 : 0.5);
      if (i === PLACES.length - 1) { cx.beginPath(); cx.arc(x, y, 1.6, 0, 7); cx.fill(); return; }
      const f = i / (PLACES.length - 2); if (f <= 0) return;
      // lit part: the right half, plus or minus an ellipse
      cx.beginPath(); cx.arc(x, y, r, -Math.PI / 2, Math.PI / 2); cx.ellipse(x, y, Math.abs(1 - 2 * f) * r, r, 0, Math.PI / 2, -Math.PI / 2, f > 0.5); cx.fill();
    });
    // the walker
    const wx = X(s), wy = Y(s), pulse = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(time * 2.4);
    g = cx.createRadialGradient(wx, wy, 0, wx, wy, 16 + pulse * 4); g.addColorStop(0, 'rgba(255,107,61,.55)'); g.addColorStop(1, 'rgba(255,107,61,0)'); cx.fillStyle = g; cx.fillRect(wx - 22, wy - 22, 44, 44);
    cx.fillStyle = '#FF6B3D'; cx.beginPath(); cx.arc(wx, wy, 4.5, 0, 7); cx.fill();
    cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.lineWidth = 1; cx.beginPath(); cx.arc(wx, wy, 4.5, 0, 7); cx.stroke();
    const pi = placeAt(s);
    if (pi !== place) {
      const first = place < 0; place = pi;
      now.innerHTML = `<span>${ROMAN[pi]} · ${PLACES[pi][1]}</span><b>${PLACES[pi][0]}</b>`;
      if (!first && onPlace) onPlace(pi);
    }
  }
  function frame() {
    raf = 0; if (!seen) return;
    if (!held) target = reduce ? 0 : fromScroll();
    const d = target - s; s = Math.abs(d) < 0.5 ? target : s + d * (held ? 0.3 : 0.16);
    // the hold key sets --p on the tile; the moon covers the sun as it fills
    eclipse = parseFloat(box.style.getPropertyValue('--p')) || 0;
    const t1 = performance.now(); ease(last ? Math.min(100, t1 - last) : 0); last = t1;
    draw();
    if (!reduce || Math.abs(target - s) > 0.5 || eclipse > 0) raf = requestAnimationFrame(frame); else last = 0;
  }
  const kick = () => { if (!raf && seen) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(es => { seen = es[0].isIntersecting; if (!seen) last = 0; kick(); }, { rootMargin: '80px' });
  io.observe(box);
  const ro = new ResizeObserver(size); ro.observe(box);
  // looking along the route: a pointer over the tile, or a sideways drag on a phone
  const at = e => { const r = box.getBoundingClientRect(), pad = Math.max(18, r.width * 0.045); return clamp((e.clientX - r.left - pad) / (r.width - pad * 2), 0, 1) * TOTAL; };
  let down = null;
  const move = e => {
    if (e.target.closest && e.target.closest('.hk')) return;
    if (e.pointerType === 'mouse') { held = true; target = at(e); kick(); return; }
    if (!down) return;
    if (!down.go && Math.abs(e.clientX - down.x) > 8 && Math.abs(e.clientX - down.x) > Math.abs(e.clientY - down.y)) down.go = true;
    if (down.go) { held = true; target = at(e); kick(); }
  };
  const start = e => { if (e.pointerType !== 'mouse' && !e.target.closest('.hk')) down = { x: e.clientX, y: e.clientY, go: false }; };
  const end = () => { down = null; held = null; kick(); };
  box.addEventListener('pointermove', move); box.addEventListener('pointerdown', start);
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => box.addEventListener(n, end));
  addEventListener('scroll', kick, { passive: true });
  size();
  return { destroy() { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('scroll', kick); }, kick };
}
