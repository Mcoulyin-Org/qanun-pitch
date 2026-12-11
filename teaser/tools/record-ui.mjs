// Records real Qanun UI flows as frame sequences, using headless Chrome over the DevTools protocol.
// Usage: node record-ui.mjs <flow> <outDir> [appUrl]
//   flow: ask | check | draft
// Frames go to <outDir>/f%05d.jpg with their timestamps in <outDir>/frames.json.
// Encode afterwards with tools/frames-to-mp4.sh (variable frame rate → constant 30 fps).
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [flow, outDir, appUrl = 'http://localhost:5174/'] = process.argv.slice(2);
const DOCS = '/Users/anischedouba/Desktop/DevFest26/mcoulyin-backend/eval/legal/files';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const W = 1920, H = 1080;
mkdirSync(outDir, { recursive: true });

const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${port}`, `--window-size=${W},${H}`,
  '--hide-scrollbars', '--force-device-scale-factor=1', `--user-data-dir=/tmp/qanun-rec-${port}`,
  'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function wsUrl() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error('chrome did not start');
}

const ws = new WebSocket(await wsUrl());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0;
const pending = new Map();
const frames = [];
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
  } else if (msg.method === 'Page.screencastFrame') {
    const { data, metadata, sessionId } = msg.params;
    const n = frames.length;
    writeFileSync(join(outDir, `f${String(n).padStart(5, '0')}.jpg`), Buffer.from(data, 'base64'));
    frames.push(metadata.timestamp);
    send('Page.screencastFrameAck', { sessionId });
  }
});
function send(method, params = {}) {
  return new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
}
async function js(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
  return r.result.value;
}
async function waitFor(expr, timeoutMs = 240000, every = 400) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    if (await js(expr)) return true;
    await sleep(every);
  }
  throw new Error('timeout waiting for: ' + expr);
}
// Clicks the first visible element whose text (or aria-label) matches.
const clickText = (sel, re) => js(`(() => {
  const re = ${re};
  const el = [...document.querySelectorAll(${JSON.stringify(sel)})].find(e =>
    e.offsetParent !== null && (re.test((e.textContent||'').trim()) || re.test(e.getAttribute('aria-label')||'')));
  if (!el) return false; el.scrollIntoView({block:'center'}); el.click(); return true; })()`);
// Types text into the composer like a person would, so the UI's own input handling runs.
async function typeInto(selector, text, cps = 38) {
  await js(`document.querySelector(${JSON.stringify(selector)}).focus()`);
  for (const ch of text) {
    await send('Input.insertText', { text: ch });
    await sleep(1000 / cps);
  }
}
async function moveAndClick(expr) {
  // expr returns the element; move the mouse there first so hover states render, then click.
  const box = await js(`(() => { const e = ${expr}; if (!e) return null; e.scrollIntoView({block:'center'});
    const r = e.getBoundingClientRect(); return {x: r.x + r.width/2, y: r.y + r.height/2}; })()`);
  if (!box) return false;
  for (let i = 1; i <= 12; i++) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x * i / 12 + (W/2) * (1 - i/12), y: box.y * i / 12 + (H*0.8) * (1 - i/12) });
    await sleep(25);
  }
  await sleep(250);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x, y: box.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x, y: box.y, button: 'left', clickCount: 1 });
  return true;
}

await send('Page.enable');
await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: appUrl });
await sleep(1500);
await js(`localStorage.setItem('workbench.theme.v1','dark'); localStorage.removeItem('workbench.conversations.v2'); true`);
await send('Page.navigate', { url: appUrl });
await waitFor(`!!document.querySelector('textarea')`, 30000);
await sleep(4500); // let the splash finish

await send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
await sleep(800);

const answerDone = `(() => { const t = document.body.innerText; return !document.querySelector('[aria-busy="true"]') && /(Loi|Décret|قانون|مرسوم)/.test(t) && !/Recherche|Analyse en cours|Rédaction en cours/.test(t.slice(-400)); })()`;

if (flow === 'ask') {
  await typeInto('textarea', "La résidence qui sert de domicile à l'activité de l'auto-entrepreneur peut-elle être saisie pour les dettes liées à cette activité ?", 45);
  await sleep(500);
  await moveAndClick(`document.querySelector('button[type=submit]')`);
  await sleep(4000);
  await waitFor(`(() => [...document.querySelectorAll('button,a')].some(e => /22-23/.test(e.textContent||'')))()`, 240000);
  await sleep(3500);
  await moveAndClick(`[...document.querySelectorAll('button,a')].find(e => /22-23/.test(e.textContent||'') && e.offsetParent)`);
  await sleep(4000);
  await clickText('button,a', /(journal officiel|page|gazette|PDF|الجريدة)/i);
  await sleep(6000);
} else if (flow === 'check') {
  await clickText('button', /^Vérifier$/);
  await sleep(600);
  await clickText('button', /^ع$/);
  await sleep(1200);
  const { root } = await send('DOM.getDocument', { depth: -1 });
  const { nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: 'input[type=file]' });
  await send('DOM.setFileInputFiles', { nodeId, files: [resolve(DOCS, 'd05_ar_auto_entrepreneur.docx')] });
  await sleep(2500);
  await moveAndClick(`document.querySelector('button[type=submit]')`);
  await sleep(5000);
  await waitFor(answerDone, 360000, 1000);
  await sleep(4000);
  await js(`window.scrollTo({top: 600, behavior: 'smooth'}); true`);
  await sleep(2500);
} else if (flow === 'draft') {
  await clickText('button', /^Rédiger$/);
  await sleep(600);
  await clickText('button', /^ع$/);
  await sleep(1200);
  const brief = JSON.parse(readFileSync('/Users/anischedouba/Desktop/DevFest26/mcoulyin-backend/eval/legal/tasks_test.json', 'utf8')).find((t) => t.id === 'brief_ar_01').brief;
  await typeInto('textarea', brief, 90);
  await sleep(500);
  await moveAndClick(`document.querySelector('button[type=submit]')`);
  await sleep(5000);
  await waitFor(answerDone, 360000, 1000);
  await sleep(5000);
}

await send('Page.stopScreencast');
await sleep(300);
writeFileSync(join(outDir, 'frames.json'), JSON.stringify(frames));
writeFileSync(join(outDir, 'dom.html'), await js('document.documentElement.outerHTML'));
console.log(`${flow}: ${frames.length} frames, ${(frames.at(-1) - frames[0]).toFixed(1)} s`);
ws.close();
chrome.kill();
process.exit(0);
