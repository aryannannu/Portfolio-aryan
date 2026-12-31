// Molecules: thousands of points that flow from one shape to the next. Plain WebGL, no libraries.
export default function molecules() {
  const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = innerWidth < 760, TAU = Math.PI * 2;
  const css = n => getComputedStyle(root).getPropertyValue(n).trim(), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = v => v * v * (3 - 2 * v);
  const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = c => { probe.clearRect(0, 0, 1, 1); probe.fillStyle = c; probe.fillRect(0, 0, 1, 1); return [...probe.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255); };

  /* ---------- shapes: each returns n points in a box of about -1..1 ---------- */
  const fill = (n, f) => { const o = new Float32Array(n * 3); for (let i = 0; i < n; i++) o.set(f(i, n), i * 3); return o; };
  const R = Math.random, near = s => (R() + R() + R() - 1.5) * s;
  const tangle = n => fill(n, () => {
    const u = R() * TAU, P = 3, Q = 7, at = v => { const r = .62 + .3 * Math.cos(Q * v); return [r * Math.cos(P * v), r * Math.sin(P * v), .42 * Math.sin(Q * v)]; }, c = at(u), a = R() * TAU, w = .055 * Math.sqrt(R());
    return [c[0] + Math.cos(a) * w + near(.012), c[1] + Math.sin(a) * w + near(.012), c[2] + near(.05)];
  });
  const NODES = [[-1.12, 0, 0], [-.56, .52, .25], [-.56, 0, -.25], [-.56, -.52, .1], [0, .27, -.1], [0, -.27, .25], [.56, .52, .1], [.56, 0, .3], [.56, -.52, -.2], [1.12, 0, 0]], LINKS = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [2, 5], [3, 5], [4, 6], [4, 7], [5, 7], [5, 8], [6, 9], [7, 9], [8, 9]];
  const flow = n => fill(n, i => {
    if (i % 100 < 58) { const [x, y, z] = NODES[i % NODES.length], s = .125, e = R() < .5, a = R() * 2 - 1, side = R() < .5 ? 1 : -1; return e ? (R() < .5 ? [x + a * s, y + side * s, z] : [x + side * s, y + a * s, z]) : [x + a * s * .8, y + (R() * 2 - 1) * s * .8, z + near(.03)]; }
    const [a, b] = LINKS[i % LINKS.length].map(k => NODES[k]), t = .17 + R() * .66, k = ease(clamp((t - .17) / .66)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * k + near(.008), a[2] + (b[2] - a[2]) * t];
  });
  // Raster shapes: draw on a small canvas, then scatter points over the painted pixels.
  const raster = (w, h, paint, depth = .03) => n => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.lineCap = g.lineJoin = 'round'; g.fillStyle = g.strokeStyle = '#000'; paint(g, w, h);
    const d = g.getImageData(0, 0, w, h).data, on = []; for (let i = 3; i < d.length; i += 4) if (R() < d[i] / 255) on.push(i >> 2); const s = 2 / Math.max(w, h);
    return fill(n, () => { const p = on[(R() * on.length) | 0] || 0; return [((p % w) + R() - w / 2) * s, (h / 2 - ((p / w) | 0) - R()) * s, near(depth)]; });
  };
  const box = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const screen = raster(480, 320, g => {
    g.lineWidth = 3; box(g, 4, 4, 472, 312, 18); g.stroke(); g.globalAlpha = .8; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(24 + i * 16, 24, 4.5, 0, TAU); g.fill(); }
    g.lineWidth = 2; g.beginPath(); g.moveTo(4, 44); g.lineTo(476, 44); g.moveTo(116, 44); g.lineTo(116, 316); g.stroke(); g.globalAlpha = .45; for (let i = 0; i < 5; i++) { box(g, 22, 66 + i * 30, i === 1 ? 76 : 52 + i * 5, 11, 5); g.fill(); }
    g.globalAlpha = 1; box(g, 138, 66, 170, 20, 8); g.fill(); box(g, 372, 62, 84, 30, 15); g.fill(); g.globalAlpha = .6; [42, 66, 54, 88, 76, 108].forEach((v, i) => { box(g, 142 + i * 26, 232 - v, 16, v, 5); g.fill(); });
    g.globalAlpha = .9; g.lineWidth = 2.5; box(g, 318, 112, 138, 120, 12); g.stroke(); g.globalAlpha = .5; [132, 158, 184, 208].forEach((y, i) => { box(g, 334, y, 104 - i * 16, 9, 4); g.fill(); }); for (let i = 0; i < 2; i++) { box(g, 138, 256 + i * 26, 318, 10, 5); g.fill(); }
  });
  const icon = p => raster(200, 200, g => { g.lineWidth = 13; p(g); });
  const lift = (g, x) => { g.lineWidth = 9; g.strokeRect(x, 16, 102, 168); g.lineWidth = 6; g.strokeRect(x + 13, 46, 32, 134); g.strokeRect(x + 57, 46, 32, 134); g.fillRect(x + 34, 26, 34, 10); };
  const site = g => { g.lineWidth = 9; box(g, 12, 32, 172, 132, 14); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(12, 60); g.lineTo(184, 60); g.stroke(); [28, 42, 56].forEach(x => { g.beginPath(); g.arc(x, 46, 4.5, 0, TAU); g.fill(); }); g.fillRect(30, 80, 58, 13); g.fillRect(30, 104, 40, 9); };
  const SHAPES = {
    tangle: [tangle, 1], flow: [flow, .45], screen: [screen, .22],
    brief: [icon(g => { box(g, 48, 22, 104, 156, 14); g.stroke(); g.lineWidth = 10; [66, 96, 126].forEach((y, i) => { g.beginPath(); g.moveTo(74, y); g.lineTo(i === 2 ? 104 : 126, y); g.stroke(); }); }), .3],
    align: [icon(g => { [72, 128].forEach(x => { g.beginPath(); g.arc(x, 100, 50, 0, TAU); g.stroke(); }); g.beginPath(); g.arc(100, 100, 13, 0, TAU); g.fill(); }), .3],
    review: [icon(g => { g.beginPath(); g.moveTo(16, 100); g.quadraticCurveTo(100, 8, 184, 100); g.quadraticCurveTo(100, 192, 16, 100); g.stroke(); g.beginPath(); g.arc(100, 100, 25, 0, TAU); g.fill(); }), .3],
    handoff: [icon(g => { g.beginPath(); g.moveTo(60, 48); g.lineTo(14, 100); g.lineTo(60, 152); g.moveTo(140, 48); g.lineTo(186, 100); g.lineTo(140, 152); g.moveTo(116, 32); g.lineTo(84, 168); g.stroke(); }), .3],
    iterate: [icon(g => { g.beginPath(); g.arc(100, 100, 66, -.5, 4.9); g.stroke(); g.beginPath(); g.moveTo(84, 14); g.lineTo(114, 36); g.lineTo(88, 62); g.stroke(); }), .3],
    look: [icon(g => { g.lineWidth = 9; g.beginPath(); g.moveTo(8, 100); g.quadraticCurveTo(100, 2, 192, 100); g.quadraticCurveTo(100, 198, 8, 100); g.closePath(); g.stroke(); g.beginPath(); g.arc(100, 100, 33, 0, TAU); g.arc(112, 88, 9, 0, TAU, true); g.fill('evenodd'); }), .3],
    lift: [icon(g => { lift(g, 34); g.beginPath(); g.moveTo(152, 84); g.lineTo(168, 62); g.lineTo(184, 84); g.closePath(); g.moveTo(152, 112); g.lineTo(168, 134); g.lineTo(184, 112); g.closePath(); g.fill(); }), .3],
    liftfix: [icon(g => { lift(g, 14); g.save(); g.translate(158, 118); g.rotate(.35); g.lineWidth = 15; g.beginPath(); g.moveTo(0, -18); g.lineTo(0, 62); g.stroke(); g.lineWidth = 13; g.beginPath(); g.arc(0, -42, 22, -.95, Math.PI + .95); g.stroke(); g.restore(); }), .3],
    ship: [icon(g => { g.lineWidth = 9; g.beginPath(); g.moveTo(10, 122); g.lineTo(190, 122); g.lineTo(168, 164); g.lineTo(34, 164); g.closePath(); g.fill(); [[34, 88], [74, 88], [114, 88], [54, 54], [94, 54]].forEach(([x, y]) => g.strokeRect(x, y, 34, 28)); g.fillRect(160, 66, 16, 54); g.lineWidth = 7; g.beginPath(); g.moveTo(6, 184); for (let x = 6; x <= 194; x += 4) g.lineTo(x, 184 + Math.sin(x / 9) * 5); g.stroke(); }), .3],
    pin: [icon(g => { g.beginPath(); g.moveTo(100, 176); g.bezierCurveTo(20, 96, 40, 18, 100, 18); g.bezierCurveTo(160, 18, 180, 96, 100, 176); g.stroke(); g.beginPath(); g.arc(100, 78, 20, 0, TAU); g.fill(); g.lineWidth = 7; g.beginPath(); g.ellipse(100, 180, 60, 12, 0, 0, TAU); g.stroke(); }), .3],
    plan: [icon(g => { g.lineWidth = 11; g.lineCap = 'butt'; g.beginPath(); g.moveTo(78, 180); g.lineTo(16, 180); g.lineTo(16, 20); g.lineTo(184, 20); g.lineTo(184, 180); g.lineTo(118, 180); g.moveTo(16, 96); g.lineTo(74, 96); g.moveTo(110, 96); g.lineTo(184, 96); g.moveTo(110, 20); g.lineTo(110, 62); g.stroke(); g.lineWidth = 5; g.beginPath(); g.moveTo(118, 180); g.lineTo(118, 140); g.moveTo(78, 180); g.arc(118, 180, 40, Math.PI, 1.5 * Math.PI); g.stroke(); g.strokeRect(34, 38, 40, 34); g.strokeRect(134, 114, 34, 46); }), .3],
    tower: [icon(g => { g.lineWidth = 9; g.strokeRect(38, 18, 74, 164); g.strokeRect(112, 74, 54, 108); for (let y = 0; y < 5; y++) for (let x = 0; x < 2; x++) g.fillRect(54 + x * 26, 36 + y * 28, 15, 15); for (let y = 0; y < 3; y++) g.fillRect(131, 92 + y * 28, 15, 15); g.beginPath(); g.moveTo(12, 184); g.lineTo(188, 184); g.stroke(); }), .3],
    web: [icon(g => { site(g); g.beginPath(); g.moveTo(104, 88); g.lineTo(182, 122); g.lineTo(148, 132); g.lineTo(136, 166); g.closePath(); g.fill(); }), .3],
    webgear: [icon(g => { site(g); g.save(); g.translate(138, 128); g.lineWidth = 13; g.beginPath(); g.arc(0, 0, 25, 0, TAU); g.stroke(); for (let i = 0; i < 8; i++) { g.rotate(TAU / 8); g.fillRect(-7, -43, 14, 15); } g.restore(); }), .3],
    theme: [icon(g => { g.beginPath(); g.arc(100, 100, 74, 0, TAU); g.stroke(); g.beginPath(); g.arc(100, 100, 74, -Math.PI / 2, Math.PI / 2); g.fill(); }), .3],
    home: [icon(g => { g.beginPath(); g.moveTo(16, 100); g.lineTo(100, 26); g.lineTo(184, 100); g.moveTo(38, 88); g.lineTo(38, 176); g.lineTo(162, 176); g.lineTo(162, 88); g.stroke(); g.fillRect(84, 118, 34, 58); }), .3],
    key: [icon(g => { g.beginPath(); g.arc(58, 100, 38, 0, TAU); g.moveTo(96, 100); g.lineTo(188, 100); g.moveTo(150, 100); g.lineTo(150, 136); g.moveTo(180, 100); g.lineTo(180, 128); g.stroke(); }), .3],
    badge: [icon(g => { g.lineWidth = 10; box(g, 40, 36, 120, 148, 16); g.stroke(); g.beginPath(); g.moveTo(84, 36); g.lineTo(84, 14); g.lineTo(116, 14); g.lineTo(116, 36); g.stroke(); g.beginPath(); g.arc(100, 88, 23, 0, TAU); g.fill(); g.beginPath(); g.arc(100, 164, 40, Math.PI, TAU); g.fill(); }), .3],
    org: [icon(g => { g.lineWidth = 9; box(g, 66, 18, 68, 46, 10); g.fill(); [8, 74, 140].forEach(x => { box(g, x, 134, 52, 46, 10); g.stroke(); }); g.beginPath(); g.moveTo(100, 64); g.lineTo(100, 134); g.moveTo(34, 134); g.lineTo(34, 98); g.lineTo(166, 98); g.lineTo(166, 134); g.stroke(); }), .3],
    cart: [icon(g => { g.beginPath(); g.moveTo(12, 34); g.lineTo(42, 34); g.lineTo(68, 130); g.lineTo(158, 130); g.lineTo(184, 60); g.lineTo(50, 60); g.stroke(); [80, 148].forEach(x => { g.beginPath(); g.arc(x, 164, 14, 0, TAU); g.fill(); }); }), .3],
    scale: [icon(g => { g.lineWidth = 10; g.beginPath(); g.moveTo(100, 18); g.lineTo(100, 178); g.moveTo(58, 180); g.lineTo(142, 180); g.moveTo(34, 46); g.lineTo(166, 46); g.moveTo(34, 46); g.lineTo(8, 110); g.moveTo(34, 46); g.lineTo(60, 110); g.moveTo(166, 46); g.lineTo(140, 110); g.moveTo(166, 46); g.lineTo(192, 110); g.stroke(); [34, 166].forEach(x => { g.beginPath(); g.arc(x, 110, 30, 0, Math.PI); g.fill(); }); }), .3],
    nodes: [icon(g => { g.lineWidth = 9; [[8, 24], [8, 130]].forEach(([x, y]) => { box(g, x, y, 60, 46, 12); g.stroke(); }); box(g, 132, 77, 60, 46, 12); g.fill(); g.beginPath(); g.moveTo(68, 47); g.bezierCurveTo(104, 47, 96, 100, 130, 100); g.moveTo(68, 153); g.bezierCurveTo(104, 153, 96, 100, 130, 100); g.stroke(); }), .3],
    gantt: [icon(g => { [[14, 24, 78], [62, 64, 84], [62, 104, 56], [122, 144, 66]].forEach(([x, y, w], i) => { box(g, x, y, w, 26, 9); i % 2 ? g.stroke() : g.fill(); }); }), .3],
    crane: [icon(g => { g.lineWidth = 9; g.beginPath(); g.moveTo(62, 184); g.lineTo(62, 20); g.moveTo(86, 184); g.lineTo(86, 50); g.moveTo(14, 50); g.lineTo(190, 50); g.moveTo(74, 16); g.lineTo(18, 48); g.moveTo(74, 16); g.lineTo(186, 48); g.moveTo(158, 50); g.lineTo(158, 104); g.moveTo(40, 184); g.lineTo(108, 184); g.stroke(); g.lineWidth = 5; for (let y = 70; y < 180; y += 26) { g.beginPath(); g.moveTo(62, y); g.lineTo(86, y + 22); g.stroke(); } g.fillRect(134, 106, 48, 34); g.fillRect(14, 54, 28, 24); }), .3],
    qr: [icon(g => { g.lineWidth = 11; [[18, 18], [124, 18], [18, 124]].forEach(([x, y]) => { g.strokeRect(x, y, 58, 58); g.fillRect(x + 19, y + 19, 20, 20); }); [[104, 104], [134, 118], [164, 104], [118, 150], [150, 146], [172, 172], [104, 176], [100, 20], [100, 54], [20, 98], [54, 98]].forEach(([x, y]) => g.fillRect(x, y, 18, 18)); }), .3],
    ask: [raster(200, 200, g => { g.font = '600 200px "Clash Display",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 100, 108); }), .45], mail: [icon(g => { box(g, 14, 44, 172, 116, 16); g.stroke(); g.beginPath(); g.moveTo(22, 56); g.lineTo(100, 114); g.lineTo(178, 56); g.stroke(); }), .3],
  };

  const VS = `precision highp float;attribute vec3 a,b;attribute vec4 r;uniform float m,t,lid,burst,dpr,scale,yaw,pit,push,rad,loose;uniform vec2 size,at,ptr;uniform vec3 ink,hue[5];uniform float mix5;varying vec4 c;
  void main(){float k=smoothstep(r.x*.5,r.x*.5+.5,m);vec3 p=mix(a,b,k);float w=sin(k*3.14159);
  p+=(vec3(sin(p.y*3.+t*.8+r.y*6.3),cos(p.x*2.6+t*.7+r.x*6.3),sin(p.x*2.+r.y*9.+t))*.34+(r.xyw-.5)*.5)*w;
  p+=vec3(sin(t*1.1+r.y*30.),cos(t*.9+r.x*30.),0.)*(.007+loose*.06);p.y*=lid;p*=1.+burst*(.6+r.y*4.);p+=(r.xyw-.5)*burst*3.;
  float cy=cos(yaw),sy=sin(yaw);p.xz=vec2(cy*p.x+sy*p.z,cy*p.z-sy*p.x);float cx=cos(pit),sx=sin(pit);p.yz=vec2(cx*p.y-sx*p.z,cx*p.z+sx*p.y);
  float f=3.2/max(.3,3.2-p.z);vec2 q=at+vec2(p.x,-p.y)*scale*f;vec2 d=q-ptr;float g=exp(-dot(d,d)/(rad*rad))*push;q+=normalize(d+.001)*g*rad*(.35+r.y*.75);
  gl_Position=vec4(q.x/size.x*2.-1.,1.-q.y/size.y*2.,0.,1.);gl_PointSize=(1.35+r.w*1.5+g*1.2)*f*dpr;
  int h=int(r.z*5./max(mix5,.001));vec3 col=ink;float al=.48+.5*r.w;if(r.z<mix5){al=1.;if(h==0)col=hue[0];else if(h==1)col=hue[1];else if(h==2)col=hue[2];else if(h==3)col=hue[3];else col=hue[4];}
  c=vec4(col,al*clamp(f*.95-.05,.3,1.)*(1.-clamp(burst*.55,0.,.9)));}`;
  const FS = 'precision mediump float;varying vec4 c;void main(){float d=length(gl_PointCoord-.5);float a=c.a*smoothstep(.5,.32,d);if(a<.02)discard;gl_FragColor=vec4(c.rgb*a,a);}';

  class Field {
    constructor(cv, names, o = {}) {
      this.cv = cv; this.o = o; this.n = o.n || (small ? 5200 : 12000); this.p = this.goal = 0; this.burst = 0; this.push = 0; this.over = false; this.x = this.y = -9999; this.seen = true;
      const gl = this.gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true }); if (!gl) return;
      const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = this.pr = gl.createProgram();
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('Molecules are off:', gl.getProgramInfoLog(pr)); this.gl = null; return; }
      gl.useProgram(pr); this.u = {}; for (const k of ['m', 't', 'lid', 'burst', 'dpr', 'scale', 'yaw', 'pit', 'push', 'rad', 'loose', 'size', 'at', 'ptr', 'ink', 'hue', 'mix5']) this.u[k] = gl.getUniformLocation(pr, k);
      this.L = ['a', 'b', 'r'].map(k => { const l = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(l); return l; });
      const buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
      this.shapes = names.map(s => { const [make, spin] = typeof s === 'string' ? SHAPES[s] : s; return { buf: buf(make(this.n)), spin }; });
      const r = new Float32Array(this.n * 4).map(() => R()); gl.bindBuffer(gl.ARRAY_BUFFER, buf(r)); gl.vertexAttribPointer(this.L[2], 4, gl.FLOAT, false, 0, 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      this.colours(); this.fit(); new ResizeObserver(() => { this.fit(); this.kick(); }).observe(cv);
      new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; this.kick(); }).observe(cv);
      const zone = o.zone || cv; zone.addEventListener('pointermove', e => { const b = cv.getBoundingClientRect(); this.x = e.clientX - b.left; this.y = e.clientY - b.top; this.over = true; this.kick(); }); zone.addEventListener('pointerleave', () => { this.over = false; }); zone.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') this.over = false; }); zone.addEventListener('pointercancel', () => { this.over = false; });
      Field.all.push(this); this.kick();
    }
    colours() { this.ink = rgb(getComputedStyle(this.cv).color); this.hue = Array(5).fill(rgb(getComputedStyle(this.cv).getPropertyValue('--spark').trim())).flat(); }
    fit() { const d = this.d = Math.min(devicePixelRatio || 1, 2); this.w = this.cv.clientWidth; this.h = this.cv.clientHeight; this.cv.width = this.w * d; this.cv.height = this.h * d; this.gl.viewport(0, 0, this.cv.width, this.cv.height); }
    pair(i, j) { const gl = this.gl; [i, j].forEach((k, x) => { gl.bindBuffer(gl.ARRAY_BUFFER, this.shapes[k].buf); gl.vertexAttribPointer(this.L[x], 3, gl.FLOAT, false, 0, 0); }); }
    kick() { if (this.gl && !this.raf) this.raf = requestAnimationFrame(t => this.frame(t)); }
    go(i) { const at = Math.round(this.p); if (this.m === undefined) { this.from = at; this.to = i; this.m = 0; } else if (i !== this.to) { if (this.m > .5) { this.from = this.to; } this.to = i; this.m = 0; } this.kick(); }
    draw(ms) {
      const gl = this.gl, u = this.u, t = ms / 1000, l = this.o.layout?.(this) || { x: this.w / 2, y: this.h / 2, s: Math.min(this.w, this.h) * .42 }; let i, j, m;
      if (this.m !== undefined) { i = this.from; j = this.to; m = this.m; } else { i = Math.min(this.shapes.length - 1, Math.floor(this.p)); j = Math.min(this.shapes.length - 1, i + 1); m = this.p - i; }
      this.pair(i, j); const e = ease(m), spin = this.shapes[i].spin * (1 - e) + this.shapes[j].spin * e, full = Math.max(0, (spin - .45) / .55);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.m, m); gl.uniform1f(u.t, t); gl.uniform1f(u.lid, this.lid ?? 1); gl.uniform1f(u.burst, this.burst); gl.uniform1f(u.loose, this.o.loose || 0); gl.uniform1f(u.dpr, this.d); gl.uniform1f(u.scale, l.s); gl.uniform1f(u.push, this.push); gl.uniform1f(u.rad, this.o.reach || (small ? 60 : 95));
      gl.uniform1f(u.yaw, Math.sin(t * .45) * spin * .8 * (1 - full) + full * Math.sin(t * .22) * 1.3); gl.uniform1f(u.pit, Math.cos(t * .37) * spin * .35);
      gl.uniform2f(u.size, this.w, this.h); gl.uniform2f(u.at, l.x, l.y); gl.uniform2f(u.ptr, this.x, this.y); gl.uniform3fv(u.ink, this.ink); gl.uniform3fv(u.hue, this.hue); gl.uniform1f(u.mix5, this.o.mono ? 0 : .24); gl.drawArrays(gl.POINTS, 0, this.n);
    }
    frame(ms) {
      this.raf = 0; if (this.dead) return; this.o.tick?.(this, ms); const d = Math.min(50, ms - (this.last || ms)); this.last = ms;
      this.push += ((this.over && !calm ? 1 : 0) - this.push) * .09; if (this.m !== undefined && !this.o.steer) this.m = Math.min(1, this.m + d / (calm ? 1 : 1100));
      this.draw(calm ? 2000 : ms); if (this.seen && (this.o.top || !root.classList.contains('splashing')) && !document.hidden && !(calm && (this.m === undefined || this.m === 1))) this.kick();
    }
    end() { this.dead = true; Field.all.splice(Field.all.indexOf(this), 1); this.gl?.getExtension('WEBGL_lose_context')?.loseContext(); }
  }
  Field.all = [];
  window.moleculesPaint = () => Field.all.forEach(f => { f.colours(); f.draw(performance.now()); });
  document.addEventListener('visibilitychange', () => Field.all.forEach(f => f.kick()));

  /* ---------- hero: three shapes over two extra screens of scrolling ---------- */
  function hero() {
    const el = document.querySelector('.hero'); if (!el) return; const says = [...el.querySelectorAll('.say')], bar = el.querySelector('.hero-bar i');
    let q = 0, turn = 0, was = 0, open = 0; const f = new Field(el.querySelector('canvas'), ['tangle', 'flow', 'screen', 'look', 'mail'], { n: small ? 7000 : 17000, zone: el, steer: true, layout: ({ w, h, p }) => w > 900 || w > h * 1.3 ? { x: w * .73, y: h * .54, s: Math.min(h * .4, w * .22) * (1 - .2 * Math.max(0, 1 - Math.abs(p - 1))) } : { x: w / 2, y: h * .33, s: Math.min(w * .39, h * .23) * (1 - .2 * Math.max(0, 1 - Math.abs(p - 1))) },
      tick: (f, ms) => { const to = calm ? 0 : clamp((q - .06) / .36) + clamp((q - .54) / .34); const d = Math.min(50, ms - (was || ms)) / 1000, base = Math.round(f.p); was = ms;
        // a hovered button borrows the molecules: they settle, take its shape, and go back when it is left
        if (f.m === undefined) { if (turn && Math.abs(f.p - base) < .012) { f.p = base; f.from = base; f.to = turn; f.m = 0; } else f.p += ((turn ? base : to) - f.p) * .14; }
        if (f.m !== undefined) { const want = turn || base, on = want === f.to || (want !== f.from && f.m > .5); f.m = clamp(f.m + (on ? d : -d) / .75);
          if (f.m === 1 && want !== f.to) { f.from = f.to; f.to = want; f.m = 0; } else if (f.m === 0 && want !== f.to) { if (want === f.from) { if (!turn) f.m = undefined; } else f.to = want; } else if (f.m === 1 && !turn) f.m = undefined; }
        const eye = f.m === 1 && f.to === 3; open = eye ? open + d : 0; const b = (open + .9) % 2.4; f.lid = eye && open > .5 && b < .26 ? 1 - .93 * Math.sin(b / .26 * Math.PI) : 1; f.burst += ((q > .985 ? clamp((-el.getBoundingClientRect().bottom + innerHeight) / innerHeight) * 1.4 : 0) - f.burst) * .15; } });
    if (!f.gl || calm) { el.classList.add('still'); return; }
    el.querySelectorAll('[data-turn]').forEach(a => { const n = a.dataset.turn === 'look' ? 3 : 4, off = () => { if (turn === n) turn = 0; }; a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') turn = n; }); a.addEventListener('pointerleave', off); a.addEventListener('focus', () => { if (a.matches(':focus-visible')) turn = n; }); a.addEventListener('blur', off); });
    const read = () => { const b = el.getBoundingClientRect(); q = clamp(-b.top / Math.max(1, b.height - innerHeight)); bar.style.transform = `scaleX(${q})`; const at = q < .26 ? 0 : q < .72 ? 1 : 2; says.forEach((s, i) => s.classList.toggle('on', i === at)); f.kick(); };
    addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); read();
  }

  /* ---------- inline fields: <canvas data-mol="a,b,c"> ---------- */
  function inline() {
    document.querySelectorAll('canvas[data-mol]').forEach(cv => {
      const names = cv.dataset.mol.split(','), zone = cv.closest('[data-mol-zone]') || cv; let made;
      new IntersectionObserver(([e], ob) => { if (!e.isIntersecting || made) return; made = true; ob.disconnect();
        const scroll = 'molScroll' in cv.dataset, f = new Field(cv, names, { n: small ? 3600 : 7000, zone, mono: 'mono' in cv.dataset, layout: ({ w, h }) => ({ x: w / 2, y: h / 2, s: Math.min(h * (scroll ? .56 : .46), w * (cv.dataset.molScroll === 'rest' ? .32 : scroll ? .36 : .46)) }), tick: scroll && !calm ? f => { const b = cv.getBoundingClientRect(); const late = cv.dataset.molScroll === 'rest', q = clamp((innerHeight * (late ? .48 : .85) - b.top) / (innerHeight * (late ? .46 : .75))) * (names.length - 1), k = Math.floor(q); // "rest": each shape holds still for a moment
          f.p += ((late ? k + ease(clamp((q - k - .25) / .5)) : q) - f.p) * .12; } : null });
        if (!f.gl) return cv.remove(); if ('cycle' in cv.dataset && !calm) { let k = 0; setInterval(() => { if (f.seen && !document.hidden) f.go(++k % names.length); }, 3600); }
        if (scroll) { if (calm) f.p = names.length - 1; return; }
        const spots = [...zone.querySelectorAll('[data-shape]')], pick = s => { spots.forEach(x => x.classList.toggle('on', x === s)); f.go(names.indexOf(s.dataset.shape)); };
        let auto = 0, held = false; spots.forEach(s => { ['pointerenter', 'focusin', 'click'].forEach(k => s.addEventListener(k, () => { held = true; pick(s); })); if ('rest' in zone.dataset) s.addEventListener('pointerleave', () => { spots.forEach(x => x.classList.remove('on')); f.go(0); }); });
        if (!('rest' in zone.dataset) && spots.length) { pick(spots[0]); if (!calm) setInterval(() => { if (!held && f.seen && !document.hidden) pick(spots[++auto % spots.length]); }, 2600); }
      }, { rootMargin: '200px' }).observe(cv);
    });
  }

  /* ---------- the menu: one shape for each page ---------- */
  window.moleculePoints = (name, n) => SHAPES[name][0](n);
  window.menuShapes = (cv, names) => { let k = 0, t0 = 0; const f = new Field(cv, names, { n: small ? 4200 : 9000, zone: cv.closest('dialog'), layout: ({ w, h }) => ({ x: w / 2, y: h / 2, s: Math.min(w, h) * .44 }), tick: (f, ms) => { t0 ||= ms; f.burst = calm ? 0 : 1.5 * (1 - clamp((ms - t0) / 900)) ** 3; } }); return f.gl ? { go: i => f.go(i), next: () => f.go(k = (k + 1) % names.length), enter: () => { t0 = 0; f.fit(); f.colours(); f.kick(); } } : null; };

  /* ---------- footer: the name in molecules, which turns into the name of whichever page you point at ---------- */
  function foot() {
    const el = document.getElementById('foot'), box = el?.querySelector('.foot-word'); if (!box) return; const links = [...el.querySelectorAll('[data-word]')];
    new IntersectionObserver(([e], ob) => { if (!e.isIntersecting) return; ob.disconnect();
      const two = innerWidth < 760, W = 1400, lines = two ? ['Aryan', 'Choudhary'] : ['Aryan Choudhary'], m = document.createElement('canvas').getContext('2d'); m.font = '600 100px "Clash Display"'; m.letterSpacing = '-3px';
      const px = 100 * (W - 16) / Math.max(...lines.map(t => m.measureText(t).width)), H = Math.ceil(px * (two ? 1.95 : 1.12));
      const word = ls => [raster(W, H, g => { g.font = `600 ${px}px "Clash Display"`; g.letterSpacing = -px * .03 + 'px'; g.textBaseline = 'alphabetic'; g.textAlign = 'center'; ls.forEach((t, i) => g.fillText(t, W / 2, px * (.84 + i * .88 + (two && ls.length < 2 ? .44 : 0)))); }, .012), 0];
      let want = 0, was = 0, hit = calm ? 0 : .9;
      const f = new Field(el.querySelector('canvas'), [word(lines), ...links.map(a => word([a.dataset.word]))], { n: small ? 9000 : innerWidth > 1300 ? 46000 : 26000, zone: el, steer: true, loose: -.085, reach: small ? 60 : 120,
        layout: f => { const a = f.cv.getBoundingClientRect(), b = box.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2, s: b.width / 2 }; },
        tick: (f, ms) => { const d = Math.min(50, ms - (was || ms)) / 1000; was = ms; hit = Math.max(0, hit - d * (hit * 2.4 + .05)); f.burst = hit;
          const on = want === f.to || (want !== f.from && f.m > .5); f.m = calm ? 1 : clamp(f.m + (on ? d : -d) / .8); if (calm) f.from = f.to = want; else if (f.m === 1 && want !== f.to) { f.from = f.to; f.to = want; f.m = 0; } else if (f.m === 0 && want !== f.to) f.to = want; } });
      if (!f.gl) return; f.from = f.to = 0; f.m = 1; el.classList.add('live'); box.style.aspectRatio = `${W}/${H}`; f.fit(); f.kick();
      links.forEach((a, i) => { const go = () => { want = i + 1; f.kick(); }, back = () => { if (want === i + 1) want = 0; f.kick(); }; a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') go(); }); a.addEventListener('pointerleave', back); a.addEventListener('focus', go); a.addEventListener('blur', back); });
      box.addEventListener('click', () => { if (!calm) hit = .55; f.kick(); });
    }, { rootMargin: '120px' }).observe(el);
  }

  /* ---------- opening a project: its industry takes shape on the cover before the page opens ---------- */
  (() => {
    const v = document.getElementById('veil'); if (calm || !v.dataset.shape || !root.classList.contains('entering')) return; let t0 = 0;
    const f = new Field(v.querySelector('canvas'), [v.dataset.shape], { n: small ? 5000 : 10000, top: true, loose: -.05, tick: (f, ms) => { t0 ||= ms; f.burst = 1.5 * (1 - clamp((ms - t0) / 760)) ** 3; if (!root.classList.contains('entering') && !root.classList.contains('opening')) { f.end(); f.cv.remove(); } } });
    if (!f.gl) f.cv.remove();
  })();

  /* ---------- the iris: a lime band that runs outwards and opens or closes a full-screen cover ---------- */
  window.iris = (el, { x = innerWidth / 2, y = innerHeight / 2, open = true, ms = 760, band = .07, each, then }) => {
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 4, io = t => t < .5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2, t0 = performance.now(), lime = css('--yellow'), bg = css('--bg');
    let over = false; const finish = () => { if (over) return; over = true; then?.(); };
    const step = now => { const t = clamp((now - t0) / ms), d = far * io(clamp(t / (1 - band))), h = far * io(clamp((t - band) / (1 - band)));
      el.style.background = `radial-gradient(circle at ${x}px ${y}px,${open ? 'transparent' : bg} ${h}px,${lime} ${h + .7}px,${lime} ${d}px,${open ? bg : 'transparent'} ${d + .7}px)`; each?.(d);
      if (t < 1) requestAnimationFrame(step); else finish(); };
    requestAnimationFrame(step); setTimeout(finish, ms + 500);
  };

  /* ---------- opening screen: scattered, then tangled, then one clear ring that opens onto the page ---------- */
  function splash(done) {
    const el = document.getElementById('splash'); if (!el || !root.classList.contains('splashing')) return done();
    clearTimeout(window.__splash); done(); const RING = .74, num = el.querySelector('output'), bar = el.querySelector('progress'); let over = false, t0 = 0, d = 0;
    const f = new Field(el.querySelector('canvas'), ['tangle', [n => fill(n, () => { const a = R() * TAU, r = RING + near(.016); return [Math.cos(a) * r, Math.sin(a) * r, 0]; }), 0]], { n: small ? 5200 : 12000, zone: el, top: true,
      layout: ({ w, h }) => ({ x: w / 2, y: h / 2, s: Math.max(Math.min(w * .44, h * .36), d / RING) }),
      tick: (f, ms) => { t0 ||= ms; const e = ms - t0, pct = Math.round(100 * ease(clamp(e / 2300))); f.burst = 1.7 * (1 - clamp(e / 1100)) ** 3; f.p = ease(clamp((e - 1150) / 1150)); if (!over) { num.textContent = pct; bar.value = pct; } if (e > 2480) finish(); } });
    const finish = () => { if (over) return; over = true; try { sessionStorage.setItem('seen', '1'); } catch {} el.classList.add('out'); root.classList.remove('splashing'); Field.all.forEach(x => x.kick()); iris(el, { ms: 1050, band: .16, each: v => { d = v; }, then: () => { f.end(); el.remove(); } }); };
    el.addEventListener('click', finish); addEventListener('keydown', e => { if (e.key === 'Escape') finish(); });
    setTimeout(finish, 4200); if (!f.gl) finish();
  }
  const font = Promise.race([document.fonts.load('600 100px "Clash Display"'), new Promise(r => setTimeout(r, 900))]);
  font.then(() => { let ran = false; const rest = () => { if (ran) return; ran = true; hero(); inline(); foot(); }; splash(rest); });
}
