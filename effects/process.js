// The design process as a stream of molecules: open up, narrow down, twice, then loop back.
export default function designProcess() {
  const box = document.querySelector('.proc'); if (!box) return;
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = box.querySelector('canvas'), g = cv.getContext('2d'), tabs = [...box.querySelectorAll('.proc-tabs button')], out = box.querySelectorAll('.proc-say [data-k]'), say = box.querySelector('.proc-say');
  const R = Math.random, TAU = Math.PI * 2, N = innerWidth < 760 ? 2600 : 8000, on = [0, 0, 0, 0, 0]; let w, h, d, at = -1, seen = false, raf = 0, last = 0, px = -999, py = -999, auto = 0;
  const pts = Array.from({ length: N }, (_, i) => { const k = i % 20; return { kind: k < 8 ? 0 : k < 16 ? 1 : 2, u: R() * 4, v: k < 8 ? (R() < .5 ? -1 : 1) : R() * 2 - 1, j: (R() + R() - 1) * 7, a: R() * TAU, s: .6 + R() * .8, r: .8 + R() * 1.1, dx: 0, dy: 0 }; });
  const fit = () => { d = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; };
  const ink = () => { const s = getComputedStyle(box); return [s.color, s.getPropertyValue('--spark').trim()]; };
  const place = (p, t) => {
    const col = w / 5, H = h * .37, y0 = h * .55;
    if (p.kind === 2) { const r = Math.min(col * .33, H * .78) + p.j * .9; return [col * 4.55 + Math.cos(p.a) * r, y0 + Math.sin(p.a) * r, 4]; }
    const u = p.u, gap = 1 - Math.abs(u % 2 - 1), seg = Math.min(3, u | 0); let v = p.v;
    if (p.kind) { if (u < 2) v = v * .9 + Math.sin(t * 1.3 * p.s + p.a) * .22 * Math.max(0, 1.3 - u); else v = Math.round(v * 2) / 2 * .8; v = Math.max(-.96, Math.min(.96, v)); }
    return [u * col + 6, y0 + v * gap * H + p.j * (p.kind ? .35 : .5), seg];
  };
  const draw = (t, dt) => {
    const [base, lime] = draw.c ||= ink(), rows = [[], [], [], [], []];
    on.forEach((v, i) => { on[i] += ((i === at ? 1 : 0) - v) * (calm ? 1 : Math.min(1, dt * 7)); });
    for (const p of pts) {
      if (p.kind === 2) p.a = (p.a + dt * (.35 + on[4] * .9) * p.s) % TAU; else p.u = (p.u + dt * (.1 + .12 * on[Math.min(3, p.u | 0)]) * p.s) % 4;
      const q = place(p, t), x = q[0] - px, y = q[1] - py, f = Math.max(0, 1 - Math.hypot(x, y) / 70), l = Math.hypot(x, y) || 1;
      p.dx += (x / l * f * 34 - p.dx) * .14; p.dy += (y / l * f * 34 - p.dy) * .14; rows[q[2]].push(q[0] + p.dx, q[1] + p.dy, p.r);
    }
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
    rows.forEach((r, i) => { const dot = (c, a, z) => { if (a < .02) return; g.fillStyle = c; g.globalAlpha = a; for (let k = 0; k < r.length; k += 3) { const s = r[k + 2] * z; g.fillRect(r[k] - s / 2, r[k + 1] - s / 2, s, s); } }; dot(base, .62 * (1 - on[i]), 1.25); dot(lime, on[i], 1.7); });
  };
  const frame = ms => { raf = 0; const dt = Math.min(.05, (ms - (last || ms)) / 1000); last = ms; draw(ms / 1000, dt); if (seen && !document.hidden) kick(); };
  const kick = () => { if (!raf && !calm) raf = requestAnimationFrame(frame); };
  const pick = i => { if (i === at) return; at = i; tabs.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i))); const t = JSON.parse(tabs[i].dataset.say); out.forEach((e, n) => { e.textContent = t[n]; }); if (calm) draw(0, 0); else say.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  const mine = i => { clearInterval(auto); auto = -1; pick(i); };
  tabs.forEach((b, i) => ['pointerenter', 'focus', 'click'].forEach(n => b.addEventListener(n, () => mine(i))));
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; mine(Math.max(0, Math.min(4, px / r.width * 5 | 0))); });
  cv.addEventListener('pointerdown', e => mine(Math.max(0, Math.min(4, (e.clientX - cv.getBoundingClientRect().left) / cv.clientWidth * 5 | 0))));
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, e => { if (n === 'pointerleave' || e.pointerType !== 'mouse') px = py = -999; }));
  new MutationObserver(() => { draw.c = null; if (calm) draw(0, 0); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  new ResizeObserver(() => { fit(); draw(last / 1000, 0); }).observe(cv);
  fit(); pick(0); document.addEventListener('visibilitychange', kick);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; kick(); }).observe(cv);
  // walks through the five steps once, until someone takes over
  if (!calm) new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); if (auto) return; let i = 0; auto = setInterval(() => { pick(++i % 5); if (i === 5) clearInterval(auto); }, 1500); }, { threshold: .7 }).observe(cv);
}
