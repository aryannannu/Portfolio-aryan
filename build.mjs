// Zero-dependency generator: node build.mjs  ->  ./site (plain static HTML)
import { mkdirSync, writeFileSync, copyFileSync, cpSync, rmSync, existsSync } from 'node:fs';
import cfg from './src/config.mjs';
import psquare from './src/cases.mjs';
import platforms from './src/platforms.mjs';
import { trades, icon, rider } from './src/trades.mjs';
import { tools } from './src/tools.mjs';

const cases = [...psquare, ...platforms];
const out = new URL('./site/', import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(new URL('work/', out), { recursive: true });
cpSync(new URL('./assets/', import.meta.url), new URL('assets/', out), { recursive: true });
for (const f of ['styles.css', 'app.js', 'molecules.js', 'play.js', 'process.js', 'lift.js', 'journey.js']) copyFileSync(new URL(`./src/${f}`, import.meta.url), new URL(`assets/${f}`, out));

const arrow = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const plus = '<svg class="plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const mail = `mailto:${cfg.email}`, tel = `tel:${cfg.phone.replace(/\s/g, '')}`;
const nav = [['work.html', 'Work'], ['approach.html', 'My process'], ['about.html', 'About'], ['contact.html', 'Contact']];
// every resume link downloads this file
const cv = b => `href="${b}${cfg.resumePdf}" download="Aryan-Choudhary-resume.pdf"`;
const esc = s => s.replace(/&(?!\w+;)/g, '&amp;');

/* short names shown while one page changes to another */
const names = { 'index.html': 'Home', 'work.html': 'Work', 'approach.html': 'My process', 'about.html': 'About', 'contact.html': 'Contact', 'sline-sales.html': 'Sline Sales', 'sline-services.html': 'Sline Services', 'arcgrow.html': 'ArcGrow', 'psquare-website.html': 'Psquare', 'sline-tech.html': 'Sline Tech', 'enterprise-hr.html': 'HR management', 'procurement.html': 'Procurement', 'real-estate.html': 'Real estate', 'workflow-automation.html': 'Workflow automation', 'construction-erp.html': 'Construction ERP' };
function page(file, { title, desc, body, active, scripts = '', cls = '', trade }) {
  const b = file.includes('/') ? '../' : '';
  const link = ([h, t]) => `<a href="${b}${h}"${active === h ? ' aria-current="page"' : ''}>${esc(t)}</a>`;
  const linkedin = cfg.linkedin ? `<a href="${cfg.linkedin}" target="_blank" rel="noopener">LinkedIn (opens in a new tab)</a>` : '<span>LinkedIn, coming soon</span>';
  const og = cfg.siteUrl ? `<link rel="canonical" href="${cfg.siteUrl}/${file}"><meta property="og:url" content="${cfg.siteUrl}/${file}"><meta property="og:image" content="${cfg.siteUrl}/assets/og.png">` : '';
  const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${desc}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${og}
<meta name="theme-color" content="#0a0a0b">
<script>(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');try{if(sessionStorage.getItem('nav')){sessionStorage.removeItem('nav');var r=document.documentElement.classList;r.add('entering');window.__veil=setTimeout(function(){r.remove('entering')},4000)}}catch(e){}${cls === 'home' ? "; try{if(!sessionStorage.getItem('seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var c=document.documentElement.classList;c.remove('entering');c.add('splashing');window.__splash=setTimeout(function(){c.remove('splashing')},5000)}}catch(e){}" : ''}})()</script>
<link rel="icon" href="${b}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${b}assets/fonts/clash-display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${b}assets/styles.css">
</head>
<body class="${cls}">
<div id="veil" aria-hidden="true" data-names='${JSON.stringify(names)}'${trade ? ` data-shape="${trade.shapes[0]}"` : ''}>${trade ? '<canvas></canvas>' : ''}<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" pathLength="60"/></svg><b>${names[file.split('/').pop()] || ''}</b>${trade ? `<span>${trade.label}</span>` : ''}</div>
<a class="skip" href="#main">Skip to content</a>
<header class="head"><div class="wrap head-in">
  <a class="mark" href="${b}index.html"><b>Aryan Choudhary</b></a>
  <nav class="nav" aria-label="Main">${nav.map(link).join('')}</nav>
  <div class="head-act">
    <button class="icon cord" data-theme-toggle type="button" aria-label="Switch theme"><svg viewBox="0 0 24 24" aria-hidden="true"><mask id="mo"><rect width="24" height="24" fill="#fff" stroke="none"/><circle class="bite" cx="17" cy="8" r="6.500" fill="#000" stroke="none"/></mask><circle class="sun" cx="12" cy="12" r="6" mask="url(#mo)"/><g class="rays"><path d="M12 1.500v2M12 20.500v2M1.500 12h2M20.500 12h2M4.600 4.600 6 6M18 18l1.400 1.400M4.600 19.400 6 18M18 6l1.400-1.400"/></g></svg><i class="string" aria-hidden="true"></i></button>
    <a class="btn small" ${cv(b)}>Resume<span class="vh">, download PDF</span></a>
    <button class="icon burger" data-menu-open type="button" aria-label="Open menu" aria-haspopup="dialog"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M4 15h16"/></svg></button>
  </div>
</div></header>
<dialog class="menu" id="menu" aria-label="Menu"><canvas class="menu-mol" aria-hidden="true"></canvas><div class="menu-top"><b>Menu</b><button class="icon" data-close type="button" aria-label="Close menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
<nav aria-label="Mobile">${[['index.html', 'Home', 'home'], ...nav.map((n, i) => [...n, ['screen', 'flow', 'badge', 'mail'][i]]), ['', 'Resume', 'brief']].map(([h, t, s], i) => `<a ${h ? `href="${b}${h}"` : cv(b)} data-shape="${s}" style="--i:${i}"${active === h ? ' aria-current="page"' : ''}><span>${esc(t)}</span></a>`).join('')}</nav><div class="menu-end"><a href="${mail}">${cfg.email}</a><a href="${tel}">${cfg.phone}</a></div></dialog>
<main id="main">
${body(b)}
</main>
<footer class="foot" id="foot"><canvas aria-hidden="true"></canvas><div class="wrap">
  <nav class="foot-nav" aria-label="Footer">${[['work.html', 'Work'], ['approach.html', 'My process'], ['about.html', 'About'], ['resume', 'Resume'], ['contact.html', 'Contact']].map(([h, t]) => `<a ${h === 'resume' ? cv(b) : `href="${b}${h}"`} data-word="${esc(t)}"${active === h ? ' aria-current="page"' : ''}>${esc(t)}</a>`).join('')}</nav>
  <p class="foot-word"><span>Aryan</span> <span>Choudhary</span></p>
  <div class="foot-row"><button type="button" class="foot-copy" data-copy="${cfg.email}"><span>${cfg.email}</span><em aria-live="polite">Copy</em></button><a href="${tel}">${cfg.phone}</a>${cfg.linkedin ? `<a href="${cfg.linkedin}" target="_blank" rel="noopener">LinkedIn</a>` : ''}<span data-clock>Chandigarh, India</span><span>&copy; 2026 Aryan Choudhary</span></div>
</div></footer>
${active === 'index.html' ? rail + '\n' : ''}<button class="to-top" type="button" data-top aria-label="Back to top"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="26"/><circle class="done" cx="28" cy="28" r="26" pathLength="1"/><path d="M28 37V19M20 27l8-8 8 8"/></svg></button>
<script src="${b}assets/molecules.js" defer></script>${scripts.replaceAll('@/', b)}<script src="${b}assets/app.js" defer></script>
</body></html>`;
  writeFileSync(new URL(file, out), html);
}

/* ---------- shared pieces ---------- */
const img = (c, b, f, alt = '', x = '') => { const phone = /^(mobile|client|technician)-/.test(f); return `<img src="${b}assets/work/${c.dir}/${f}.${c.ext || 'jpg'}" alt="${alt.replace(/"/g, '&quot;')}" width="${phone ? 646 : 1568}" height="${phone ? 1400 : c.dir.includes('website') ? 784 : 980}" loading="lazy" decoding="async"${x}>`; };
// Videos: put <slug>.mp4 in assets/video for the project page, and <slug>-cover.mp4 for its cards (the first is used for both if there is no cover file).
const film = (...names) => names.flatMap(n => [n + '.mp4', n + '.webm']).find(f => existsSync(new URL(`./assets/video/${f}`, import.meta.url)));
const screens = c => [...new Map([c.hero, ...c.sections.flatMap(x => x.shots || [])].map(s => [s[0], s])).values()];
/* short label for a screen: the part of its caption before a colon or comma */
const brief = t => { const s = t.split(/[:,]/)[0].replace(/^(The|A) /, ''); return s[0].toUpperCase() + s.slice(1); };
const label = (c, i) => c.stops?.[i] || brief(deck(c)[i][1]);
const isFilm = c => film(c.slug + '-cover', c.slug);
const deck = c => { const all = screens(c), first = all.find(s => s[0] === c.cover[0]) || c.hero; return [first, ...all.filter(s => s !== first)].slice(0, 4); };
const pic = (c, b) => { const v = isFilm(c), d = deck(c);
  return `<div class="pic f-${c.field}${c.cover[1] ? ' duo' : ''}${trades[c.slug].rider === 'lift' || c.slug === 'construction-erp' ? ' upward' : ''}"><div class="pic-main">${v ? `<video src="${b}assets/video/${v}" poster="${b}assets/work/${c.dir}/${c.cover[0]}.${c.ext || 'jpg'}" muted loop playsinline preload="none" tabindex="-1"></video>` : d.map(([f], i) => img(c, b, f, '', i ? '' : ' class="on"')).join('')}</div>${c.cover[1] ? img(c, b, c.cover[1], '', ' class="pic-phone"') : ''}</div>`; };
const by = c => c.role ? `<p class="by">My part: ${c.role}</p>` : '';
const go = `<span class="st-go" aria-hidden="true">View project ${arrow}</span>`;
const card = (c, b, big) => { const d = deck(c); return `<article class="card${big ? ' big' : ''}"${isFilm(c) ? '' : ' data-deck="scrub"'}><div class="card-pic f-${c.field}" aria-hidden="true">${pic(c, b)}${isFilm(c) ? '' : `<div class="scrub"><b>${label(c, 0)}</b><span>${d.map((s, i) => `<i data-t="${label(c, i)}"${i ? '' : ' class="on"'}></i>`).join('')}</span></div>`}</div>
  <div class="card-txt"><h3><a href="${b}work/${c.slug}.html">${esc(c.title)}</a></h3><p>${c.line}</p>${by(c)}${go}</div></article>`; };
/* home: a plain list of projects, which lift.js turns into a lift with one room for each */
const lift = (list, b) => { const N = c => names[c.slug + '.html'], fitName = c => `--c:${N(c).length}`;
  return `<section class="lift" data-lift aria-label="Selected projects" style="--n:${list.length}"><div class="lift-pin"><ol>${list.map(c => { const d = deck(c).slice(0, 3); return `<li class="room f-${c.field}" data-shape="${trades[c.slug].shapes[0]}" style="${fitName(c)}"><div class="view"><div class="lens"><div class="cam"><i class="w w-b"><b aria-hidden="true">${N(c)}</b></i><i class="w w-l"></i><i class="w w-r"></i><i class="w w-f"></i><i class="w w-c"></i>
      ${d.slice(1).map(([f], k) => `<button type="button" class="sc s${k + 1}" aria-label="Bring ${label(c, k + 1)} to the middle">${img(c, b, f)}<span aria-hidden="true">${label(c, k + 1)}</span></button>`).join('')}<a class="sc s0" href="${b}work/${c.slug}.html" tabindex="-1" aria-hidden="true" data-t="${label(c, 0)}">${img(c, b, d[0][0])}</a>${c.cover[1] ? `<div class="ph" aria-hidden="true">${img(c, b, c.cover[1])}</div>` : ''}</div></div></div>
    <div class="room-say"><h3><a href="${b}work/${c.slug}.html">${esc(c.title)}</a></h3><p>${c.line}</p>${by(c)}${go}</div></li>`; }).join('')}</ol>
  <div class="doors" aria-hidden="true">${['l', 'r'].map(x => `<div class="door door-${x}"><b>${[...list].reverse().map(c => `<span style="${fitName(c)}">${N(c)}</span>`).join('')}</b></div>`).join('')}</div>
  <button type="button" class="lift-skip">Skip section<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v14M5 11l7 7 7-7"/></svg></button>
  <div class="lift-side"><div class="lift-top" aria-hidden="true"><span class="lift-num">1</span><canvas class="lift-mol"></canvas><svg viewBox="0 0 40 40"><path d="M20 34V7M8 19 20 7l12 12"/></svg></div><div class="lift-keys" role="group" aria-label="Choose a floor">${list.map((c, k) => `<button type="button" aria-pressed="${!k}"><i>${k + 1}</i><span>${N(c)}</span></button>`).join('')}</div></div></div></section>`; };
const acc = items => `<div class="acc">${items.map(([t, d], i) => `<details name="${items.group || 'a'}"${i === 0 ? ' open' : ''}><summary><h3>${esc(t)}</h3>${plus}</summary><div class="acc-in">${d}</div></details>`).join('')}</div>`;
const cta = b => `<section class="cta" data-mol-zone data-rest><canvas data-mol="ask,mail" aria-hidden="true"></canvas><div class="wrap"><h2>Got a workflow<br><em>to untangle?</em></h2>
<div class="cta-row"><p>I am open to product design roles, freelance work and collaborations, in India, the UAE, Europe, the USA or remotely.</p><div class="cta-mail"><a class="mailto" data-shape="mail" href="${mail}">${cfg.email}</a><a class="cta-tel" href="${tel}">${cfg.phone}</a><a class="btn" data-shape="mail" href="${b}contact.html">Contact me</a></div><a class="orb" ${cv(b)}><span>View<br>resume</span></a></div></div></section>`;


const aiStages = [
  ['Understand', 'Summarising notes I supply, grouping themes and generating questions.', 'Checking the source, protecting confidential data and separating evidence from assumption.'],
  ['Explore', 'Alternative flows, interface concepts, copy directions and edge-case prompts.', 'Choosing a direction, and checking product logic, user needs and feasibility.'],
  ['Prototype', 'Scaffolding for screens, sample data, interaction states and testable prototypes.', 'Accessibility, consistent behaviour, realistic states and whether it can really be used.'],
  ['Align the build', 'Drafts of specifications, acceptance criteria and component documentation.', 'Technical accuracy, agreement with developers and implementation trade-offs.'],
  ['Improve', 'Organising feedback and preparing options for the next version.', 'Interpreting feedback, validating changes and judging whether anything got better.'],
];
const aiAcc = acc(Object.assign(aiStages.map(([t, a, d]) => [t, `<dl class="split"><div><dt>AI helps with</dt><dd>${a}</dd></div><div><dt>I stay responsible for</dt><dd>${d}</dd></div></dl>`]), { group: 'ai' }));
const skills = [
  ['Workflow architecture', 'blue', 'Mapping who does what, in which order, and what happens when it goes wrong.'],
  ['Enterprise UX', 'green', 'Roles, permissions and dense data, arranged so each person sees the part that is theirs.'],
  ['Product thinking', 'yellow', 'Finding the real problem behind a feature request, and naming what we will not build.'],
  ['UI systems', 'blue', 'Components, states and tokens that stay consistent as the product and the team grow.'],
  ['Interaction design', 'yellow', 'Prototypes that answer a question: what happens on click, on error, on a slow connection.'],
  ['Working with teams', 'green', 'Clear briefs, regular reviews and design decisions developers can build from.'],
];
const experience = `<article class="job"><div class="job-top"><h3>Psquare Company</h3><p>Jan 2024 to present</p></div><p class="lead">Product designer &amp; UX team lead</p>
  <ul><li><b>Design</b><span>SaaS and enterprise products, from UX architecture to interface and prototype.</span></li><li><b>Coordinate</b><span>10+ team members, with short briefs and regular reviews.</span></li><li><b>Guide</b><span>Developers on design direction, behaviour and implementation.</span></li></ul></article>`;
const education = `<ul class="edu"><li class="f-blue"><strong>2024</strong><div><h3>Master's in UX/UI design</h3><p>Chitkara University</p></div></li><li class="f-green"><strong>2022</strong><div><h3>Bachelor of computer applications</h3><p>Panjab University</p></div></li></ul>`;
const shot = (b, extra) => `<img src="${b}assets/aryan-choudhary-1000.jpg" srcset="${b}assets/aryan-choudhary-560.jpg 560w, ${b}assets/aryan-choudhary-1000.jpg 1000w" sizes="(max-width: 800px) 100vw, 42vw" width="1000" height="1200" ${extra}>`;
/* black and white at rest; the colour copy opens in a circle from the cursor */
const photo = b => `<div class="photo">${shot(b, 'alt="Aryan Choudhary smiling at a desk behind a laptop, in a denim jacket"')}${shot(b, 'class="in-colour" alt="" aria-hidden="true"')}</div>`;
const places = '<dl class="places"><div><dt>Based in</dt><dd>Chandigarh</dd></div><div><dt>From</dt><dd>Kangra, Himachal Pradesh</dd></div></dl>';

/* one small feature, from a question to a buildable screen */
/* home: where am I, and a way to jump. The ids match the sections of the home page, in order */
const stops = [['start', 'Start'], ['journey', 'The journey'], ['work', 'Selected work'], ['skills', 'Skills'], ['craft', 'Question to screen'], ['process', 'How I design'], ['team', 'Team'], ['about', 'About me'], ['experience', 'Experience'], ['education', 'Education'], ['contact', 'Contact']];
const rail = `<nav class="rail" aria-label="Sections on this page"><button type="button" class="rail-btn" aria-expanded="false" aria-controls="rail-list"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h8"/></svg><span class="vh">Sections, now at </span><span class="rail-now">${stops[0][1]}</span></button><ol id="rail-list">${stops.map(([id, t], i) => `<li><a href="#s-${id}"${i ? '' : ' aria-current="true"'}><span>${t}</span><i></i></a></li>`).join('')}</ol><b class="rail-tip" aria-hidden="true"></b></nav>`;
const mark = (id, html) => html.replace('<section ', `<section id="s-${id}" `);
const craftSteps = [
  ['Question', 'What do we need to know before drawing anything? The hard questions come first.'],
  ['Flow', 'Every path on one page, including the one where the answer is no.'],
  ['Wireframe', 'Only order and size. If it does not work in grey, colour will not save it.'],
  ['Design', 'Real words, real numbers and one clear action.'],
  ['States', 'What happens when it fails, and when it works. This is the part developers ask about.'],
];
const craft = `<section class="sec wrap"><div class="sec-head"><h2>From question to screen</h2><p>How I take one small feature from a first question to something a developer can build. Pick a step to see it change.</p></div>
  <div class="craft" data-step="3"><div class="craft-side"><div class="craft-steps" role="group" aria-label="Design steps">${craftSteps.map(([t, d], i) => `<button type="button" data-say="${d}" aria-pressed="${i === 3}">${t}</button>`).join('')}</div><p class="craft-say" aria-live="polite">${craftSteps[3][1]}</p></div>
  <div class="craft-stage" aria-hidden="true">
    <div class="cr-notes"><p>Who approves it?</p><p>What if the manager is away too?</p><p>How many days are left?</p><p>What if it is not enough?</p></div>
    <div class="cr-flow"><span>Pick dates</span><span class="ask">Enough days left?</span><span>Manager is asked</span><span class="end">Leave approved</span><span class="no">No: offer fewer days</span><span class="no away">Away: ask the next lead</span></div>
    <div class="cr-phone cr-l"><b class="cr-t">You are offline</b><p>Your dates are saved here. We will send the request when you are back.</p><span class="cr-btn">Try again</span></div>
    <div class="cr-phone cr-r"><b class="cr-t">Request sent</b><p>Meera will reply by Thursday. You can still change the dates.</p><span class="cr-btn">See request</span></div>
    <div class="cr-phone cr-main"><b class="cr-t"><i>Ask for leave</i></b><div class="cr-days">${[9, 10, 11, 12, 13, 14, 15].map(n => `<span${n > 10 && n < 14 ? ' class="on"' : ''}><i>${n}</i></span>`).join('')}</div><p class="cr-big"><i>3 days</i></p><p><i>You will have 9 days left this year.</i></p><div class="cr-row"><i>Goes to</i><i>Meera Nair</i></div><span class="cr-btn"><i>Send request</i></span></div>
  </div></div>
  <p class="note">An example feature with fictional data.</p>
</section>`;

/* the design process: a double diamond made of molecules (src/process.js) */
const phases = [
  ['Discover', 'What is really going on here?', 'I talk to the people who do the work, study the current system and collect every rule, exception and workaround.', 'A list of facts, and a separate list of guesses.'],
  ['Define', 'Which problem is worth solving?', 'I map the roles, records and hand-offs on one page. Then we agree on what we will not build.', 'One problem, written in one sentence.'],
  ['Explore', 'How else could this work?', 'I sketch several flows side by side. AI helps me widen the options, and I compare what each one asks of the user.', 'Two or three directions worth testing.'],
  ['Refine', 'Does it hold up on a bad day?', 'I prototype the strongest one and try it with missing data, errors and slow connections. Then I remove what is not needed.', 'One design, with every state covered.'],
  ['Ship and learn', 'Did it get easier?', 'I guide developers through the build, check the real product and take what we learn back to the first step.', 'A released feature, and the next good question.'],
];
const process_ = b => `<section class="sec tone"><div class="wrap"><div class="sec-head"><h2>How I design</h2><p>Open up, narrow down, then do it once more. Move across the shape, or pick a step.</p></div>
  <div class="proc"><div class="proc-map"><canvas aria-hidden="true"></canvas><span style="left:40%">One clear problem</span><span style="left:80%">One clear answer</span></div>
  <div class="proc-tabs" role="group" aria-label="Steps of my design process">${phases.map(([t, ...x], i) => `<button type="button" aria-pressed="${i === 0}" data-say="${JSON.stringify(x).replace(/"/g, '&quot;')}">${t}</button>`).join('')}</div>
  <div class="proc-say" aria-live="polite"><p class="proc-q" data-k>${phases[0][1]}</p><div><h3>What I do</h3><p data-k>${phases[0][2]}</p></div><div><h3>What comes out</h3><p data-k>${phases[0][3]}</p></div></div></div>
  <a class="link" href="${b}approach.html">See where AI fits in ${arrow}</a></div></section>`;

/* ---------- home ---------- */
page('index.html', { title: 'Aryan Choudhary, Product designer & UX team lead', desc: 'Product designer and UX team lead turning complex SaaS and enterprise workflows into clear products.', cls: 'home', active: 'index.html', scripts: '<script src="@/assets/play.js" defer></script><script src="@/assets/process.js" defer></script><script src="@/assets/journey.js" defer></script><script src="@/assets/lift.js" defer></script>',
body: b => `
<div id="splash"><canvas aria-hidden="true"></canvas><progress class="vh" max="100" value="0" aria-label="Loading"></progress><output aria-hidden="true">0</output><button type="button">Skip</button></div>
<section id="s-start" class="hero"><div class="hero-pin">
  <canvas aria-hidden="true"></canvas>
  <div class="wrap hero-in">
    <div class="says"><h1 class="say on">Complex <br>workflows, <br>made clear.</h1><p class="say">First, I find <br>how it all <br>connects.</p><p class="say">Then I make <br>it simple <br>to use.</p></div>
    <div class="hero-side">
      <div class="btns"><a class="btn" data-turn="look" href="${b}work.html">View selected work</a><a class="btn ghost" data-turn="mail" href="${b}contact.html">Contact me</a></div>
    </div>
  </div><div class="hero-bar" aria-hidden="true"><i></i></div>
</div></section>

<section id="s-journey" class="jr" data-journey aria-label="The journey starts here"><div class="jr-pin"><canvas aria-hidden="true"></canvas>
  <div class="jr-start wrap"><h2>Let's start <br>the journey</h2><p>A little about me on the way, then the work.</p><button type="button" class="btn jr-go">Take me through</button></div>
  <dl class="wrap">${[['3 years', 'in UX, UI and product design'], ['10+ people', 'coordinated across design and development'], ['Idea to release', 'on several SaaS and enterprise products']].map(([t, d]) => `<div class="jr-stop"><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
  <div class="jr-land f-blue"><div class="wrap"><h2>Selected work</h2><p>Products from Psquare, the company I work at. Take the lift: every floor is a project.</p></div></div>
</div></section>
${mark('work', lift(psquare, b))}
<section class="wrap"><p class="after"><a class="btn" href="${b}work.html">See all ${cases.length} projects</a></p>
</section>

<section id="s-skills" class="sec tone"><div class="wrap"><div class="sec-head"><h2>Play with my skills</h2><p>Hover to read one. Pick it up and throw it around. Nothing here can break.</p></div>
  <div class="play-wrap"><div class="play-side"><p id="play-say" aria-live="polite"><b>Workflow architecture</b><span>Mapping who does what, in which order, and what happens when it goes wrong.</span></p><button type="button" class="btn small" id="shake">Shake the box</button></div>
  <div id="play">${skills.map(([t, c, d]) => `<button type="button" class="f-${c}" data-say="${d}">${t}</button>`).join('')}${['Figma', 'Framer', 'Webflow', 'Miro', 'Notion', 'Cursor', 'Claude'].map(t => `<button type="button" class="tool">${t}</button>`).join('')}</div></div></div></section>

${mark('craft', craft)}

${mark('process', process_(b))}

<section id="s-team" class="sec wrap"><div class="sec-head"><h2>How a team stays aligned</h2><p>I coordinate 10+ members and guide developers through the same five steps on every feature.</p></div>
  <div class="team" data-mol-zone><canvas data-mol="brief,align,review,handoff,iterate" aria-hidden="true"></canvas><ol class="steps">${[['brief', 'Brief', 'One page: the problem, the people and the limits.'], ['align', 'Align', 'Design and development agree on scope and risk.'], ['review', 'Review', 'Early and often, against the brief and not on taste.'], ['handoff', 'Handoff', 'States, edge cases and behaviour, written down.'], ['iterate', 'Iterate', 'Check the built version, then adjust it together.']].map(([k, t, d]) => `<li data-shape="${k}"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div>
</section>

<section id="s-about" class="sec wrap"><div class="sec-head about-head"><h2>About me</h2><p>The person behind the workflows, and how I got here.</p></div><div class="about-pre">${photo(b)}<div class="about-say"><div><h3>Curious first,<br>then precise.</h3><p class="lead glow">I came to design from computer applications, so I like knowing how a thing works before deciding how it looks. Most of my work starts with a question nobody has written down yet.</p></div><div class="about-end">${places}<a class="btn" href="${b}about.html">More about me</a></div></div></div></section>

<section id="s-experience" class="sec wrap"><div class="sec-head"><h2>Experience</h2><p>My first company, and where I grew from designing screens to leading how they get made.</p></div>${experience}</section>
<section id="s-education" class="sec wrap"><div class="sec-head"><h2>Education</h2><p>First how software works, then how people use it.</p></div>${education}</section>
${mark('contact', cta(b))}` });

/* ---------- work ---------- */
page('work.html', { title: 'Work, Aryan Choudhary', desc: 'Products and websites from Psquare: elevators, architecture, HR, procurement, real estate, workflow and construction.', active: 'work.html', body: b => `
<section class="top wrap"><h1>Selected work</h1><p>Ten products where the hard part is how the pieces fit together.</p></section>
<section class="wrap work-list"><h2 class="vh">Projects</h2>${card(psquare[0], b, true)}<div class="two">${psquare.slice(1).map(c => card(c, b)).join('')}</div></section>
<section class="sec wrap work-list"><div class="sec-head"><h2>Enterprise platforms</h2><p>Five systems for people, purchasing, property, process and construction. Their screens are illustrative.</p></div>${card(platforms[0], b, true)}<div class="two">${platforms.slice(1).map(c => card(c, b)).join('')}</div></section>${cta(b)}` });

/* ---------- project pages ---------- */
const reel = c => { const v = film(c.slug); if (v) return `<figure class="reel"><video src="../assets/video/${v}" poster="../assets/work/${c.dir}/${c.hero[0]}.${c.ext || 'jpg'}" controls muted loop playsinline preload="metadata" aria-label="${c.title}, a short product film"></video></figure>`;
  const phones = c.sections.flatMap(x => x.phones || []).slice(0, 4), s = screens(c).slice(0, phones.length ? 5 : 6), all = [...s.map(x => x[1]), ...(phones.length ? ['On the phone'] : [])];
  return `<section class="reel" data-reel aria-label="A quick look at the screens"><div class="reel-stage f-${c.field}${c.dir.includes('website') ? ' wide' : ''}">${s.map((f, i) => `<div class="reel-s${i ? '' : ' on'}">${img(c, '../', f[0], f[1], '').replace(i ? '' : ' loading="lazy"', '')}</div>`).join('')}${phones.length ? `<div class="reel-s reel-ph">${phones.map(f => img(c, '../', f[0], f[1])).join('')}</div>` : ''}</div>
  <div class="reel-bar"><button type="button" class="reel-play" aria-label="Pause"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pa" d="M8 5v14M16 5v14"/><path class="pl" d="M8 5l11 7-11 7z"/></svg></button><p>${all[0]}</p><div class="reel-dots">${all.map((t, i) => `<button type="button" aria-label="${t.replace(/"/g, '&quot;')}"${i ? '' : ' aria-current="true"'}><i></i></button>`).join('')}</div></div></section>`; };
const shotFig = (c, [f, t], cls = '') => `<figure class="scr ${cls}" data-shot><button type="button" data-zoom aria-label="Enlarge: ${t.replace(/"/g, '&quot;')}">${c.concept && !/^mobile/.test(f) ? `<picture><source media="(max-width:760px)" srcset="../assets/work/${c.dir}/${f}-m.webp" width="720" height="840">${img(c, '../', f, t)}</picture>` : img(c, '../', f, t)}</button><figcaption>${t}</figcaption></figure>`;
cases.forEach((c, i) => {
  const next = cases[(i + 1) % cases.length], tr = trades[c.slug], idx = [['overview', 'Overview'], ...c.sections.map(x => [x.id, x.nav])];
  const nav = `<ul>${idx.map(([h, t]) => `<li><a href="#${h}">${t}</a></li>`).join('')}</ul>`;
  page(`work/${c.slug}.html`, { title: `${c.title}, ${c.concept ? 'case study' : 'project by Psquare'}`, desc: c.line, active: 'work.html', cls: 'case', trade: tr, body: b => `
<div class="progress" aria-hidden="true"></div>
<section class="top wrap case-top"><a class="back" href="../work.html">Back to work</a><h1>${esc(c.title)}</h1><p>${c.promise}</p><canvas class="trade-mol" data-mol="${tr.shapes}" data-cycle aria-hidden="true"></canvas></section>
<div class="wrap">${reel(c)}${c.concept ? '<p class="made">These screens are illustrative and use made-up sample data.</p>' : ''}
<dl class="facts">${[...(tr.industry ? [['Industry', tr.industry]] : []), ...c.facts, ...(c.role ? [['My part', c.role]] : [])].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}${c.link ? `<div><dt>Link</dt><dd><a href="${c.link[1]}" target="_blank" rel="noopener">${c.link[0]}<span class="vh"> (opens in a new tab)</span></a></dd></div>` : ''}</dl></div>
<div class="wrap case-grid">
<aside><nav class="idx" aria-label="On this page">${rider(tr.rider)}${nav}</nav><details class="idx-m"><summary>On this page ${plus}</summary>${nav}</details></aside>
<div class="story">
  <section class="sum" id="overview"><h2>In 30 seconds</h2><dl>${c.summary.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>
  ${c.sections.map(x => `<section id="${x.id}"><div class="h-row"><h2>${x.title}</h2>${icon(tr.icons[x.id])}</div>${x.text ? `<p>${x.text}</p>` : ''}${x.chain ? `<ol class="chain">${x.chain.map(([t, d]) => `<li><b>${t}</b>${d ? `<span>${d}</span>` : ''}</li>`).join('')}</ol>` : ''}${x.list ? `<ul class="pairs">${x.list.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('')}</ul>` : ''}${x.options ? `<div class="opts">${x.options.map(o => `<div class="option${o.chosen ? ' yes' : ''}"><div class="wire" aria-hidden="true">${o.wire.map((w, k) => `<span class="w${k}">${w}</span>`).join('')}</div><h3>${o.name}</h3><p>${o.text}</p><em>${o.chosen ? 'Chosen' : 'Not chosen'}</em></div>`).join('')}</div>` : ''}${x.phones ? `<div class="phones">${x.phones.map(f => shotFig(c, f, 'phone')).join('')}</div>` : ''}${x.shots ? `<div class="scrs">${x.shots.map(f => shotFig(c, f)).join('')}</div>` : ''}</section>`).join('')}
</div></div>
<section class="next f-${next.field}"><a href="${next.slug}.html"><div class="wrap"><span>Next project: ${trades[next.slug].label.toLowerCase()}</span><h2>${esc(next.title)}</h2>${arrow}</div></a></section>` });
});

/* ---------- approach ---------- */
const how = [['Align', 'Agree on the business goal, the users, the limits and what is out of scope.'], ['Frame', 'Define the real problem, the roles, the key records and what success looks like.'], ['Structure', 'Create the information architecture, the core flows and the interaction rules.'], ['Explore', 'Compare layouts and workflows in low fidelity, while changing them is cheap.'], ['Design', 'Build the UI system, components, states, responsive behaviour and prototypes.'], ['Collaborate', 'Review feasibility with developers, document behaviour and support the build.'], ['Learn', 'Review the built product and use real feedback to decide what comes next.']];
page('approach.html', { title: 'My process, Aryan Choudhary', desc: 'How I work from an unclear problem to a built product, and where AI fits in.', active: 'approach.html', scripts: '<script src="@/assets/process.js" defer></script>', body: b => `
<section class="top wrap"><h1>From tangle to thread</h1><p>My process is a way to remove one kind of confusion at a time. The order matters more than the tools.</p></section>
${process_(b).replace(/href="[^"]*approach\.html[^"]*"/, 'href="#ai"')}
<section class="sec wrap"><div class="sec-head"><h2>Step by step</h2><p>The same process as it runs on a real project, from the first call to the built product.</p></div><canvas class="mol-band" data-mol="tangle,flow,screen" data-mol-scroll aria-hidden="true"></canvas><ol class="how">${how.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
<section class="sec tone" id="ai"><div class="wrap cols"><div class="stick"><h2>AI helps. I decide.</h2><p class="lead">AI drafts are cheap, so judgement is where the work is. This is who does what at each stage.</p><p>Confidential client data does not go into AI tools, and AI output is never presented as user research.</p></div>${aiAcc}</div></section>
<section class="sec wrap"><div class="sec-head"><h2>Tools I reach for</h2><p>Seventeen so far, in the order I need them, and what I use each one for.</p></div>
${tools.map(([name, when, list]) => `<div class="kit"><div class="kit-say"><h3>${name}</h3><p>${when}</p></div><ul${list.length % 2 ? ' class="three"' : ''}>${list.map(([n, use, bg, fg, mark]) => `<li style="--tb:${bg};--tc:${fg}"><svg viewBox="0 0 24 24" aria-hidden="true">${mark}</svg><div><b>${n}</b><span>${use}</span></div></li>`).join('')}</ul></div>`).join('\n')}
<div class="kit"><div class="kit-say"><h3>Up next</h3><p>There is always a next one.</p></div><ul class="one"><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg><div><b>The one your team uses</b><span>Every tool on this list was new to me once.</span></div></li></ul></div></section>${cta(b)}` });

/* ---------- about ---------- */
page('about.html', { title: 'About Aryan Choudhary', desc: 'Product designer and UX team lead working on SaaS and enterprise products.', active: 'about.html', body: b => `
<section class="wrap about-top"><div><h1>Hi, I am Aryan.</h1><p class="lead">I am a product designer &amp; UX team lead. I turn complicated business operations into software people can follow without a manual.</p><p>I studied computer applications before design, and it still shows. I ask how the records connect before I ask what the page looks like. For the past three years I have worked on SaaS and enterprise products, the kind with many roles, long processes and real consequences when something is unclear.</p><p>I stay with the work from the first conversation to the built screen, including the part where a developer finds the case nobody thought of.</p>${places}<div class="btns"><a class="btn" ${cv(b)}>View resume</a><a class="btn ghost" href="${b}contact.html">Contact me</a></div></div>${photo(b)}</section>
<section class="sec wrap"><div class="sec-head"><h2>What I believe</h2></div><ul class="beliefs"><li><h3>Simple is a result</h3><p>Complexity does not disappear. Someone has to carry it, and that should be the design, not the user.</p></li><li><h3>Real operations first</h3><p>I design for the busy Tuesday with missing data, not for the perfect demo.</p></li><li><h3>Ask early</h3><p>Developers and stakeholders join before the design is finished, while their answers can still change it.</p></li><li><h3>Assumptions get a label</h3><p>If we have not checked something, we say so and plan how to find out.</p></li></ul></section>
<section class="sec tone"><div class="wrap cols"><div><h2>Clear direction, calm team</h2></div><div class="prose"><p>I coordinate 10+ team members. In practice that means short briefs, regular reviews and decisions written down where everyone can find them.</p><p>With developers I cover three things: what the design intends, how it should behave, and what matters most if time runs out. Then I check the built version with them.</p></div></div></section>
<section class="sec wrap"><div class="sec-head"><h2>Experience</h2></div>${experience}</section><section class="sec wrap"><div class="sec-head"><h2>Education</h2></div>${education}</section>${cta(b)}` });

/* ---------- contact ---------- */
page('contact.html', { title: 'Contact Aryan Choudhary', desc: 'Get in touch about product design roles, freelance work or a collaboration.', active: 'contact.html', body: b => `
<section class="wrap contact"><div><h1>Tell me what is tangled.</h1><p class="lead">A role, a project or a half-formed idea are all fine. A few honest sentences are enough to start.</p><dl class="reach"><div><dt>Write to me</dt><dd><a class="bigmail" href="${mail}">${cfg.email}</a></dd></div><div><dt>Call me</dt><dd><a class="bigmail" href="${tel}">${cfg.phone}</a></dd></div></dl></div>
<form class="panel" id="contact" novalidate data-endpoint="${cfg.formEndpoint}" data-email="${cfg.email}">
<div class="fld"><label for="n">Your name</label><input id="n" name="name" autocomplete="name" required aria-describedby="n-e"><p class="err" id="n-e"></p></div>
<div class="fld"><label for="e">Email</label><input id="e" name="email" type="email" autocomplete="email" required aria-describedby="e-e"><p class="err" id="e-e"></p></div>
<div class="fld"><label for="t">What is it about? (optional)</label><select id="t" name="type"><option value="">Select an option</option><option>Job opportunity</option><option>Freelance</option><option>Collaboration</option><option>Other</option></select></div>
<div class="fld"><label for="m">Message</label><textarea id="m" name="message" rows="6" required minlength="20" aria-describedby="m-h m-e"></textarea><p class="hint" id="m-h">What are you working on, and what is hard about it?</p><p class="err" id="m-e"></p></div>
<div class="hp" aria-hidden="true"><label>Leave this empty<input name="company_site" tabindex="-1" autocomplete="off"></label></div>
<button class="btn" type="submit">Send</button><p class="form-msg" role="status" tabindex="-1"></p></form></section>` });

/* ---------- 404 ---------- */
page('404.html', { title: 'Page not found, Aryan Choudhary', desc: 'This page does not exist.', body: b => `<section class="top wrap lost"><h1>This thread leads nowhere.</h1><p>The page may have moved, or the address has a typo.</p><div class="btns"><a class="btn" href="${b}work.html">See my work</a><a class="btn ghost" href="${b}index.html">Go home</a></div></section>` });
writeFileSync(new URL('assets/favicon.svg', out), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0a0a0b"/><g fill="none" stroke="#e1f53c" stroke-width="2.4"><path d="M4 27 16 5l12 22M9.500 27 16 15l6.500 12"/></g></svg>');
if (cfg.siteUrl) writeFileSync(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['index', 'work', ...cases.map(c => 'work/' + c.slug), 'approach', 'about', 'contact'].map(p => `<url><loc>${cfg.siteUrl}/${p}.html</loc></url>`).join('')}</urlset>`);
console.log('Built ./site');
