// Takes the site's screenshots with a local Chrome or Edge over the DevTools protocol (Node 22+, no packages).
// The site must be served first (`node serve.ts --port 8093`). Each entry of shots.json gives a file, a hash path and
// a viewport; phone-sized views are emulated as a touch device so the layout is the real phone layout.
//   node tools/shoot.mjs [--browser <path>] [--port 8093]
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, dflt) => (args.includes(name) ? args[args.indexOf(name) + 1] : dflt);
const browser = opt('--browser', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe');
const sitePort = opt('--port', '8093');
const debugPort = 9333;
const shots = JSON.parse(readFileSync(new URL('../shots.json', import.meta.url), 'utf8'));

const proc = spawn(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${debugPort}`,
  `--user-data-dir=${mkdtempSync(join(tmpdir(), 'shoot-'))}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch { /* browser still starting */ }
    await sleep(200);
  }
  throw new Error('browser did not start');
}

const ws = new WebSocket(await target());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending.set(id, (m) => (m.error ? reject(new Error(`${method}: ${m.error.message}`)) : resolve(m.result)));
  ws.send(JSON.stringify({ id, method, params }));
});

for (const s of shots) {
  const { width, height } = s.viewport;
  const phone = width < 600;
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: phone });
  await send('Emulation.setTouchEmulationEnabled', { enabled: phone });
  await send('Page.navigate', { url: `http://localhost:${sitePort}/${s.path}` });
  await sleep(1500);
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: s.quality ?? 86, clip: { x: 0, y: 0, width, height, scale: 1 } });
  writeFileSync(new URL(`../screenshots/${s.file}`, import.meta.url), Buffer.from(data, 'base64'));
  console.log(`screenshots/${s.file}  ${width}x${height}  ${Math.round((data.length * 3) / 4 / 1024)} KiB`);
}
ws.close();
proc.kill();
