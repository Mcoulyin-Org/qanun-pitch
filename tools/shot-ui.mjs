// Screenshots of the Qanun UI for the deck, with headless Chrome over the DevTools protocol.
// Usage: node shot-ui.mjs <url> <out.png> [light|dark] [clickText]
// clickText: click the first tree node containing this text before the shot (opens it in the panel).
// Only for the front end's dev preview (/?tree, VITE_INTERVIEW_MOCK=1): fictional demo data, no back-end.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const [url, out, theme = 'light', clickText] = process.argv.slice(2);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const W = 1920, H = 1080;
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--window-size=${W},${H}`,
  '--hide-scrollbars', `--user-data-dir=/tmp/qanun-shot-${port}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsu;
for (let i = 0; i < 50 && !wsu; i++) {
  try { wsu = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {}
  if (!wsu) await sleep(200);
}
const ws = new WebSocket(wsu);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map();
ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;

await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 2, mobile: false });
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
await send('Page.enable');
await send('Page.navigate', { url });
await sleep(1500);
await js(`localStorage.setItem('workbench.theme.v1', '${theme}'); location.reload(); true`);
await sleep(2500);
if (clickText) {
  const ok = await js(`(() => { const el = [...document.querySelectorAll('.react-flow__node')].find((n) => n.textContent.includes(${JSON.stringify(clickText)})); if (!el) return false; el.click(); return true; })()`);
  if (!ok) console.error('node not found:', clickText);
  await sleep(1500);
}
const { data } = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(out, Buffer.from(data, 'base64'));
console.log('wrote', out);
ws.close(); chrome.kill();
