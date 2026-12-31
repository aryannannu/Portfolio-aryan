// The skill box: round tokens with gravity. Hover to read, drag to throw. Without motion it is a tidy list.
export default function play() {
  const box = document.getElementById('play'); if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const out = document.getElementById('play-say'), B = [...box.querySelectorAll('button')].map(el => ({ el, big: !!el.dataset.say, x: 0, y: 0, vx: 0, vy: 0, a: 0, r: 40 }));
  let W, H, raf = 0, seen = false, started = false, held = null, hx = 0, hy = 0, quiet = 0; box.classList.add('live');
  const say = b => { if (!b.big) return; B.forEach(o => o.el.classList.toggle('on', o === b)); out.querySelector('b').textContent = b.el.textContent; out.querySelector('span').textContent = b.el.dataset.say; };
  const size = () => { W = box.clientWidth; H = box.clientHeight; const k = Math.sqrt(W * H); B.forEach(b => { b.r = b.big ? Math.max(56, Math.min(104, k * .112)) : Math.max(33, Math.min(52, k * .056)); b.el.style.width = b.el.style.height = b.r * 2 + 'px'; b.el.style.fontSize = (b.big ? Math.max(14.5, b.r * .225) : Math.max(13, b.r * .32)) + 'px'; b.x = Math.min(W - b.r, Math.max(b.r, b.x)); }); };
  const drop = () => { started = true; B.forEach((b, i) => { b.x = b.r + Math.random() * (W - b.r * 2); b.y = -b.r - i * 90; b.vx = (Math.random() - .5) * 6; b.vy = 0; }); wake(); };
  const wake = () => { quiet = 0; if (!raf && seen) raf = requestAnimationFrame(step); };
  function step() {
    raf = 0; let most = 0;
    for (let s = 0; s < 3; s++) {
      B.forEach(b => { if (b === held) { b.vx = (hx - b.x) * .22; b.vy = (hy - b.y) * .22; } else { b.vy += .16; b.vx *= .996; } b.x += b.vx / 1.6; b.y += b.vy / 1.6;
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * .55; } if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * .55; } if (b.y > H - b.r) { b.y = H - b.r; b.vy = Math.abs(b.vy) < .5 ? 0 : -Math.abs(b.vy) * .42; b.vx *= .97; } });
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) { const p = B[i], q = B[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || .01, gap = p.r + q.r - d; if (gap <= 0) continue; const nx = dx / d, ny = dy / d, mp = q === held ? 1 : p === held ? 0 : q.r * q.r / (p.r * p.r + q.r * q.r); p.x -= nx * gap * mp; p.y -= ny * gap * mp; q.x += nx * gap * (1 - mp); q.y += ny * gap * (1 - mp); const v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny; if (v < 0) { const J = -(v < -.8 ? 1.36 : 1) * v; p.vx -= nx * J * mp; p.vy -= ny * J * mp; q.vx += nx * J * (1 - mp); q.vy += ny * J * (1 - mp); } }
    }
    B.forEach(b => { most = Math.max(most, Math.abs(b.vx), Math.abs(b.vy)); b.a += (Math.max(-14, Math.min(14, b.vx * 3)) - b.a) * .12; b.el.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px) rotate(${b.a.toFixed(2)}deg)`; });
    quiet = most < .35 && !held ? quiet + 1 : 0; if (seen && quiet < 40) raf = requestAnimationFrame(step);
  }
  B.forEach(b => {
    b.el.addEventListener('pointerenter', () => { if (!held) say(b); }); b.el.addEventListener('focus', () => say(b));
    b.el.addEventListener('pointerdown', e => { held = b; const r = box.getBoundingClientRect(); hx = e.clientX - r.left; hy = e.clientY - r.top; b.el.setPointerCapture(e.pointerId); say(b); wake(); });
    b.el.addEventListener('pointermove', e => { if (held !== b) return; const r = box.getBoundingClientRect(); hx = e.clientX - r.left; hy = e.clientY - r.top; wake(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(k => b.el.addEventListener(k, () => { if (held === b) { held = null; b.vx = Math.max(-16, Math.min(16, b.vx)); b.vy = Math.max(-16, Math.min(16, b.vy)); } }));
    b.el.addEventListener('keydown', e => { const k = { ArrowLeft: [-8, -4], ArrowRight: [8, -4], ArrowUp: [0, -11] }[e.key]; if (k) { e.preventDefault(); b.vx += k[0]; b.vy += k[1]; wake(); } });
  });
  document.getElementById('shake').addEventListener('click', () => { B.forEach(b => { b.vx += (Math.random() - .5) * 26; b.vy -= 6 + Math.random() * 9; }); wake(); });
  size(); new ResizeObserver(() => { size(); if (started) wake(); }).observe(box);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (!seen) return; started ? wake() : drop(); }, { threshold: .25 }).observe(box);
}
