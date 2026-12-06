const {screenshots,runtimeDir,downloads}=require('./chemistry-artifacts.cjs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { spawn } = require('node:child_process');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createServer } = require('node:net');
(async () => {
  const probe = createServer(); await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
  const port = probe.address().port; await new Promise(resolve => probe.close(resolve));
  const child = spawn(process.execPath, ['server.mjs'], { cwd: path.resolve(__dirname, '../.deploy'), env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', LAB_DATA_DIR: runtimeDir }, stdio: ['ignore', 'pipe', 'pipe'] });
  let browser;
  try {
    await new Promise((resolve, reject) => { const timeout = setTimeout(() => reject(Error('server timeout')), 10000); child.stdout.on('data', data => { if (String(data).includes('running')) { clearTimeout(timeout); resolve(); } }); child.once('exit', code => reject(Error('server exited ' + code))); });
    const base = `http://127.0.0.1:${port}`;
    const moduleResponse = await fetch(base + '/chemistry/lab3d/sample_transfer.mjs');
    assert.equal(moduleResponse.status, 200); assert.match(moduleResponse.headers.get('content-type'), /javascript/);
    browser = await chromium.launch({ channel: 'chrome', headless: true, downloadsPath: downloads, args: ['--enable-webgl', '--use-angle=swiftshader'] });
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { const schedule = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => schedule(t => { if (!window.__pauseLab) cb(t); }); });
    await page.goto(base + '/chemistry/lab3d/lab3d.html');
    await page.waitForFunction(() => !!window.__lab3d, null, { timeout: 60000 });
    await page.selectOption('#lang', 'en');
    const setup = await page.evaluate(() => {
      window.__pauseLab = true; const lab = window.__lab3d;
      lab.setupTask(lab.TASKS.find(x => x.id === 'acidalkali'));
      const a = lab.vessels.find(v => v.letter === 'A'), b = lab.vessels.find(v => v.letter === 'B'), pip = lab.pipettes[0];
      a.chem = { V: 40, cap: 250, tot: { Na: 2, Cl: 2 }, ind: { univ: 1 }, solv: { ethanol: 4 }, acidEq: 2, baseEq: 2 };
      a.temp = 35; a.neutPrev = 2; a.solid = .4;
      b.chem = { V: 248, cap: 250, tot: {}, ind: {}, solv: {} }; b.temp = b.warmLogT = 22; b.neutPrev = 0;
      pip.chem = { V: 0, tot: {}, ind: {} };
      lab.pipTake(pip, { kind: 'vessel', v: a }, 5);
      const delivered = lab.pipGive(pip, { kind: 'vessel', v: b }, 5);
      for (const v of [a, b]) { v.g.position.copy(v.base); v.g.quaternion.identity(); v.level = v.b + (v.H - v.b) * v.chem.V / 250; lab.doEq(v); lab.updateVessel(v, 0, 100); }
      lab.renderer.render(lab.scene, lab.camera);
      const spill = lab.liquidSpills[0];
      window.controlBefore = JSON.stringify(lab.vessels.map(v => ({ chem: v.chem, temp: v.temp, solid: v.solid })));
      return { delivered, pipV: pip.chem.V, target: b.chem.V, spilled: spill.chem.V, Na: a.chem.tot.Na + b.chem.tot.Na + spill.chem.tot.Na, solvent: a.chem.solv.ethanol + b.chem.solv.ethanol + spill.chem.solv.ethanol, visible: spill.mesh.visible, task: lab.TASK.id };
    });
    assert.equal(setup.delivered, 5); assert.equal(setup.pipV, 0); assert.equal(setup.target, 250); assert.equal(setup.spilled, 3);
    assert.equal(setup.Na, 2); assert.equal(setup.solvent, 4); assert.equal(setup.visible, true);
    await page.locator('#inspectorToggle').click();
    await page.locator('#sampleSelect').selectOption('A');
    assert.match(await page.locator('#sampleReport').textContent(), /35[.,]0.*°C/);
    await page.getByRole('button', { name: 'Refresh', exact: true }).click();
    await page.locator('#sampleSelect').selectOption('B');
    assert.match(await page.locator('#sampleReport').textContent(), /250[.,]00 mL/);
    const labels = { en: ['Inspect sample', 'Clean liquid spills'], et: ['Uuri proovi', 'Korista vedelikuleke'], ru: ['Исследовать пробу', 'Убрать пролитую жидкость'], uk: ['Дослідити пробу', 'Прибрати пролиту рідину'] };
    for (const lang of ['et', 'ru', 'uk', 'en']) {
      await page.selectOption('#lang', lang);
      assert.equal(await page.locator('#sampleSelect').getAttribute('aria-label'), labels[lang][0]);
      assert.ok(await page.getByRole('button', { name: labels[lang][1], exact: true }).count());
      await page.locator('#sampleSelect').selectOption('A');
      assert.match(await page.locator('#sampleReport').textContent(), /35[.,]0.*°C/);
    }
    assert.equal(await page.evaluate(() => JSON.stringify(window.__lab3d.vessels.map(v => ({ chem: v.chem, temp: v.temp, solid: v.solid }))) === window.controlBefore), true);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(screenshots,'chemistry-controls-desktop.png'), fullPage: true });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole('button', { name: 'Refresh', exact: true }).click();
    await page.screenshot({ path: path.join(screenshots,'chemistry-controls-mobile.png'), fullPage: true });
    await page.getByRole('button', { name: 'Clean liquid spills', exact: true }).click();
    const cleanup = await page.evaluate(() => {
      const l = window.__lab3d;
      return { count: l.liquidSpills.length, waste: l.cleanedLiquid.V, Na: l.cleanedLiquid.tot.Na, unchanged: JSON.stringify(l.vessels.map(v => ({ chem: v.chem, temp: v.temp, solid: v.solid }))) === window.controlBefore, task: l.TASK.id };
    });
    assert.equal(cleanup.count, 0); assert.equal(cleanup.waste, 3); assert.ok(Math.abs(cleanup.Na - .15) < 1e-10); assert.equal(cleanup.unchanged, true); assert.equal(cleanup.task, setup.task);
    const tiny = await page.evaluate(() => {
      const l = window.__lab3d, b = l.bottles.find(b => b.id === 'water'), v = l.vessels.find(v => v.letter === 'B');
      const shape = b.shape; b.open = true; b.tilt = 80; b.acc = 0; b.shape = { capAt: () => b.V - .1 };
      b.spout.copy(v.g.position); b.spout.y += v.H;
      const before = b.V; l.flowFrom(b, { kind: 'vessel', v }, .2); b.shape = shape;
      const falling = l.drops.length; l.updateDrops(.2, 100);
      return { falling, sourceLoss: before - b.V, spilled: l.liquidSpills.reduce((n,s) => n + s.chem.V, 0), receiver: v.chem.V };
    });
    assert.equal(tiny.falling, 1); assert.ok(Math.abs(tiny.sourceLoss - .05) < 1e-10); assert.equal(tiny.spilled, .05); assert.equal(tiny.receiver, 250);
    await page.getByRole('button', { name: 'Clean liquid spills', exact: true }).click();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.locator('#inspectorClose').click();
    const start = await page.evaluate(() => {
      const l = window.__lab3d, b = l.bottles.find(b => b.id === 'water'), v = l.vessels.find(v => v.letter === 'C');
      v.chem = { V: 0, cap: 250, tot: {}, ind: {}, solv: {} }; v.neutPrev = 0;
      b.open = true; b.docked = true; b.tilt = 120;
      const tg = { kind: 'vessel', v, c: v.g.position.clone(), R: v.Ri }; b.pour = { amt: 0, flowing: false, tg };
      window.capFixture = { b, v, tg }; l.flowFrom(b, tg, .05); l.updateCapControl();
      return { source: b.V, target: v.chem.V };
    });
    assert.ok(start.target > 0);
    await page.getByRole('button', { name: 'Close bottle cap', exact: true }).click();
    const closed = await page.evaluate(() => {
      const l = window.__lab3d, f = window.capFixture;
      for (let i = 0; i < 100; i++) l.flowFrom(f.b, f.tg, .1);
      const took = l.pipTake(l.pipettes[0], { kind: 'bottle', b: f.b }, 1);
      return { source: f.b.V, target: f.v.chem.V, took, manual: f.b.capManual };
    });
    assert.equal(closed.source, start.source); assert.equal(closed.target, start.target); assert.equal(closed.took, 0); assert.equal(closed.manual, true);
    await page.getByRole('button', { name: 'Open bottle cap', exact: true }).click();
    const open = await page.evaluate(() => { const l = window.__lab3d, f = window.capFixture; l.flowFrom(f.b, f.tg, .05); return f.v.chem.V; });
    assert.ok(open > closed.target);
    await page.locator('#reset').click();
    const reset = await page.evaluate(() => ({ spills: window.__lab3d.liquidSpills.length, waste: window.__lab3d.cleanedLiquid.V, cap: window.__lab3d.bottles[0].capManual, drops: window.__lab3d.drops.length }));
    assert.deepEqual(reset, { spills: 0, waste: 0, cap: false, drops: 0 });
    assert.deepEqual(errors, []);
    console.log('PASS packaged sample inspection/refresh in four languages; overflow and waste conservation; real cap control stop/restart; closed-bottle pipetting; reset; desktop/mobile screenshots');
  } finally { if (browser) await browser.close(); child.kill(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
