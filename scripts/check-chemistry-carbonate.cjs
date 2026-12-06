const {screenshots,runtimeDir,downloads}=require('./chemistry-artifacts.cjs');
const { readFileSync } = require('node:fs');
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






    await page.evaluate(()=>{window.__pauseLab=true;});if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();
    const leaf=page.locator('[data-lab-id="k117-carbonate"]');assert.equal(await leaf.count(),1);assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','general','ionreactions']);await leaf.locator('button.start').click();
    await page.locator('#carbonate-baseline').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.carbonateEvidence),{});
    await page.evaluate(()=>{const l=window.__lab3d;if(!document.querySelector('.ppe-goggles'))l.setPPE('goggles');if(!document.querySelector('.ppe-gloves'))l.setPPE('gloves');window.settleCarbonate=(seconds=3)=>{for(let i=0;i<seconds*10;i++)for(const v of l.vessels){v.g.position.copy(v.base);v.g.quaternion.identity();l.updateVessel(v,.1,100+i*.1);}l.renderer.render(l.scene,l.camera);};window.acidDose=(L,n)=>{const p=l.pipettes.find(p=>p.big),b=l.bottles.find(b=>b.id==='hcl'),v=l.vessels.find(v=>v.letter===L);b.open=true;l.pipTake(p,{kind:'bottle',b},n);l.pipGive(p,{kind:'vessel',v},n);l.doEq(v);};window.settleCarbonate();});
    for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok((await page.locator('#card').textContent()).includes('K1-17'));assert.equal(await page.locator('#carbonate-acid').count(),1);assert.ok(!(await page.locator('#card').textContent()).includes('x.carbonate.'));}
    // Wrong dose in A cannot manufacture a completed comparison.
    await page.locator('#carbonate-baseline').click();await page.evaluate(()=>{window.acidDose('A',5);window.acidDose('B',10);window.settleCarbonate();});await page.locator('#carbonate-acid').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.carbonateEvidence.acid),false);await page.locator('#reset').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.carbonateEvidence),{});assert.equal(await page.evaluate(()=>window.__lab3d.vessels.find(v=>v.letter==='A').co2Released),0);await page.evaluate(()=>window.settleCarbonate());
    await page.locator('.ans select').nth(0).selectOption('A');await page.locator('.ans select').nth(1).selectOption('correct');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    await page.locator('#carbonate-baseline').click();await page.evaluate(()=>{window.acidDose('A',10);window.settleCarbonate();});await page.locator('#carbonate-acid').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.carbonateEvidence.acid),false);await page.evaluate(()=>{window.acidDose('B',10);window.settleCarbonate(40);});await page.locator('#carbonate-acid').click();const observed=await page.evaluate(()=>window.__lab3d.TASK.carbonateEvidence.acid);assert.equal(observed.length,2);assert.ok(observed[0].co2Released>.9&&observed[0].co2Released<1);assert.equal(observed[1].co2Released,0);assert.ok(observed.every(r=>r.volume===30));assert.ok(Math.abs(observed[0].totalCarbon-2)<1e-8);assert.ok(await page.evaluate(()=>window.__lab3d.vessels.find(v=>v.letter==='A').gas<1e-5));
    await page.locator('.ans select').nth(0).selectOption('B');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('.ans select').nth(0).selectOption('A');await page.locator('.ans select').nth(1).selectOption('wrong');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('.ans select').nth(1).selectOption('correct');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),true);
    await page.locator('.ans').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-nov30-carbonate.png'),fullPage:true});await page.setViewportSize({width:390,height:844});await page.locator('.ans').scrollIntoViewIfNeeded();const bounds=await page.locator('.ans').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=390);await page.screenshot({path:path.join(screenshots,'chemistry-nov30-carbonate-mobile.png'),fullPage:true});await page.locator('#reset').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.carbonateEvidence),{});assert.equal(await page.evaluate(()=>window.__lab3d.vessels.reduce((n,v)=>n+v.co2Released,0)),0);
    assert.deepEqual(errors,[]);console.log(JSON.stringify({observed,errors},null,2));
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
