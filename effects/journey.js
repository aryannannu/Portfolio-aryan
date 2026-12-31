// After the hero: a flight through gates made of molecules. Three facts pass on the way,
// and the last gate opens onto the selected work. Without WebGL 2, or with reduced motion, it stays plain text.
export default function journey() {
  const el = document.querySelector('[data-journey]'); if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const $ = s => el.querySelector(s), cv = $('canvas'), start = $('.jr-start'), stops = [...el.querySelectorAll('.jr-stop')], land = $('.jr-land'), words = $('.jr-land .wrap'), pin = $('.jr-pin'), small = innerWidth < 760;
  const gl = cv.getContext('webgl2', { alpha: true, antialias: false }); if (!gl) return;
  const VS = `#version 300 es
  precision highp float;in vec4 a;in vec4 r;uniform vec2 size,bend,hole;uniform float cam,t,burst,rush,square,dpr,dim;out float al,hue;
  const float D=9.;
  void main(){float z=mod(a.y-cam+(r.x-.5)*rush,D)+.12,c=cos(a.x),s=sin(a.x);
    float k=pow(pow(abs(c),7.)+pow(abs(s),7.),-1./7.);vec2 d=vec2(c,s)*mix(1.,k*.86,square)*a.z;
    vec2 reach=vec2(min(size.x*.56,size.y*.92),size.y*.56);if(size.x<size.y)reach=vec2(size.x*.62,size.y*.44);
    d*=1.+burst*(r.y*3.-.6);d+=vec2(sin(t*.9+r.z*40.),cos(t*.8+r.w*40.))*.012;
    float far=z/D;vec2 q=size*.5+d*reach*1.25/z+bend*size*.2*far*far*2.;
    float inside=length((q-size*.5)/hole);
    al=smoothstep(D,D*.45,z)*smoothstep(.12,.6,z)*(.6+.4*r.w)*mix(1.,smoothstep(.75,1.25,inside),dim);hue=step(.68,r.z);
    gl_Position=vec4(q.x/size.x*2.-1.,1.-q.y/size.y*2.,0.,1.);gl_PointSize=clamp((2.+r.w*3.)/sqrt(z),1.3,8.)*dpr;}`;
  const FS = `#version 300 es
  precision highp float;in float al,hue;uniform vec3 ink,spark;out vec4 o;
  void main(){float a=smoothstep(.5,.34,length(gl_PointCoord-.5))*al;if(a<.01)discard;o=vec4(mix(ink,spark,hue)*a,a);}`;
  const pr = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(pr, x); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('Journey is off:', gl.getProgramInfoLog(pr)); return; } gl.useProgram(pr);
  const U = {}; for (const k of ['size', 'bend', 'hole', 'cam', 't', 'burst', 'rush', 'square', 'dpr', 'dim', 'ink', 'spark']) U[k] = gl.getUniformLocation(pr, k);
  /* nine gates, one unit apart, plus loose molecules along the way */
  const N = small ? 16000 : 60000, a = new Float32Array(N * 4), r = new Float32Array(N * 4).map(Math.random), near = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
  for (let i = 0; i < N; i++) { const loose = i % 7 === 0; a.set([Math.random() * 6.2832, loose ? Math.random() * 9 : i % 9 + near() * .07, loose ? .8 + Math.random() * .9 : 1 + near() * .06, 0], i * 4); }
  for (const [name, d] of [['a', a], ['r', r]]) { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 0, 0); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); el.classList.add('live');

  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v)), smooth = v => { v = clamp(v); return v * v * (3 - 2 * v); }, probe = document.createElement('i'); probe.hidden = true; pin.append(probe);
  const rgb = c => { probe.style.color = c; return getComputedStyle(probe).color.match(/[\d.]+/g).slice(0, 3).map(v => v / 255); };
  let W, H, D, q = 0, enter = 0, eased = 0, vel = 0, raf = 0, last = 0, seen = false, n = 0, bx = 0, by = 0, tx = 0, ty = 0, ride = 0;
  const fit = () => { D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; gl.viewport(0, 0, cv.width, cv.height); };
  const read = () => { const b = el.getBoundingClientRect(); q = clamp(-b.top / Math.max(1, b.height - innerHeight)); enter = clamp(1 - b.top / innerHeight); kick(); };
  /* words come from far away, hold still long enough to be read, then pass the visitor */
  const place = (e, u) => { const on = u > -1 && u < 1, s = u < -.45 ? .42 + .56 * smooth((u + 1) / .55) : u < .45 ? .98 + (u + .45) * .09 : 1.06 + 2.2 * ((u - .45) / .55) ** 2; e.style.visibility = on ? 'visible' : 'hidden'; if (!on) return; e.style.scale = s; e.style.opacity = u < 0 ? smooth((u + 1) / .5) : 1 - smooth((u - .5) / .42); };
  const paint = () => { place(start, eased < .1 ? 0 : (eased - .1) / .15); stops.forEach((s, i) => place(s, (eased - .34 - i * .165) / .086)); const o = smooth((eased - .76) / .15); land.style.clipPath = `circle(${(o * o * Math.hypot(W, H) * .52).toFixed(1)}px at 50% 50%)`; land.style.visibility = o > 0 ? 'visible' : 'hidden'; const w = smooth((o - .6) / .3); words.style.opacity = w; words.style.translate = `0 ${(1 - w) * 40}px`; };
  const kick = () => { if (!raf && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
  function frame(ms) { raf = 0; const dt = Math.min(50, ms - (last || ms - 16)) / 1000; last = ms; const was = eased; eased += (q - eased) * Math.min(1, dt * 9); if (Math.abs(q - eased) < .0002) eased = q; vel += (Math.abs(eased - was) / dt - vel) * Math.min(1, dt * 6);
    bx += (tx + Math.sin(ms / 2600) * .35 - bx) * Math.min(1, dt * 3); by += (ty + Math.cos(ms / 3100) * .3 - by) * Math.min(1, dt * 3); if (n++ % 24 === 0) { const c = getComputedStyle(pin); gl.uniform3fv(U.ink, rgb(c.color)); gl.uniform3fv(U.spark, rgb(c.getPropertyValue('--spark').trim())); }
    paint(); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(U.size, W, H); gl.uniform2f(U.bend, bx, by); gl.uniform2f(U.hole, Math.min(W * .47, 660), Math.min(H * .3, 270)); gl.uniform1f(U.cam, eased * 11 + ms / 9000 % 9); gl.uniform1f(U.t, ms / 1000 % 1000); gl.uniform1f(U.burst, (1 - smooth((enter - .25) / .75)) * 1.1); gl.uniform1f(U.rush, Math.min(1.6, vel * 4)); gl.uniform1f(U.square, smooth((eased - .2) / .5)); gl.uniform1f(U.dpr, D); gl.uniform1f(U.dim, .78);
    gl.drawArrays(gl.POINTS, 0, N); if (seen && !document.hidden) raf = requestAnimationFrame(frame); }

  /* the button drives the whole way; any scroll, touch or key hands the wheel back */
  const stop = () => { cancelAnimationFrame(ride); ride = 0; };
  $('.jr-go').addEventListener('click', () => { stop(); const from = scrollY, to = from + el.getBoundingClientRect().bottom - innerHeight, t0 = performance.now(), ms = 7500; const go = now => { const k = clamp((now - t0) / ms), c = .12, e = k < c ? k * k / (2 * c * (1 - c)) : k > 1 - c ? 1 - (1 - k) ** 2 / (2 * c * (1 - c)) : (k - c / 2) / (1 - c); scrollTo({ top: from + (to - from) * e, behavior: 'instant' }); ride = k < 1 ? requestAnimationFrame(go) : 0; }; ride = requestAnimationFrame(go); });
  for (const k of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(k, stop, { passive: true });
  pin.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = (e.clientX / innerWidth - .5) * 2.2; ty = (e.clientY / innerHeight - .5) * 2; }); pin.addEventListener('pointerleave', () => { tx = ty = 0; });
  fit(); new ResizeObserver(() => { fit(); read(); }).observe(pin); addEventListener('scroll', read, { passive: true }); document.addEventListener('visibilitychange', kick); new IntersectionObserver(([v]) => { seen = v.isIntersecting; if (seen) read(); }).observe(pin); read(); eased = q; paint();
}
