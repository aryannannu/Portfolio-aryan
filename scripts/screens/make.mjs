// Draws the illustrative screens and saves them as WebP: npm run screens (or node scripts/screens/make.mjs [project], then npm run images)
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const at = p => new URL(p, import.meta.url), font = f => at(`../../public/assets/fonts/${f}.woff2`);
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync), dir = mkdtempSync(join(tmpdir(), 'screens-')), port = 9444, wait = ms => new Promise(r => setTimeout(r, ms));
const ch = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${join(dir, 'c')}`, '--allow-file-access-from-files', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
let list; for (let i = 0; i < 60 && !list; i++) { try { list = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await wait(200); } }
const ws = new WebSocket(list.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; }); let id = 0; const P = {}; ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) P[d.id](d.result); }; const send = (method, params = {}) => new Promise(r => { P[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
await send('Page.enable');
for (const [name, folder] of [['hr', 'enterprise-hr'], ['procurement', 'procurement'], ['realestate', 'real-estate'], ['workflow', 'workflow'], ['construction', 'construction']]) {
  if (process.argv[2] && process.argv[2] !== name || !existsSync(at(`./${name}.mjs`))) continue; const set = (await import(`./${name}.mjs`)).default, out = at(`../../media/work/${folder}/`); mkdirSync(out, { recursive: true });
  for (const [file, [body, x, y]] of Object.entries(set)) { const phone = file.startsWith('mobile'), [w, h, s] = phone ? [390, 845, 1.8] : [1280, 800, 1.5], f = join(dir, 'p.html');
    writeFileSync(f, `<!DOCTYPE html><meta charset="utf-8"><style>@font-face{font-family:Satoshi;src:url(${font('satoshi')});font-weight:300 900}@font-face{font-family:Clash;src:url(${font('clash-display')});font-weight:200 700}</style>${body}`);
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: s, mobile: false }); await send('Page.navigate', { url: pathToFileURL(f).href + '?' + Math.random() }); await wait(250); await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });
    const r = await send('Runtime.evaluate', { expression: `JSON.stringify([...document.querySelectorAll('.card,main,.fit')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.className+' '+e.tagName+' '+(e.scrollWidth-e.clientWidth)+'/'+(e.scrollHeight-e.clientHeight)+' '+e.textContent.slice(0,30)))`, returnByValue: true }); if (r.result.value !== '[]') console.log(name, file, r.result.value);
    const snap = async (n, clip) => writeFileSync(new URL(`${n}.webp`, out), Buffer.from((await send('Page.captureScreenshot', { format: 'webp', quality: 84, ...(clip ? { clip: { ...clip, scale: 1 } } : {}) })).data, 'base64')); await snap(file); if (!phone) await snap(`${file}-m`, { x: Math.min(x, 800), y: Math.min(y, 240), width: 480, height: 560 }); }
}
ws.close(); await new Promise(r => { ch.once('exit', r); ch.kill(); });
try { rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
console.log('Screens saved.');
