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







    await page.evaluate(()=>{window.__pauseLab=true;});if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k117-neutralisation"]');assert.equal(await leaf.count(),1);assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','general','ionreactions']);await leaf.locator('button.start').click();
    await page.locator('#neutral-baseline').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.neutralEvidence),{});
    await page.evaluate(()=>{const l=window.__lab3d;l.setPPE('goggles');l.setPPE('gloves');window.settleNeutral=()=>{for(const v of l.vessels){v.g.position.copy(v.base);v.g.quaternion.identity();l.updateVessel(v,.1,100);}l.renderer.render(l.scene,l.camera);};window.neutralDose=(id,L)=>{const p=l.pipettes.find(p=>p.big),b=l.bottles.find(b=>b.id===id),v=l.vessels.find(v=>v.letter===L);b.open=true;l.pipTake(p,{kind:'bottle',b},3);l.pipGive(p,{kind:'vessel',v},3);l.doEq(v);};window.settleNeutral();});
    for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.equal(await page.locator('#neutral-baseline').count(),1);assert.ok(!(await page.locator('#card').textContent()).includes('x.neutral.'));}
    await page.locator('#neutral-baseline').click();await page.evaluate(()=>{window.neutralDose('water','A');window.neutralDose('naoh','B');window.settleNeutral();});await page.locator('#neutral-compared').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.neutralEvidence.compared),false);await page.locator('#reset').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.neutralEvidence),{});await page.evaluate(()=>window.settleNeutral());
    await page.locator('.ans select').nth(0).selectOption('A');await page.locator('.ans select').nth(1).selectOption('evidence');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('#neutral-baseline').click();await page.evaluate(()=>{window.neutralDose('water','B');window.neutralDose('naoh','A');window.settleNeutral();});await page.locator('#neutral-compared').click();const observed=await page.evaluate(()=>window.__lab3d.TASK.neutralEvidence.compared);assert.equal(observed.length,2);assert.ok(observed[0].pH>1.6&&observed[0].pH<1.8);assert.ok(observed[0].deltaTemperature>.8);assert.ok(observed[1].pH<1.1);assert.ok(observed.every(r=>r.volume===23));
    await page.locator('.ans select').nth(1).selectOption('dilution');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('.ans select').nth(1).selectOption('evidence');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),true);await page.locator('.ans').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec1-neutralisation.png'),fullPage:true});await page.setViewportSize({width:390,height:844});await page.locator('.ans').scrollIntoViewIfNeeded();const bounds=await page.locator('.ans').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=390);await page.screenshot({path:path.join(screenshots,'chemistry-dec1-neutralisation-mobile.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.locator('#reset').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    const point=await page.evaluate(()=>{const l=window.__lab3d;l.setupTask(l.TASKS.find(t=>t.id==='free'));for(const key of ['beaker:A','beaker:B','p10'])l.takeItem(l.ITEMS.find(i=>i.key===key));const a=l.vessels[0],b=l.vessels[1],p=l.pipettes.find(p=>p.big);a.chem={V:40,tot:{Na:4,Cl:4},solv:{ethanol:8},ind:{univ:2},temp:35,acidEq:1,baseEq:1,neutralised:1};a.temp=35;a.neutPrev=1;a.g.position.set(.4,0,-.2);b.g.position.set(.6,0,-.2);window.untouchedWaste=JSON.stringify(b.chem);l.pipTake(p,{kind:'vessel',v:a},5);l.pipGive(p,{kind:'sink'},2);p.g.position.set(.1,.15,.2);p.g.rotation.set(0,0,0);p.g.updateMatrixWorld();l.camera.position.set(.15,.8,1.2);l.controls.target.set(.1,0,0);l.controls.update();l.camera.updateMatrixWorld();l.renderer.render(l.scene,l.camera);const v=p.proxy.getWorldPosition(p.g.position.clone()).project(l.camera),r=l.renderer.domElement.getBoundingClientRect();return{x:r.left+(v.x+1)*r.width/2,y:r.top+(1-v.y)*r.height/2};});await page.mouse.move(point.x,point.y);await page.mouse.down();await page.mouse.move(point.x+20,point.y+10,{steps:3});await page.evaluate(()=>{const l=window.__lab3d,p=l.pipettes.find(p=>p.big);if(!p.held)throw Error('native pipette pickup failed');p.pz=null;p.tg=null;l.ptr.set(.1,0,.2);p.g.position.set(.1,.15,.2);});await page.mouse.up();const waste=await page.evaluate(()=>{const l=window.__lab3d;if(JSON.stringify(l.vessels[1].chem)!==window.untouchedWaste)throw Error('Unrelated sample changed');return{sample:l.vessels[0].chem,waste:l.pipetteWaste,routes:l.pipetteWasteRoutes,remaining:l.pipettes.find(p=>p.big).chem.V};});assert.equal(waste.remaining,0);assert.equal(waste.waste.V,5);assert.equal(waste.routes.sink,2);assert.equal(waste.routes.putDown,3);assert.ok(Math.abs(waste.waste.tot.Na-.5)<1e-8);assert.ok(Math.abs(waste.waste.solv.ethanol-1)<1e-8);assert.equal(waste.waste.temp,35);assert.equal(waste.sample.V+waste.waste.V,40);await page.screenshot({path:path.join(screenshots,'chemistry-dec1-pipette-waste.png'),fullPage:true});await page.locator('#reset').click();assert.equal(await page.evaluate(()=>window.__lab3d.pipetteWaste.V),0);
    assert.deepEqual(errors,[]);console.log(JSON.stringify({observed,waste,errors},null,2));
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
