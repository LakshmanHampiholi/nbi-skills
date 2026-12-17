// Finds a Chrome/Chromium and uses it headless: screenshots (shot) and DOM dumps (dump). No npm packages needed.
// Set CHROME=/path/to/chrome to force one. Works on macOS, Linux and the Claude.ai sandbox (/opt/pw-browsers).
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
function find() {
  const c = [process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser'];
  for (const dir of ['/opt/pw-browsers', path.join(os.homedir(), '.cache/ms-playwright'), path.join(os.homedir(), 'Library/Caches/ms-playwright')]) {
    let subs = []; try { subs = fs.readdirSync(dir).filter(d => /^chromium/.test(d)); } catch { continue; }
    for (const d of subs) for (const s of ['chrome-linux/chrome', 'chrome-linux64/chrome', 'chrome-linux/headless_shell', 'chrome-headless-shell-linux64/chrome-headless-shell',
      'chrome-mac/Chromium.app/Contents/MacOS/Chromium', 'chrome-mac-arm64/Chromium.app/Contents/MacOS/Chromium']) c.push(path.join(dir, d, s));
  }
  for (const n of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome']) try { c.push(execFileSync('which', [n], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()); } catch {}
  return c.find(p => p && fs.existsSync(p));
}
const base = () => { const bin = find(); if (!bin) throw new Error('No Chrome/Chromium found. Install one or set CHROME=/path/to/chrome. (The SVG/HTML files are still written; open them in any browser.)');
  const flags = ['--headless', '--disable-gpu', '--hide-scrollbars', '--mute-audio'];
  if (process.getuid && process.getuid() === 0) flags.push('--no-sandbox');
  return [bin, flags]; };
const url = f => /^(file|https?):/.test(f) ? f : 'file://' + path.resolve(f);
// shot('page.html', 'out.png', width, height, scale): a screenshot of the page.
function shot(file, png, w, h, scale = 2) { const [bin, flags] = base();
  execFileSync(bin, [...flags, `--force-device-scale-factor=${scale}`, `--window-size=${Math.ceil(w)},${Math.ceil(h)}`, '--virtual-time-budget=4000', '--screenshot=' + path.resolve(png), url(file)], { stdio: 'ignore', timeout: 120000 });
  return png; }
// dump('page.html'): the DOM after scripts ran (used by the motion audit).
function dump(file, budget = 20000) { const [bin, flags] = base();
  return execFileSync(bin, [...flags, `--virtual-time-budget=${budget}`, '--dump-dom', url(file)], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 27, timeout: 180000 }); }
module.exports = { find, shot, dump };
if (require.main === module) console.log(find() || 'no Chrome found');
