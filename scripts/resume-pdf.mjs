// The one-page resume. Edit the text here, then run: npm run resume
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import cfg from '../content/config.js';
const list = a => `<ul>${a.map(t => `<li>${t}</li>`).join('')}</ul>`;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Aryan Choudhary, resume</title><style>
@font-face{font-family:C;src:url(${new URL('../public/assets/fonts/clash-display.woff2', import.meta.url)});font-weight:200 700}@font-face{font-family:S;src:url(${new URL('../public/assets/fonts/satoshi.woff2', import.meta.url)});font-weight:300 900}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}body{width:210mm;height:296mm;padding:17mm 18mm;font:450 10.4pt/1.52 S;color:#121214;display:flex;flex-direction:column;-webkit-print-color-adjust:exact}
h1,h2,h3{font-family:C;font-weight:600;line-height:1.05}h1{font-size:39pt}header{background:#e1f53c;margin:-17mm -18mm 0;padding:16mm 18mm 11mm}header p{font-size:13.5pt;margin-top:2.5mm}.meta{display:flex;gap:9mm;font-size:10.4pt!important;margin-top:7mm!important;font-weight:600}a{color:inherit;text-decoration:none}
main{flex:1;display:flex;flex-direction:column;justify-content:space-between;padding-top:10mm}section{display:grid;grid-template-columns:38mm 1fr;gap:8mm}h2{font-size:13pt;padding-top:.6mm}h3{font-size:14pt;word-spacing:.12em}.row{display:flex;justify-content:space-between;align-items:baseline;gap:6mm}.row span{white-space:nowrap}.role{font-weight:650;margin:1.2mm 0 2.4mm}ul{list-style:none}li{padding:.7mm 0}.two{columns:2;column-gap:8mm}.two li{break-inside:avoid}b{font-weight:700}.edu+.edu{margin-top:4mm}
</style></head><body><header><h1>Aryan Choudhary</h1><p>Product designer & UX team lead</p><p class="meta"><a href="mailto:${cfg.email}">${cfg.email}</a><a href="tel:${cfg.phone.replace(/\s/g, '')}">${cfg.phone}</a><span>Chandigarh, India</span>${cfg.linkedin ? `<a href="${cfg.linkedin}">LinkedIn</a>` : ''}</p></header><main>
<section><h2>Summary</h2><p>Product designer with 3 years of experience in SaaS and enterprise products. I work across problem framing, UX architecture, interface design, prototyping and developer guidance.</p></section>
<section><h2>Experience</h2><div><div class="row"><h3>Psquare Company</h3><span>Jan 2024 to present</span></div><p class="role">Product designer & UX team lead</p>${list(['<b>Design:</b> SaaS and enterprise products, from UX architecture to interface and prototype.', '<b>Coordinate:</b> 10+ team members, with short briefs and regular reviews.', '<b>Guide:</b> Developers on design direction, behaviour and implementation.'])}</div></section>
<section><h2>Projects</h2><ul class="two">${['Enterprise HR management platform', 'Procurement & purchase management platform', 'Real estate operations platform', 'Workflow automation & task management', 'Construction operations & ERP platform', 'Elevator service management ecosystem', 'Architecture practice management SaaS'].map(t => `<li>${t}</li>`).join('')}</ul></section>
<section><h2>Education</h2><div><div class="edu"><div class="row"><h3>Master's in UX/UI design</h3><span>2024</span></div><p>Chitkara University</p></div><div class="edu"><div class="row"><h3>Bachelor of computer applications</h3><span>2022</span></div><p>Panjab University</p></div></div></section>
<section><h2>Strengths</h2><p>Workflow architecture, enterprise UX, product thinking, UI systems, interaction design, team collaboration.</p></section>
<section><h2>Tools</h2><div><p><b>Design:</b> Figma, FigJam, Adobe XD, Photoshop, Illustrator</p><p><b>Build:</b> Framer, Webflow, HTML, CSS</p><p><b>Plan:</b> Jira, Notion, Miro</p><p><b>AI-assisted:</b> Claude, ChatGPT, Lovable, Cursor, Gemini</p></div></section>
</main></body></html>`;
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
if (!chrome) throw new Error('Chrome or Edge is needed to make the PDF.');
const dir = mkdtempSync(join(tmpdir(), 'resume-')), page = join(dir, 'resume.html'); writeFileSync(page, html);
execFileSync(chrome, ['--headless=new', `--user-data-dir=${join(dir, 'chrome')}`, '--allow-file-access-from-files', '--no-pdf-header-footer', `--print-to-pdf=${fileURLToPath(new URL('../public/assets/aryan-choudhary-resume.pdf', import.meta.url))}`, pathToFileURL(page).href], { stdio: 'ignore' });
try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
console.log('Made public/assets/aryan-choudhary-resume.pdf');
