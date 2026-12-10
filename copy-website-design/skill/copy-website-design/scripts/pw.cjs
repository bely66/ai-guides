// Shared helper: find Playwright and a browser.
// Playwright is looked up next to this script, then in the current folder.
// Browser: Playwright's own Chromium; if it is not installed, Chrome from CHROME_PATH or the system.
const path = require('path');
const fs = require('fs');
const { createRequire } = require('module');

function loadPlaywright() {
  const tries = [() => require('playwright'), () => createRequire(path.join(process.cwd(), 'x.js'))('playwright'),
    () => require('playwright-core'), () => createRequire(path.join(process.cwd(), 'x.js'))('playwright-core')];
  for (const t of tries) { try { return t(); } catch (e) {} }
  console.error('Playwright not found. In your project folder run:\n  npm i -D playwright && npx playwright install chromium\nthen run this script again from that folder.');
  process.exit(3);
}

async function launch(pw) {
  const args = ['--no-sandbox', '--disable-dev-shm-usage'];
  try { return await pw.chromium.launch({ args }); } catch (e) {
    const cands = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].filter(Boolean);
    for (const p of cands) if (fs.existsSync(p)) return pw.chromium.launch({ executablePath: p, args });
    console.error('No browser found. Run: npx playwright install chromium  (or set CHROME_PATH)');
    throw e;
  }
}

module.exports = { loadPlaywright, launch };
