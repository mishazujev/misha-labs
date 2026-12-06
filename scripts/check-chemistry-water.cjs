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
    await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k306-water"]');assert.equal(await leaf.count(),1);
    assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','organic','structure']);await leaf.locator('button.start').click();
    async function downloadReport(format){const pending=page.waitForEvent('download');await page.locator('#report-'+format).click();const d=await pending;return readFileSync(await d.path(),'utf8');}
    const partial=JSON.parse(await downloadReport('json'));assert.equal(partial.status,'in_progress');assert.deepEqual(partial.skillIds,['K3-06']);assert.equal(partial.course,'K3');assert.deepEqual(partial.molecule.atoms,[]);assert.equal(partial.evidence.reference,null);assert.equal(partial.evidence.summary.lonePairs,null);assert.equal(partial.comparisonReference,null);
    const state=()=>page.evaluate(()=>JSON.parse(JSON.stringify(window.__lab3d.TASK.molecule)));
    const answer=async(shape='bent',pairs='twoLone',compare='smaller')=>{for(const [i,v]of [shape,pairs,compare].entries())await page.locator('.ans select').nth(i).selectOption(v);await page.locator('.ans button').click();};
    const pair=async(a,b,button='bond')=>{await page.selectOption('#mol-atom-0',String(a));await page.selectOption('#mol-atom-1',String(b));await page.locator('#mol-'+button).click();};
    assert.equal(await page.locator('#mol-add-C').count(),0);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    await page.locator('#mol-add-H').click();await page.locator('#mol-add-O').click();await page.locator('#mol-add-H').click();await page.locator('#mol-add-H').click();
    let before=await state();await pair(2,2);assert.deepEqual(await state(),before);await pair(2,1);before=await state();await pair(1,2);assert.deepEqual(await state(),before);await pair(1,3);assert.deepEqual(await state(),before);
    await pair(2,3);before=await state();await pair(2,4);assert.deepEqual(await state(),before);assert.match(await page.locator('#mol-status').textContent(),/O ≤ 2/);
    await page.locator('#mol-view-space').click();assert.equal(await page.locator('#mol-canvas').count(),0);assert.equal(await page.locator('#mol-lone-pairs').count(),0);
    await page.selectOption('#mol-atom-0','4');await page.locator('#mol-delete').click();assert.equal(await page.locator('#mol-canvas').count(),1);assert.match(await page.locator('#mol-lone-pairs').textContent(),/two bonding pairs.*two lone pairs/);
    await page.locator('#mol-view-structural').click();assert.equal(await page.locator('#molecule-panel svg line').count(),2);
    await page.locator('#mol-view-dots').click();assert.equal(await page.locator('#molecule-panel svg circle[r="3.5"]').count(),8);assert.equal(await page.locator('[data-electrons="lone-pair"]').count(),4);await page.locator('#molecule-panel svg').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec5-water-dots.png'),fullPage:true});
    await page.locator('#mol-view-space').click();assert.match(await page.locator('#molecule-panel').textContent(),/104.5.*109.5/);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    await page.locator('#mol-rotate').focus();await page.keyboard.press('Enter');assert.equal((await state()).rotated,true);
    await pair(2,1,'unbond');assert.equal((await state()).rotated,false);assert.equal(await page.locator('#mol-canvas').count(),0);await pair(2,1);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);
    for(const view of ['structural','dots','space'])await page.locator('#mol-view-'+view).click();
    // Rotate the actual Three.js camera using its visible canvas, not a debug state edit.
    await page.locator('#mol-canvas').scrollIntoViewIfNeeded();const canvas=await page.locator('#mol-canvas').boundingBox();await page.mouse.move(canvas.x+canvas.width*.4,canvas.y+100);await page.mouse.down();await page.mouse.move(canvas.x+canvas.width*.65,canvas.y+125,{steps:10});await page.mouse.up();assert.equal((await state()).rotated,true);
    before=await state();for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok(!(await page.locator('#card').textContent()).includes('x.water.'));assert.ok(!(await page.locator('#card').textContent()).includes('x.mol.'));assert.deepEqual(await state(),before);}
    await answer('linear');assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await answer('bent','zeroLone');assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await answer('bent','twoLone','same');assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);await answer();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),true);assert.ok(await page.locator('#mol-add-O').isDisabled());

    const graphBefore=await state(),completed=JSON.parse(await downloadReport('json'));assert.equal(completed.status,'complete');assert.equal(completed.evidence.ready,true);assert.equal(completed.evidence.summary.formula,'H2O');assert.equal(completed.evidence.summary.lonePairs,2);assert.equal(completed.evidence.summary.pairs,2);assert.equal(completed.evidence.summary.electrons,4);assert.equal(completed.evidence.reference.angle,104.5);assert.equal(completed.comparisonReference.angle,109.5);assert.deepEqual(completed.answers,{shape:'bent',pairs:'twoLone',compare:'smaller'});assert.deepEqual(completed.path,['High school','Organic chemistry','Molecular structure and isomerism','Build water, explain its bent shape']);
    for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);const md=await downloadReport('md');assert.ok(!/x\.(molReport|waterReport|water|report|mol)\./.test(md));assert.ok(md.includes('H2O'));assert.ok(md.includes('104.5'));assert.ok(md.includes('109.5'));assert.ok(md.includes('K3-06'));const json=JSON.parse(await downloadReport('json'));assert.equal(json.language,lang);assert.deepEqual(json.molecule,completed.molecule);assert.deepEqual(json.evidence,completed.evidence);assert.equal(json.path.length,4);}
    assert.deepEqual(await state(),graphBefore);
    await page.locator('#mol-canvas').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec5-water.png'),fullPage:true});
    await page.setViewportSize({width:390,height:844});await page.locator('#mol-view-dots').click();await page.locator('#molecule-panel svg').scrollIntoViewIfNeeded();const bounds=await page.locator('#molecule-panel').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=390);await page.screenshot({path:path.join(screenshots,'chemistry-dec5-water-mobile.png'),fullPage:true});
    await page.locator('#reset').click();assert.equal((await state()).atoms.length,0);assert.equal((await state()).rotated,false);assert.equal(await page.evaluate(()=>window.__lab3d.TASK.reached),false);assert.equal(await page.locator('#mol-lone-pairs').count(),0);
    await page.locator('#card .procedure-actions button').first().click();await page.locator('[data-lab-id="k306-methane"] button.start').click();assert.equal(await page.locator('#mol-add-O').count(),0);assert.equal(await page.locator('#mol-add-C').count(),1);assert.equal((await state()).atoms.length,0);assert.equal(await page.locator('#mol-lone-pairs').count(),0);
    assert.deepEqual(errors,[]);console.log(JSON.stringify({nativeLab:'k306-water',path:['high','organic','structure'],graph:before,mobileBounds:bounds,errors},null,2));
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
