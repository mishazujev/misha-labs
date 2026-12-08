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











    await page.evaluate(()=>window.__pauseLab=true);
    if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();
    await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k306-ammonia"]');assert.equal(await leaf.count(),1);
    assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','organic','structure']);await leaf.locator('button.start').click();
    const state=()=>page.evaluate(()=>JSON.parse(JSON.stringify(window.__lab3d.TASK.molecule)));
    const downloadReport=async format=>{const pending=page.waitForEvent('download');await page.locator('#report-'+format).click();const d=await pending;return readFileSync(await d.path(),'utf8');};
    const partial=JSON.parse(await downloadReport('json'));assert.equal(partial.labId,'k306-ammonia');assert.deepEqual(partial.skillIds,['K3-06']);assert.equal(partial.path.length,4);assert.equal(partial.evidence.reference,null);assert.equal(partial.evidence.summary.lonePairs,null);
    const answer=async(shape='pyramidal',lone='one',regions='fourRegions')=>{for(const [i,v]of [shape,lone,regions].entries())await page.locator('.ans select').nth(i).selectOption(v);await page.locator('.ans button').click();};
    const pair=async(a,b,button='bond')=>{await page.selectOption('#mol-atom-0',String(a));await page.selectOption('#mol-atom-1',String(b));await page.locator('#mol-'+button).click();};
    assert.equal(await page.locator('#mol-add-C').count(),0);assert.equal(await page.locator('#mol-add-O').count(),0);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    for(const element of ['H','N','H','H','H'])await page.locator('#mol-add-'+element).click();let before=await state();await pair(2,2);assert.deepEqual(await state(),before);
    await pair(2,1);before=await state();await pair(1,2);assert.deepEqual(await state(),before);await pair(1,3);assert.deepEqual(await state(),before);for(const h of [3,4])await pair(2,h);
    before=await state();await pair(2,5);assert.deepEqual(await state(),before);assert.match(await page.locator('#mol-status').textContent(),/N ≤ 3/);
    await page.locator('#mol-view-space').click();assert.equal(await page.locator('#mol-canvas').count(),0);assert.equal(await page.locator('#mol-lone-pairs').count(),0);
    await page.selectOption('#mol-atom-0','5');await page.locator('#mol-delete').click();assert.equal(await page.locator('#mol-canvas').count(),1);assert.match(await page.locator('#mol-lone-pairs').textContent(),/three bonding pairs.*one lone pair/);
    await page.locator('#mol-view-structural').click();assert.equal(await page.locator('#molecule-panel svg line').count(),3);
    await page.locator('#mol-view-dots').click();assert.equal(await page.locator('#molecule-panel svg circle[r="3.5"]').count(),8);assert.equal(await page.locator('[data-electrons="lone-pair"]').count(),2);
    await page.locator('#mol-view-space').click();assert.match(await page.locator('#molecule-panel').textContent(),/107/);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    await page.locator('#mol-rotate').focus();await page.keyboard.press('Enter');assert.equal((await state()).rotated,true);await pair(2,3,'unbond');assert.equal((await state()).rotated,false);assert.equal(await page.locator('#mol-canvas').count(),0);assert.equal(await page.locator('#mol-lone-pairs').count(),0);await pair(2,3);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    for(const view of ['structural','dots','space'])await page.locator('#mol-view-'+view).click();
    await page.locator('#mol-canvas').scrollIntoViewIfNeeded();const canvas=await page.locator('#mol-canvas').boundingBox();await page.mouse.move(canvas.x+canvas.width*.4,canvas.y+100);await page.mouse.down();await page.mouse.move(canvas.x+canvas.width*.65,canvas.y+125,{steps:10});await page.mouse.up();assert.equal((await state()).rotated,true);
    before=await state();for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok(!(await page.locator('#card').textContent()).includes('x.ammonia.'));assert.ok(!(await page.locator('#card').textContent()).includes('x.mol.'));assert.deepEqual(await state(),before);}
    await answer('planar');assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await answer('pyramidal','three');assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await answer('pyramidal','one','threeRegions');assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),true);
    const completed=JSON.parse(await downloadReport('json'));assert.equal(completed.status,'complete');assert.equal(completed.evidence.ready,true);assert.equal(completed.evidence.summary.pairs,3);assert.equal(completed.evidence.summary.electrons,6);assert.equal(completed.evidence.summary.lonePairs,1);assert.equal(completed.evidence.reference.angle,107);assert.equal(completed.modelLimits.lonePairModel,'validated_neutral_ammonia_only');const reportBefore=await state();for(const lang of ['en','et','ru','uk']){await page.selectOption('#lang',lang);const md=await downloadReport('md');assert.ok(md.includes('K3-06'));assert.ok(md.includes('107°'));assert.ok(!/x\.(?:mol|ammonia|report)/.test(md));const pairLabels={en:'Nitrogen lone pairs: 1',et:'Lämmastiku vabad paarid: 1',ru:'Неподелённые пары азота: 1',uk:'Неподілені пари азоту: 1'};assert.ok(md.includes(pairLabels[lang]));assert.deepEqual(await state(),reportBefore);}await page.selectOption('#lang','en');
    await page.locator('#mol-canvas').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec6-ammonia.png'),fullPage:true});await page.locator('#reset').click();assert.equal((await state()).atoms.length,0);assert.equal((await state()).rotated,false);assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    const mobileContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});const mobile=await mobileContext.newPage();mobile.on('pageerror',e=>errors.push(e.message));await mobile.addInitScript(()=>{const schedule=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>schedule(t=>{if(!window.__pauseLab)cb(t);});});
    await mobile.goto(base+'/chemistry/lab3d/lab3d.html');await mobile.waitForFunction(()=>!!window.__lab3d,null,{timeout:60000});assert.equal(await mobile.evaluate(()=>document.documentElement.clientWidth),390);await mobile.evaluate(()=>window.__pauseLab=true);await mobile.selectOption('#lang','en');if(await mobile.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await mobile.locator('#inspectorToggle').click();await mobile.locator('#card .procedure-actions button').first().click();await mobile.locator('[data-lab-id="k306-ammonia"] button.start').click();
    for(const element of ['N','H','H','H'])await mobile.locator('#mol-add-'+element).click();for(const h of [2,3,4]){await mobile.selectOption('#mol-atom-0','1');await mobile.selectOption('#mol-atom-1',String(h));await mobile.locator('#mol-bond').click();}for(const view of ['structural','dots','space'])await mobile.locator('#mol-view-'+view).click();await mobile.locator('#mol-rotate').click();for(const[i,v]of ['pyramidal','one','fourRegions'].entries())await mobile.locator('.ans select').nth(i).selectOption(v);await mobile.locator('.ans button').click();assert.equal(await mobile.evaluate(()=>window.__lab3d.TASK.reached),true);await mobile.locator('#mol-view-dots').click();await mobile.locator('#molecule-panel svg').scrollIntoViewIfNeeded();const bounds=await mobile.locator('#molecule-panel').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=390);assert.equal(await mobile.locator('[data-electrons="lone-pair"]').count(),2);await mobile.screenshot({path:path.join(screenshots,'chemistry-dec6-ammonia-mobile.png'),fullPage:true});await mobile.locator('#reset').click();assert.equal(await mobile.evaluate(()=>window.__lab3d.TASK.molecule.atoms.length),0);await mobileContext.close();
    assert.deepEqual(errors,[]);console.log(JSON.stringify({nativeLab:'k306-ammonia',path:['high','organic','structure'],graph:before,trueMobileViewport:390,mobileBounds:bounds,errors},null,2));
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
