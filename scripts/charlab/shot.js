const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2400, height: 1000 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.setContent('<body style="margin:0"></body>'); await p.addScriptTag({ path: __dirname + '/out.js' });
  await p.waitForFunction(() => window.DONE, null, { timeout: 10000 }).catch(() => {});
  await p.screenshot({ path: process.argv[2] }); await b.close(); })();
