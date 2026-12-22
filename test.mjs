// Headless logic checks: loads game/index.html?test=1 in Chromium and
// verifies every in-page assertion passes (track, grid, AI, drift
// charge/boost, items, oil, 3-lap finish, standings).
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

function findChrome() {
  const candidates = [process.env.CHROME_BIN].filter(Boolean);
  const cache = join(homedir(), '.cache', 'ms-playwright');
  if (existsSync(cache)) {
    for (const dir of readdirSync(cache)) {
      candidates.push(join(cache, dir, 'chrome-headless-shell-linux64', 'chrome-headless-shell'));
      candidates.push(join(cache, dir, 'chrome-linux64', 'chrome'));
    }
  }
  candidates.push('chromium', 'chromium-browser', 'google-chrome');
  for (const c of candidates) if (c.includes('/') ? existsSync(c) : true) return c;
  throw new Error('no Chromium binary found; set CHROME_BIN');
}

const url = 'file://' + join(here, 'game', 'index.html') + '?test=1';
const dom = execFileSync(findChrome(), [
  '--headless', '--disable-gpu', '--no-sandbox',
  '--virtual-time-budget=5000', '--dump-dom', url,
], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });

const match = dom.match(/<div id="test-results">([\s\S]*?)<\/div>/);
if (!match) { console.error('FAIL: no test results in DOM'); process.exit(1); }
const lines = match[1].trim().split('\n');
for (const line of lines) console.log(line);
const failed = lines.filter(l => l.startsWith('FAIL'));
if (failed.length) { console.error(failed.length + ' assertion(s) failed'); process.exit(1); }
console.log('all kart-racer checks passed');
