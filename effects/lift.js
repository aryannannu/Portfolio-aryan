// Selected work is a lift. Every project is a floor: the doors close, the names roll past, and they open onto the next room.
// With reduced motion, on a very short screen or without script, it is a plain list of projects.
export default function lift() {
  const el = document.querySelector('[data-lift]'); if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $ = (s, r = el) => r.querySelector(s), $$ = (s, r = el) => [...r.querySelectorAll(s)], pin = $('.lift-pin'), rooms = $$('.room'), keys = $$('.lift-keys button'), strips = $$('.door b'), num = $('.lift-num'), n = rooms.length;
  const wait = ms => new Promise(r => setTimeout(r, ms)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let live = false, at = 0, busy = false, open = false, seen = false, scrollAt = 0, peek = -1, mol, skipping = false, tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const want = () => peek < 0 ? scrollAt : peek;
  const strip = p => { strips.forEach(s => { s.style.translate = `0 ${-(n - 1 - p) * 100}cqh`; }); num.textContent = Math.round(p) + 1; };
  const light = i => keys.forEach((k, j) => k.setAttribute('aria-pressed', String(i === j)));
  const room = i => { rooms.forEach((r, j) => { r.classList.toggle('here', j === i); r.toggleAttribute('inert', j !== i); }); pin.style.setProperty('--now', getComputedStyle(rooms[i]).getPropertyValue('--f')); };
  const ride = (a, b) => new Promise(done => { const ms = 620 + 260 * Math.abs(b - a), t0 = performance.now(); pin.classList.add('moving', b > a ? 'up' : 'down');
    const go = now => { const k = clamp((now - t0) / ms, 0, 1), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; strip(a + (b - a) * e); if (k < 1 && live) requestAnimationFrame(go); else { pin.classList.remove('moving', 'up', 'down'); done(); } }; requestAnimationFrame(go); });
  const pictures = i => Promise.race([Promise.all($$('.sc img,.ph img', rooms[i]).map(m => { m.loading = 'eager'; return m.decode().catch(() => {}); })), wait(1500)]);
  /* one trip at a time; a new choice made on the way is taken before the doors open */
  const run = async () => { if (busy || skipping || !live || !seen || (open && want() === at)) return; busy = true;
    if (open) { open = false; el.classList.remove('open'); await wait(560); }
    while (live && want() !== at) { const to = want(); light(to); const pics = pictures(to); await ride(at, to); at = to; room(at); await pics; }
    if (live) { await pictures(at); room(at); light(at); if (!mol && window.menuShapes) mol = window.menuShapes($('.lift-mol'), rooms.map(r => r.dataset.shape)); if (mol) { mol.go(at); mol.enter(); } await wait(140); open = true; el.classList.add('open'); if (rooms[at + 1]) pictures(at + 1); await wait(620); }
    busy = false; run(); };
  const read = () => { if (!live) return; const r = el.getBoundingClientRect(), q = -r.top / Math.max(1, r.height - innerHeight), i = clamp(Math.floor(q * n), 0, n - 1); if (i !== scrollAt) { scrollAt = i; peek = -1; } seen = r.top < innerHeight * .45 && r.bottom > innerHeight * .4; el.classList.toggle('pinned', q > -.02 && q < 1.02); run(); };
  const suit = () => { const ok = innerHeight >= 540; if (ok !== live) { live = ok; el.classList.toggle('live', ok); if (ok) { strip(at); room(at); light(at); } else { open = false; el.classList.remove('open'); rooms.forEach(r => r.removeAttribute('inert')); } } read(); };
  /* look around: the room turns with the pointer and sways a little on its own */
  const look = ms => { raf = 0; const s = ms / 1000; x += (tx + Math.sin(s * .5) * .16 - x) * .07; y += (ty + Math.cos(s * .4) * .12 - y) * .07; pin.style.setProperty('--x', x.toFixed(4)); pin.style.setProperty('--y', y.toFixed(4)); if (near && live && !document.hidden) raf = requestAnimationFrame(look); };
  let near = false; const kick = () => { if (!raf && near && live) raf = requestAnimationFrame(look); };
  pin.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; } }); pin.addEventListener('pointerleave', () => { tx = ty = 0; });
  /* floors: rest on a button to be taken there, press it to scroll there as well */
  keys.forEach((k, i) => { let t; k.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') t = setTimeout(() => { peek = i; run(); }, 260); }); k.addEventListener('pointerleave', () => clearTimeout(t));
    k.addEventListener('click', () => { clearTimeout(t); peek = i; run(); const r = el.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * (i + .5) / n, behavior: 'instant' }); peek = -1; read(); }); });
  /* skip: the doors close and the page moves on to whatever comes after the lift */
  $('.lift-skip').addEventListener('click', async () => { if (skipping) return; skipping = true; open = false; el.classList.remove('open'); await wait(480); const end = () => scrollY + el.getBoundingClientRect().bottom;
    scrollTo({ top: end() - innerHeight, behavior: 'instant' }); scrollTo({ top: end(), behavior: 'smooth' }); el.nextElementSibling?.querySelector('a,button')?.focus({ preventScroll: true }); await wait(1100); skipping = false; read(); });
  /* a picture on the side wall trades places with the one in the middle */
  $$('button.sc').forEach(b => b.addEventListener('click', () => { const main = $('a.sc', b.closest('.room')), m = $('img', main), s = $('img', b), a = m.src, as = m.srcset, t = $('span', b), was = main.dataset.t; m.srcset = s.srcset; m.src = s.src; s.srcset = as; s.src = a; main.dataset.t = t.textContent; t.textContent = was; b.setAttribute('aria-label', `Bring ${was} to the middle`); for (const p of [m, s]) p.animate([{ opacity: 0, scale: .92 }, { opacity: 1, scale: 1 }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }); }));
  $$('.room a').forEach(a => a.addEventListener('click', e => { if (live && !e.ctrlKey && !e.metaKey && !e.shiftKey) el.classList.add('inside'); })); addEventListener('pageshow', () => el.classList.remove('inside'));
  new IntersectionObserver(([v]) => { near = v.isIntersecting; kick(); }).observe(pin); document.addEventListener('visibilitychange', kick); addEventListener('scroll', read, { passive: true }); addEventListener('resize', () => { suit(); kick(); }); suit();
}
