const { readFileSync } = require('node:fs');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const { spawn } = require('node:child_process');
const { mkdtempSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const { createServer } = require('node:net');
(async () => {
  const probe = createServer(); await new Promise(resolve => probe.listen(0, '127.0.0.1', resolve));
  const port = probe.address().port; await new Promise(resolve => probe.close(resolve));
  const child = spawn(process.execPath, ['server.mjs'], { cwd: path.resolve(__dirname, '../.deploy'), env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', LAB_DATA_DIR: mkdtempSync(path.join(tmpdir(), 'chem-nov22-')) }, stdio: ['ignore', 'pipe', 'pipe'] });
  let browser;
  try {
    await new Promise((resolve, reject) => { const timeout = setTimeout(() => reject(Error('server timeout')), 10000); child.stdout.on('data', data => { if (String(data).includes('running')) { clearTimeout(timeout); resolve(); } }); child.once('exit', code => reject(Error('server exited ' + code))); });
    const base = `http://127.0.0.1:${port}`;
    const moduleResponse = await fetch(base + '/chemistry/lab3d/sample_transfer.mjs');
    assert.equal(moduleResponse.status, 200); assert.match(moduleResponse.headers.get('content-type'), /javascript/);
    browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--enable-webgl', '--use-angle=swiftshader'] });
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => { const schedule = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => schedule(t => { if (!window.__pauseLab) cb(t); }); });
    await page.goto(base + '/chemistry/lab3d/lab3d.html');
    await page.waitForFunction(() => !!window.__lab3d, null, { timeout: 60000 });
    await page.selectOption('#lang', 'en');





    await page.evaluate(()=>{window.__pauseLab=true;});if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();
    const leaf=page.locator('[data-lab-id="k311-mixing"]');assert.equal(await leaf.count(),1);assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','organic','solubility']);await leaf.locator('button.start').click();
    await page.locator('#mixing-baseline').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.mixingEvidence.baseline),false);
    await page.evaluate(()=>{const l=window.__lab3d;if(!document.querySelector('.ppe-goggles'))l.setPPE('goggles');if(!document.querySelector('.ppe-gloves'))l.setPPE('gloves');l.HOOD.fan=true;
      window.settleMix=()=>{for(let i=0;i<200;i++)for(const v of l.vessels){v.g.position.copy(v.base);v.g.quaternion.identity();l.updateVessel(v,.1,100+i*.1);}l.renderer.render(l.scene,l.camera);};
      window.transferMix=(from,to)=>{const p=l.pipettes.find(p=>p.big),src=l.vessels.find(v=>v.letter===from),v=l.vessels.find(v=>v.letter===to);const n=l.pipTake(p,{kind:'vessel',v:src},10);if(Math.abs(n-10)>1e-8)throw Error('native pipette uptake failed');l.pipGive(p,{kind:'vessel',v},10);};window.settleMix();
    });
    for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok((await page.locator('#card').textContent()).includes('K3-11'));assert.equal(await page.locator('#mixing-baseline').count(),1);assert.ok(!(await page.locator('#card').textContent()).includes('x.mixing.'));}
    await page.locator('#mixing-baseline').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.mixingEvidence.baseline.length),4);
    // Wrong solvent destinations fail even if the learner chooses the expected answers.
    await page.evaluate(()=>{window.transferMix('D','A');window.transferMix('C','B');window.settleMix();});await page.locator('#mixing-mixed').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.mixingEvidence.mixed),false);await page.locator('#reset').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.mixingEvidence),{shaken:{}});await page.evaluate(()=>{window.__lab3d.HOOD.fan=true;window.settleMix();});
    await page.locator('.ans select').nth(0).selectOption('one');await page.locator('.ans select').nth(1).selectOption('two');await page.locator('.ans select').nth(2).selectOption('polarity');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    await page.locator('#mixing-baseline').click();await page.evaluate(()=>{window.transferMix('C','A');window.transferMix('D','B');window.settleMix();});await page.locator('#mixing-mixed').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.mixingEvidence.mixed),false);
    for(const L of ['A','B']){await page.locator('#sampleSelect').selectOption(L);await page.getByRole('button',{name:'Shake sample',exact:true}).click();}
    await page.locator('#mixing-mixed').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.mixingEvidence.mixed),false);await page.evaluate(()=>window.settleMix());await page.locator('#mixing-mixed').click();const observed=await page.evaluate(()=>window.__lab3d.TASK.mixingEvidence.mixed);assert.deepEqual(observed.map(r=>r.phaseCount),[1,2,1,1]);assert.deepEqual(observed[1].layers.map(l=>l.id),['water','hexane']);assert.deepEqual(observed.map(r=>r.volume),[30,30,10,10]);
    await page.locator('.ans select').nth(2).selectOption('density');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('.ans select').nth(2).selectOption('polarity');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),true);
    await page.locator('.ans').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(process.env.LAB_SCREENSHOT_DIR||tmpdir(),'chemistry-nov29-miscibility.png'),fullPage:true});await page.setViewportSize({width:390,height:844});await page.locator('.ans').scrollIntoViewIfNeeded();const bounds=await page.locator('.ans').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=390);await page.screenshot({path:path.join(process.env.LAB_SCREENSHOT_DIR||tmpdir(),'chemistry-nov29-miscibility-mobile.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.locator('#reset').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    // Physical pointer pickup establishes the same native carry state as a learner.
    const point=await page.evaluate(()=>{const l=window.__lab3d;l.setupTask(l.TASKS.find(t=>t.id==='free'));for(const key of ['jar','spatula','beaker:A'])l.takeItem(l.ITEMS.find(x=>x.key===key));l.camera.position.set(.15,.8,1.2);l.controls.target.set(.1,0,0);l.controls.update();l.camera.updateMatrixWorld();l.spatula.g.position.copy(l.spatula.home);l.spatula.g.updateMatrixWorld();l.renderer.render(l.scene,l.camera);const v=l.spatula.proxy.getWorldPosition(l.spatula.g.position.clone()).project(l.camera),r=l.renderer.domElement.getBoundingClientRect();const point={x:r.left+(v.x+1)*r.width/2,y:r.top+(1-v.y)*r.height/2};const hit=l.pickAt({clientX:point.x,clientY:point.y});if(hit?.object.userData.obj!==l.spatula)throw Error('fixture pickup hit '+hit?.object.userData.obj?.kind+' '+JSON.stringify(point));return point;});
    await page.mouse.move(point.x,point.y);await page.mouse.down();await page.mouse.move(point.x+20,point.y+10,{steps:3});assert.equal(await page.evaluate(()=>window.__lab3d.spatula.held),true);
    const stock=await page.evaluate(()=>{const l=window.__lab3d,o=l.spatula,a=l.vessels.find(v=>v.letter==='A');a.g.position.set(-.1,0,.15);a.tilt=0;a.chem.V=10;const states=[],record=()=>{const s=l.stockSaltInventory(l.JAR,o,l.vessels,l.GR,l.solidSpills,l.solidWaste);if(Math.abs(s.total-20)>1e-8)throw Error('stock mass changed '+JSON.stringify(s));states.push(s);};
      record();l.ptr.set(l.JAR.x,0,l.JAR.z);l.updateSpatula(o,10);if(Math.abs(o.grams-1.6)>1e-8)throw Error('native finite scoop failed');record();l.ptr.copy(a.g.position);l.updateSpatula(o,1);record();l.updateGrains(.2);record();l.updateSpatula(o,1);a.g.position.x=-.4;l.updateGrains(.2);record();l.ptr.set(.55,0,0);l.updateSpatula(o,1);l.updateGrains(.2);record();
      l.discardSpatulaSalt(o,l.solidWaste);record();l.ptr.set(l.JAR.x,0,l.JAR.z);for(let i=0;i<20;i++){l.updateSpatula(o,10);if(l.JAR.grams>0)l.discardSpatulaSalt(o,l.solidWaste);record();}if(l.JAR.grams>1e-8)throw Error('stock did not exhaust');const carried=o.grams;l.updateSpatula(o,10);if(o.grams!==carried)throw Error('empty jar generated salt');record();l.updateSaltStock();l.updateBenchStatus();return{states,emptyVisible:l.JAR.salt.visible};});assert.equal(stock.emptyVisible,false);assert.ok(stock.states.some(s=>s.bench>0)&&stock.states.some(s=>s.sink>0));
    await page.mouse.up();const released=await page.evaluate(()=>{const l=window.__lab3d;return l.stockSaltInventory(l.JAR,l.spatula,l.vessels,l.GR,l.solidSpills,l.solidWaste);});assert.equal(released.carried,0);assert.ok(released.collected>stock.states.at(-1).collected);assert.ok(Math.abs(released.total-20)<1e-8);await page.getByRole('button',{name:'Collect spilled NaCl',exact:true}).click();await page.screenshot({path:path.join(process.env.LAB_SCREENSHOT_DIR||tmpdir(),'chemistry-nov29-finite-stock.png'),fullPage:true});await page.locator('#reset').click();assert.equal(await page.evaluate(()=>window.__lab3d.JAR.grams),20);assert.equal(await page.evaluate(()=>window.__lab3d.spatula.grams),0);assert.equal(await page.evaluate(()=>window.__lab3d.solidWaste.collected+window.__lab3d.solidWaste.sink+window.__lab3d.solidSpills.length),0);
    assert.deepEqual(errors,[]);console.log(JSON.stringify({observed,stock:{checks:stock.states.length,initial:stock.states[0],final:stock.states.at(-1),emptyVisible:stock.emptyVisible},errors},null,2));
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
