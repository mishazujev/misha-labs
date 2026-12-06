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







    await page.evaluate(()=>{window.__pauseLab=true;});if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k117-agcl-series"]');assert.equal(await leaf.count(),1);assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','general','ionreactions']);await leaf.locator('button.start').click();

    async function downloadReport(format){const pending=page.waitForEvent('download');await page.locator('#report-'+format).click();const d=await pending;return readFileSync(await d.path(),'utf8');}
    const partial=JSON.parse(await downloadReport('json'));assert.equal(partial.status,'in_progress');assert.deepEqual(partial.skillIds,['K1-17']);assert.deepEqual(partial.observations,{});
    await page.locator('#agcl-series-baseline').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.agclSeriesEvidence),{});await page.evaluate(()=>{const l=window.__lab3d;l.setPPE('goggles');l.setPPE('gloves');window.settleSeries=()=>{for(const v of l.vessels){v.g.position.copy(v.base);v.g.quaternion.identity();l.doEq(v);for(let i=0;i<30;i++)l.updateVessel(v,.1,100+i*.1);}l.renderer.render(l.scene,l.camera);};window.seriesSilver=(L)=>{const p=l.pipettes.find(p=>p.big),c=l.vessels.find(v=>v.letter==='C'),v=l.vessels.find(v=>v.letter===L);l.pipTake(p,{kind:'vessel',v:c},5);l.pipGive(p,{kind:'vessel',v},5);};window.seriesWater=()=>{const p=l.pipettes.find(p=>p.big),b=l.bottles.find(b=>b.id==='water'),v=l.vessels.find(v=>v.letter==='B');b.open=true;l.pipTake(p,{kind:'bottle',b},5);l.pipGive(p,{kind:'vessel',v},5);};window.settleSeries();});
    for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.equal(await page.locator('#agcl-series-first').count(),1);assert.ok(!(await page.locator('#card').textContent()).includes('x.agclSeries.'));}
    await page.locator('#agcl-series-baseline').click();await page.evaluate(()=>{window.seriesSilver('B');window.settleSeries();});await page.locator('#agcl-series-first').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.agclSeriesEvidence.first),false);await page.locator('#reset').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.agclSeriesEvidence),{});await page.evaluate(()=>window.settleSeries());
    await page.locator('.ans select').nth(0).selectOption('chloride');await page.locator('.ans select').nth(1).selectOption('plateau');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('#agcl-series-baseline').click();await page.evaluate(()=>{window.seriesSilver('A');window.settleSeries();});await page.locator('#agcl-series-first').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.agclSeriesEvidence.first),false);await page.evaluate(()=>{window.seriesWater();window.settleSeries();});await page.locator('#agcl-series-first').click();assert.ok(await page.evaluate(()=>window.__lab3d.TASK.agclSeriesEvidence.first));await page.locator('#agcl-series-excess').click();assert.equal(await page.evaluate(()=>!!window.__lab3d.TASK.agclSeriesEvidence.excess),false);
    for(const stage of ['equivalent','excess']){await page.evaluate(()=>{window.seriesSilver('A');window.seriesWater();window.settleSeries();});await page.locator('#agcl-series-'+stage).click();assert.ok(await page.evaluate(stage=>window.__lab3d.TASK.agclSeriesEvidence[stage],stage));}
    const evidence=await page.evaluate(()=>window.__lab3d.TASK.agclSeriesEvidence);for(const stage of ['first','equivalent','excess']){const [a,b,c]=evidence[stage];assert.ok(Math.abs(a.precipitate+a.dissolvedSilver+c.silverTotal-2)<1e-8);assert.ok(Math.abs(a.precipitate+a.dissolvedChloride-1)<1e-8);assert.equal(b.precipitate,0);assert.equal(a.volume,b.volume);}assert.ok(evidence.first[0].precipitate>.49&&evidence.first[0].precipitate<.51);assert.ok(evidence.excess[0].precipitate-evidence.equivalent[0].precipitate<.002);assert.ok(evidence.excess[0].dissolvedSilver>.49);assert.equal(evidence.excess[2].volume,5);
    await page.locator('.ans select').nth(0).selectOption('silver');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('.ans select').nth(0).selectOption('chloride');await page.locator('.ans select').nth(1).selectOption('settling');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await page.locator('.ans select').nth(1).selectOption('plateau');await page.locator('.ans button').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),true);

    const chemistryBefore=await page.evaluate(()=>JSON.stringify(window.__lab3d.vessels.map(v=>v.chem)));
    const completed=JSON.parse(await downloadReport('json'));assert.equal(completed.status,'complete');assert.deepEqual(Object.keys(completed.observations),['baseline','first','equivalent','excess']);assert.deepEqual(completed.path.length,4);assert.deepEqual(completed.skillIds,['K1-17']);assert.equal(completed.doseProgression.length,3);assert.equal(completed.doseProgression[2].donorVolume,5);assert.equal(completed.doseProgression[0].volume,5);assert.equal(completed.answers.limit,'chloride');assert.ok(completed.observations.excess[0].dissolvedSilver>.49);assert.equal(completed.observations.excess[1].precipitate,0);
    for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);const md=await downloadReport('md');assert.ok(!/x\.(report|agclSeries)\./.test(md));assert.ok(md.includes('mmol'));assert.ok(md.includes('0.5'));assert.equal(md.split('## ').length,8);const json=JSON.parse(await downloadReport('json'));assert.equal(json.language,lang);assert.deepEqual(json.observations,completed.observations);assert.equal(json.path.length,4);}
    assert.equal(await page.evaluate(()=>JSON.stringify(window.__lab3d.vessels.map(v=>v.chem))),chemistryBefore);
    await page.locator('.ans').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec2-agcl-series.png'),fullPage:true});await page.setViewportSize({width:390,height:844});await page.locator('.ans').scrollIntoViewIfNeeded();const bounds=await page.locator('.ans').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=390);await page.screenshot({path:path.join(screenshots,'chemistry-dec2-agcl-series-mobile.png'),fullPage:true});await page.setViewportSize({width:1440,height:1000});await page.locator('#reset').click();assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.agclSeriesEvidence),{});assert.equal(await page.evaluate(()=>window.__lab3d.vessels.find(v=>v.letter==='C').chem.V),20);
    const returns=await page.evaluate(()=>{const l=window.__lab3d,p=l.pipettes.find(p=>p.big),c=l.vessels.find(v=>v.letter==='C'),a=l.vessels.find(v=>v.letter==='A'),b=l.bottles.find(b=>b.id==='water');l.pipTake(p,{kind:'vessel',v:c},5);const original=JSON.stringify(p.chem),stock=b.V;const results=[];for(const open of [false,true]){b.open=open;const moved=l.pipGive(p,{kind:'bottle',b},2);if(moved!==0||JSON.stringify(p.chem)!==original||b.V!==stock)throw Error('stock return changed chemistry');results.push(moved);}if(document.querySelector('#stockReturnStatus').hidden)throw Error('blocked-return feedback hidden');l.pipGive(p,{kind:'vessel',v:a},2);if(!document.querySelector('#stockReturnStatus').hidden)throw Error('feedback not cleared after valid delivery');l.pipGive(p,{kind:'sink'},3);return{results,stockBefore:stock,stockAfter:b.V,carried:p.chem.V,silver:c.chem.tot.Ag+a.chem.tot.Ag+l.pipetteWaste.tot.Ag};});assert.deepEqual(returns.results,[0,0]);assert.equal(returns.stockAfter,returns.stockBefore);assert.equal(returns.carried,0);assert.ok(Math.abs(returns.silver-2)<1e-8);
    assert.deepEqual(errors,[]);console.log(JSON.stringify({evidence,returns,errors},null,2));
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
