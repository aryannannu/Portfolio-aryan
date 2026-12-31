(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* theme */
  const tb = $('[data-theme-toggle]');
  const label = () => { tb.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'); $('meta[name=theme-color]').content = root.dataset.theme === 'light' ? '#efeee9' : '#0a0a0b'; };
  const flip = () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; try { localStorage.setItem('theme', root.dataset.theme); } catch {} label(); window.moleculesPaint?.(); };
  const swap = () => {
    if (calm || !document.startViewTransition) return flip();
    const b = tb.getBoundingClientRect(), x = b.left + b.width / 2, y = b.bottom + 30, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const io = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, ms = 1050, tone = () => { const s = getComputedStyle(root); return [s.getPropertyValue('--ink').trim(), s.getPropertyValue('--spark').trim()]; }, was = tone();
    if (root.classList.contains('theming')) return; root.classList.add('theming');
    // molecules ride the edge of the new theme as it opens from the end of the cord
    const cv = document.createElement('canvas'), g = cv.getContext('2d'), d = Math.min(devicePixelRatio || 1, 1.5), n = innerWidth < 760 ? 3600 : 11000; cv.className = 'theme-mol'; cv.width = innerWidth * d; cv.height = innerHeight * d;
    const dots = Array.from({ length: n }, (_, i) => ({ a: Math.random() * Math.PI * 2, o: i % 5 < 2 ? (Math.random() - .5) * 16 : i % 5 < 4 ? -(Math.random() ** 2) * 190 : Math.random() ** 2 * 90, s: 1.4 + Math.random() ** 2 * 3.2, w: (Math.random() - .5) * .5, c: Math.random() < .5 ? 1 : 0 }));
    const v = document.startViewTransition(() => { flip(); document.body.append(cv); });
    v.ready.then(() => {
      const now = tone(), at = Array.from({ length: 41 }, (_, i) => `circle(${far * io(i / 40)}px at ${x}px ${y}px)`);
      const edge = root.animate({ clipPath: at }, { duration: ms, easing: 'linear', pseudoElement: '::view-transition-new(root)' });
      const step = () => { const t = Math.min(1, (edge.currentTime || 0) / ms), r = far * io(t), grow = Math.min(1, r / 160); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, innerWidth, innerHeight); if (t >= 1) return;
        for (const p of dots) { const q = r + p.o * grow, a = p.a + p.w * (1 - t); if (q < 0) continue; const X = x + Math.cos(a) * q, Y = y + Math.sin(a) * q; if (X < 0 || Y < 0 || X > innerWidth || Y > innerHeight) continue; g.fillStyle = (p.o < 0 ? now : was)[p.c]; g.globalAlpha = 1 - Math.min(.85, Math.abs(p.o) / 210); g.fillRect(X, Y, p.s, p.s); }
        requestAnimationFrame(step); };
      step();
    }).catch(() => {});
    v.finished.finally(() => { cv.remove(); root.classList.remove('theming'); });
  };
  /* the theme switch is a cord: pull it, or just click */
  let from = null, pulled = 0;
  const slack = d => { pulled = d; tb.style.setProperty('--pull', d + 'px'); };
  tb.addEventListener('pointerdown', e => { from = e.clientY; tb.setPointerCapture(e.pointerId); tb.classList.add('held'); });
  tb.addEventListener('pointermove', e => { if (from !== null) slack(Math.max(0, Math.min(56, (e.clientY - from) * .8))); });
  const release = () => { if (from === null) return; from = null; tb.classList.remove('held'); slack(0); };
  tb.addEventListener('pointerup', release); tb.addEventListener('pointercancel', release);
  tb.addEventListener('click', () => { tb.classList.remove('tug'); void tb.offsetWidth; tb.classList.add('tug'); swap(); });
  label();

  /* buttons fill from where the cursor comes in */
  $$('.btn,.orb').forEach(b => ['pointerenter', 'pointerleave'].forEach(n => b.addEventListener(n, e => { const r = b.getBoundingClientRect(); b.style.setProperty('--x', e.clientX - r.left + 'px'); b.style.setProperty('--y', e.clientY - r.top + 'px'); })));

  /* changing pages: the iris closes from the link, the next page opens from the middle */
  const veil = $('#veil');
  if (!calm) {
    const names = JSON.parse(veil.dataset.names), clear = () => { root.classList.remove('entering', 'leaving'); veil.classList.remove('named'); veil.style.background = ''; };
    let last = 0; addEventListener('pageshow', e => { if (e.persisted) clear(); });
    if (root.classList.contains('entering')) { clearTimeout(window.__veil); let gone = false; const lift = () => { if (gone) return; gone = true; root.classList.replace('entering', 'opening'); iris(veil, { ms: 680, then: () => { root.classList.remove('opening'); veil.style.background = ''; } }); }; setTimeout(lift, veil.dataset.shape ? 1450 : 160); veil.addEventListener('click', lift); addEventListener('keydown', e => { if (e.key === 'Escape') lift(); }); }
    const inside = a => a && !a.target && !a.hasAttribute('download') && a.protocol === location.protocol && a.host === location.host && /\.html$|\/$/.test(a.pathname) && a.pathname !== location.pathname;
    document.addEventListener('pointerover', e => { const a = e.target.closest?.('a[href]'); if (!inside(a) || a.dataset.warm || location.protocol === 'file:') return; a.dataset.warm = 1; const l = document.createElement('link'); l.rel = 'prefetch'; l.href = a.href; document.head.append(l); });
    document.addEventListener('click', e => {
      const a = e.target.closest?.('a[href]'); if (!inside(a) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); if (root.classList.contains('leaving')) return; $('#menu').close?.();
      const r = a.getBoundingClientRect(), x = e.clientX || r.left + r.width / 2, y = e.clientY || r.top + r.height / 2; $('b', veil).innerHTML = names[decodeURIComponent(a.pathname).split('/').pop() || 'index.html'] || ''; veil.classList.toggle('quiet', a.pathname.includes('/work/'));
      root.classList.add('leaving'); clearTimeout(last); last = setTimeout(clear, 8000);
      iris(veil, { x, y, open: false, ms: 560, then: () => { try { sessionStorage.setItem('nav', '1'); } catch {} location.href = a.href; } });
    });
  }

  /* header, progress, menu */
  const head = $('.head'), bar = $('.progress');
  const onScroll = () => { head.classList.toggle('solid', scrollY > 24); if (bar) bar.style.transform = `scaleX(${Math.min(1, scrollY / (root.scrollHeight - innerHeight))})`; };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  /* nav highlight glides to whatever is hovered or focused */
  const nav = $('.nav'), pill = document.createElement('i'); pill.className = 'pill'; nav.prepend(pill);
  const glide = a => { $$('a', nav).forEach(x => x.classList.toggle('lit', x === a)); if (!a) { pill.classList.remove('on'); pill.at = undefined; return; }
    const l = a.offsetLeft, r = nav.offsetWidth - l - a.offsetWidth; if (pill.at !== undefined && pill.at !== l) { pill.dataset.to = l > pill.at ? 'right' : 'left'; if (!calm) { pill.classList.remove('hop'); void pill.offsetWidth; pill.classList.add('hop'); } } pill.at = l; pill.style.left = l + 'px'; pill.style.right = r + 'px'; pill.classList.add('on'); };
  const home = () => glide($('[aria-current]', nav)); $$('a', nav).forEach(a => { a.addEventListener('pointerenter', () => glide(a)); a.addEventListener('focus', () => glide(a)); });
  nav.addEventListener('pointerleave', home); nav.addEventListener('focusout', home); home(); document.fonts.ready.then(home); addEventListener('resize', home);
  /* the menu opens out of its own button; each link has a shape made of molecules */
  const menu = $('#menu'), burger = $('[data-menu-open]'), entries = $$('nav a', menu); let mol, turn = 0;
  const spot = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const shut = () => { clearInterval(turn); menu.classList.remove('in'); menu.classList.remove('bye'); menu.style.background = ''; if (menu.open) menu.close(); };
  burger.addEventListener('click', () => { const at = spot(burger); menu.showModal(); menu.classList.remove('bye'); const cur = Math.max(0, entries.findIndex(a => a.hasAttribute('aria-current')));
    if (!calm && window.iris) { iris(menu, { ...at, open: false, ms: 720, band: .16, then: () => { if (!menu.classList.contains('bye')) menu.style.background = ''; } }); } requestAnimationFrame(() => menu.classList.add('in'));
    mol ??= window.menuShapes?.($('.menu-mol', menu), entries.map(a => a.dataset.shape)) || false; if (mol) { mol.enter(); mol.go(cur); if (!calm && matchMedia('(hover: none)').matches) { clearInterval(turn); turn = setInterval(mol.next, 2600); } } });
  entries.forEach((a, i) => ['pointerenter', 'focus'].forEach(n => a.addEventListener(n, () => mol && mol.go(i))));
  const leave = () => { if (calm || !window.iris) return shut(); if (menu.classList.contains('bye')) return; menu.classList.add('bye'); iris(menu, { ...spot($('[data-close]', menu)), ms: 560, band: .16, then: shut }); };
  menu.addEventListener('cancel', e => { e.preventDefault(); leave(); });
  menu.addEventListener('click', e => { if (e.target.closest('[data-close]')) leave(); else if (e.target.closest('a')) shut(); });
  menu.addEventListener('close', () => { menu.classList.remove('in', 'bye'); menu.style.background = ''; clearInterval(turn); });
  const up = $('[data-top]'), rise = () => { const max = root.scrollHeight - innerHeight; up.classList.toggle('on', scrollY > innerHeight * .8); up.style.setProperty('--read', max > 0 ? Math.min(1, scrollY / max) : 0); };
  addEventListener('scroll', rise, { passive: true }); addEventListener('resize', rise); rise();
  $$('.photo').forEach(p => ['pointerenter', 'pointerleave'].forEach(n => p.addEventListener(n, e => { const r = p.getBoundingClientRect(); p.style.setProperty('--x', e.clientX - r.left + 'px'); p.style.setProperty('--y', e.clientY - r.top + 'px'); })));
  up.addEventListener('click', () => { scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); $('.mark').focus({ preventScroll: true }); });

  /* home: the rail on the right shows the current section and jumps to any other */
  const rail = $('.rail');
  if (rail) {
    const go = $$('a', rail), spots = go.map(a => $(a.hash)), btn = $('.rail-btn', rail), tip = $('.rail-tip', rail); let cur = 0, goal = -1, rest = 0, hide = 0;
    const end = () => root.scrollHeight - innerHeight, topOf = i => Math.min(end(), Math.max(0, Math.round(scrollY + spots[i].getBoundingClientRect().top - lift(spots[i]))));
    /* on small screens a heading can sit close to the top of its section: leave room for the header */
    const lift = s => { const h = $('.sec-head', s); return h ? Math.max(0, 124 - (h.getBoundingClientRect().top - s.getBoundingClientRect().top)) : 0; };
    const open = on => { rail.classList.toggle('open', on); btn.setAttribute('aria-expanded', String(on)); };
    const set = i => { if (i === cur) return; cur = i; go.forEach((a, k) => { a.classList.toggle('past', k < i); k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
      const name = tip.textContent = $('.rail-now', rail).textContent = go[i].textContent; if (!name) return; tip.style.top = go[i].offsetTop + go[i].offsetHeight / 2 + 'px'; tip.classList.add('on'); clearTimeout(hide); hide = setTimeout(() => tip.classList.remove('on'), 1600); };
    const spy = () => { rail.classList.toggle('on', scrollY > innerHeight * .8); if (goal >= 0) return set(goal); if (scrollY >= end() - 2) return set(go.length - 1); let i = 0; spots.forEach((s, k) => { if (s.getBoundingClientRect().top <= innerHeight * .4) i = k; }); set(i); };
    /* pictures that load on the way can move the page, so the landing is checked once it is still */
    const settle = () => { clearTimeout(rest); rest = setTimeout(() => { if (goal >= 0 && Math.abs(scrollY - topOf(goal)) > 3) scrollTo({ top: topOf(goal), behavior: 'instant' }); goal = -1; spy(); }, 220); };
    /* far away: cut to just before the section, then glide in, so the journey and the lift do not play on the way */
    const jump = i => { goal = i; const to = topOf(i), far = to - scrollY, near = innerHeight * .35; open(false); if (calm) scrollTo({ top: to, behavior: 'instant' }); else { if (Math.abs(far) > innerHeight * 1.2) scrollTo({ top: to - Math.sign(far) * near, behavior: 'instant' }); scrollTo({ top: topOf(i), behavior: 'smooth' }); } spy(); settle(); };
    go.forEach((a, i) => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); jump(i); spots[i].tabIndex = -1; spots[i].focus({ preventScroll: true }); }));
    btn.addEventListener('click', () => open(!rail.classList.contains('open')));
    addEventListener('pointerdown', e => { if (!rail.contains(e.target)) open(false); }); rail.addEventListener('keydown', e => { if (e.key === 'Escape' && rail.classList.contains('open')) { open(false); btn.focus(); } });
    for (const k of ['wheel', 'touchmove']) addEventListener(k, () => { goal = -1; }, { passive: true });
    addEventListener('scroll', () => { spy(); if (goal >= 0) settle(); }, { passive: true }); addEventListener('resize', spy); spy();
  }

  /* entrances: hidden only once this script is running and only below the fold */
  if (!calm && 'IntersectionObserver' in window) {
    /* headings rise word by word from behind their own line */
    $$('main h2:not(.vh)').filter(h => h.getBoundingClientRect().top > innerHeight * .92).forEach(h => {
      const text = h.textContent; let n = 0;
      [...h.childNodes].forEach(k => { if (k.nodeType !== 3) return; const f = document.createDocumentFragment(); k.data.split(/(\s+)/).forEach(w => { if (!w.trim()) return f.append(w); const o = document.createElement('span'), i = document.createElement('span'); o.className = 'w'; i.textContent = w; i.style.transitionDelay = n++ * 55 + 'ms'; o.append(i); f.append(o); }); k.replaceWith(f); });
      h.classList.add('words'); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { h.classList.add('in'); o.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' }).observe(h);
    });
    $$('.photo').forEach(p => { p.classList.add('blind'); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { p.classList.add('in'); o.disconnect(); } }, { threshold: .25 }).observe(p); });
    /* a paragraph that lights up word by word as it is read */
    $$('.glow').forEach(p => { p.innerHTML = p.textContent.split(' ').map(w => `<i>${w}</i>`).join(' '); const ws = [...p.children], on = () => { const r = p.getBoundingClientRect(), k = (innerHeight * .92 - r.top) / (innerHeight * .42) * ws.length; ws.forEach((w, i) => w.classList.toggle('lit', i < k)); }; addEventListener('scroll', on, { passive: true }); on(); });
    const els = $$('.sec-head > p, .card, .stick > :not(h2), .acc details, .how li, .job li, .edu li, .more-work li, .beliefs li, .tools > div, .demo-links a, .story > section > :not(h2), .job, .map li, .flow li, .proof dl > div').filter(e => e.getBoundingClientRect().top > innerHeight * .92);
    const io = new IntersectionObserver(es => { let i = 0; es.forEach(e => { if (e.isIntersecting) { e.target.style.transitionDelay = `${Math.min(i++, 6) * 60}ms`; e.target.classList.add('in'); io.unobserve(e.target); setTimeout(() => { e.target.classList.remove('rise', 'in'); e.target.style.transitionDelay = ''; }, 1500); } }); }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(e => { e.classList.add('rise'); io.observe(e); });
    addEventListener('beforeprint', () => els.forEach(e => e.classList.remove('rise')));
  }

  /* hover opens what a click opens; click, touch and keyboard keep working */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const wide = matchMedia('(min-width: 1081px)');
    $$('.acc details, .skipd').forEach(d => {
      const s = $('summary', d); let t;
      s.addEventListener('pointerenter', () => { t = setTimeout(() => { d.open = true; }, 90); }); s.addEventListener('pointerleave', () => clearTimeout(t));
      s.addEventListener('click', e => { if (d.open && e.detail && (wide.matches || !d.closest('.acc'))) e.preventDefault(); });
    });
    $$('.ba-stage input').forEach(r => r.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const b = r.getBoundingClientRect(); r.value = (e.clientX - b.left) / b.width * 100; r.dispatchEvent(new Event('input')); }));
  }

  /* the round button leans towards the cursor */
  if (!calm) $$('.orb').forEach(o => { o.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = o.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2; o.style.translate = `${x * .22}px ${y * .22}px`; o.firstChild.style.translate = `${x * .12}px ${y * .12}px`; }); o.addEventListener('pointerleave', () => { o.style.translate = o.firstChild.style.translate = ''; }); });

  /* section index */
  const links = $$('.idx a, .idx-m a');
  if (links.length) {
    const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.hash === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-20% 0px -70% 0px' });
    $$('.story section[id]').forEach(s => spy.observe(s));
    $('.idx-m').addEventListener('click', e => { if (e.target.closest('a')) $('.idx-m').open = false; });
  }

  /* the marker in the index rides to the current section; small drawings move as their section arrives */
  const ride = $('.idx .rider');
  if (ride) { const go = () => { const a = $('.idx a[aria-current]') || $('.idx a'); ride.style.translate = `0 ${a.offsetTop + a.offsetHeight / 2 - 13}px`; ride.classList.add('moving'); clearTimeout(ride.t); ride.t = setTimeout(() => ride.classList.remove('moving'), 480); };
    let cur; new MutationObserver(() => { const a = $('.idx a[aria-current]'); if (a && a !== cur) { cur = a; go(); } }).observe($('.idx'), { subtree: true, attributeFilter: ['aria-current'] }); go(); }
  const drawn = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('drawn'); drawn.unobserve(e.target); } }), { threshold: .6 });
  $$('.trade').forEach(s => { if (!calm) { $$('path,circle,rect', s).forEach(p => p.setAttribute('pathLength', 1)); s.classList.add('wait'); } drawn.observe(s); });

  /* films play only while they are on screen */
  const seen = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !v.held) { v.auto = true; v.play().catch(() => {}); } else if (!on && !v.paused) { v.auto = true; v.pause(); } }), { threshold: .3 });
  $$('video').forEach(v => { if (calm) return; v.addEventListener('pause', () => { if (!v.auto) v.held = true; v.auto = false; }); v.addEventListener('play', () => { v.held = v.auto = false; }); seen.observe(v); });

  /* until a film is added: the project's own screens, one after another */
  const near = (el, f) => new IntersectionObserver(([e]) => f(e.isIntersecting), { threshold: .3 }).observe(el);
  /* project cards: move across the picture to go through the screens */
  $$('[data-deck]').forEach((c, k) => { const im = $$('.pic-main img', c), p = $('.pic', c), segs = $$('.scrub i', c), cap = $('.scrub b', c), pm = $('.card-pic', c); let at = 0, t, held = false;
    const show = i => { at = i; im.forEach((x, n) => { x.classList.toggle('on', n === i); x.classList.toggle('past', n < i); }); segs.forEach((s, n) => s.classList.toggle('on', n === i)); if (cap) cap.textContent = segs[i].dataset.t; };
    c.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = p.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; held = true;
      if (!calm) { p.style.setProperty('--ry', ((Math.max(-.6, Math.min(1, x)) - .5) * 7).toFixed(2) + 'deg'); p.style.setProperty('--rx', ((.5 - Math.max(0, Math.min(1, y))) * 5).toFixed(2) + 'deg'); p.style.setProperty('--dx', ((.5 - x) * 16).toFixed(1) + 'px'); }
      if (pm && y >= 0 && y <= 1) { const i = Math.max(0, Math.min(im.length - 1, Math.floor(x * im.length))); if (i !== at) show(i); } });
    c.addEventListener('pointerleave', () => { held = false; ['--rx', '--ry', '--dx'].forEach(v => p.style.removeProperty(v)); });
    show(0);
    near(c, on => { clearInterval(t); if (!on) return; im.forEach(x => { x.loading = 'eager'; }); if (!calm) t = setInterval(() => { if (!document.hidden && !held) show((at + 1) % im.length); }, 3200 + k * 170); }); });
  $$('[data-reel]').forEach(r => { const s = $$('.reel-s', r), dots = $$('.reel-dots button', r), say = $('p', r), pb = $('.reel-play', r); let at = 0, t, on = false, play = !calm;
    const paint = () => { clearTimeout(t); const go = play && on; r.classList.toggle('run', go); r.classList.toggle('halt', !play); pb.setAttribute('aria-label', play ? 'Pause' : 'Play'); if (go) t = setTimeout(() => show((at + 1) % s.length), 4200); };
    const show = i => { at = i; s.forEach((x, k) => { x.classList.toggle('on', k === i); x.toggleAttribute('inert', k !== i); }); dots.forEach((d, k) => { d.removeAttribute('aria-current'); d.classList.toggle('past', k < i); }); r.classList.remove('run'); void r.offsetWidth; dots[i].setAttribute('aria-current', 'true'); say.textContent = dots[i].getAttribute('aria-label'); paint(); };
    dots.forEach((d, i) => { d.addEventListener('click', () => show(i)); d.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && i !== at) show(i); }); });
    pb.addEventListener('click', () => { play = !play; paint(); }); near(r, v => { if (v !== on) { on = v; paint(); } }); show(0); });

  /* lightbox */
  const shots = $$('[data-shot]');
  if (shots.length) {
    const d = document.createElement('dialog'); d.className = 'light'; d.setAttribute('aria-label', 'Enlarged interface');
    d.innerHTML = '<div class="light-bar"><p></p><div><button class="btn ghost small" data-p>Previous</button><button class="btn ghost small" data-n>Next</button><button class="btn small" data-x>Close</button></div></div><div class="light-body"></div>';
    document.body.append(d); let at = 0;
    const show = i => { at = (i + shots.length) % shots.length; const im = $('img', shots[at]).cloneNode(); im.loading = 'eager'; im.className = im.width < im.height ? 'tall' : ''; $('.light-body', d).replaceChildren(im); $('p', d).textContent = `${$('figcaption', shots[at]).textContent}, ${at + 1} of ${shots.length}`; };
    shots.forEach((s, i) => $('[data-zoom]', s).addEventListener('click', () => { show(i); d.showModal(); }));
    $('[data-p]', d).onclick = () => show(at - 1); $('[data-n]', d).onclick = () => show(at + 1); $('[data-x]', d).onclick = () => d.close();
    d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
  }

  /* from question to screen: hover, tap or focus a step; plays through once when it comes into view */
  const craft = $('.craft');
  if (craft) {
    const steps = $$('.craft-steps button', craft), say = $('.craft-say', craft); let run;
    const show = i => { craft.dataset.step = i; steps.forEach((s, n) => s.setAttribute('aria-pressed', String(n === i))); say.textContent = steps[i].dataset.say; };
    steps.forEach((s, i) => ['pointerenter', 'focus', 'click'].forEach(n => s.addEventListener(n, () => { clearInterval(run); run = 0; show(i); })));
    if (!calm) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); if (run === 0) return; let i = 0; show(0); run = setInterval(() => { show(++i); if (i === 3) clearInterval(run); }, 1300); }, { threshold: .5 }).observe($('.craft-stage', craft));
  }

  /* contact form */
  const form = $('#contact');
  if (form) {
    const rules = { name: v => v.trim() ? '' : 'Please add your name.', email: v => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Please enter an email address like name@company.com.', message: v => v.trim().length >= 20 ? '' : 'Please write a little more, at least 20 characters.' };
    const check = n => { const f = form.elements[n], m = rules[n](f.value); $(`#${f.id}-e`).textContent = m; f.toggleAttribute('data-bad', !!m); f.setAttribute('aria-invalid', String(!!m)); return !m; };
    Object.keys(rules).forEach(n => { form.elements[n].addEventListener('blur', () => { if (form.elements[n].value) check(n); }); form.elements[n].addEventListener('input', () => { if (form.elements[n].hasAttribute('data-bad')) check(n); }); });
    const msg = $('.form-msg', form), btn = $('button', form), say = (t, k) => { msg.textContent = t; msg.dataset.kind = k; msg.focus(); };
    form.addEventListener('submit', async e => {
      e.preventDefault(); msg.textContent = '';
      const bad = Object.keys(rules).filter(n => !check(n)); if (bad.length) return form.elements[bad[0]].focus();
      const d = Object.fromEntries(new FormData(form)); if (d.company_site) return; delete d.company_site;
      const { endpoint, email } = form.dataset;
      if (!endpoint) {
        location.href = `mailto:${email}?subject=${encodeURIComponent((d.type || 'Hello') + ' from ' + d.name)}&body=${encodeURIComponent(d.message + '\n\n' + d.name + '\n' + d.email)}`;
        return say(`Your email app should open with this message ready to send. If it does not, write to ${email}. Your text is still here.`, 'ok');
      }
      const was = btn.textContent; btn.disabled = true; btn.textContent = 'Sending...';
      try { const r = await fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; form.reset(); say('Thank you, your message has arrived. I will reply by email.', 'ok'); }
      catch { say(`The message could not be sent. Your text is still here, so please try again or write to ${email}.`, 'bad'); }
      finally { btn.disabled = false; btn.textContent = was; }
    });
  }

  /* footer: copy the email, and the time where I am */
  const copy = $('[data-copy]'), said = $('em', copy);
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(copy.dataset.copy); said.textContent = 'Copied'; } catch { getSelection().selectAllChildren($('span', copy)); said.textContent = 'Selected'; } copy.classList.add('done'); clearTimeout(copy.t); copy.t = setTimeout(() => { said.textContent = 'Copy'; copy.classList.remove('done'); }, 2200); });
  const clock = $('[data-clock]'), tick = () => { clock.textContent = `${new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(new Date())} in Chandigarh`; }; tick(); setInterval(tick, 15000);
})();
