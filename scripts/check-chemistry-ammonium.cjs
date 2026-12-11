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

    const errors=[];
    for(const mobile of [false,true]){
      const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile});
      const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
      await page.addInitScript(()=>{const schedule=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>schedule(t=>{if(!window.__pauseLab)cb(t);});});
      await page.goto(base+'/chemistry/lab3d/lab3d.html');await page.waitForFunction(()=>!!window.__lab3d,null,{timeout:60000});assert.equal(await page.evaluate(()=>document.documentElement.clientWidth),mobile?390:1440);await page.selectOption('#lang','en');await page.evaluate(()=>window.__pauseLab=true);
      if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();
      await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k306-ammonium"]');assert.equal(await leaf.count(),1);
      assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','organic','structure']);
      const topic=leaf.locator('xpath=ancestor::details[1]');await topic.locator(':scope > summary').click();assert.equal(await leaf.isVisible(),false);await topic.locator(':scope > summary').focus();await page.keyboard.press('Enter');assert.equal(await leaf.isVisible(),true);await leaf.locator('button.start').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.id),'k306-ammonium');
      const state=()=>page.evaluate(()=>JSON.parse(JSON.stringify(window.__lab3d.TASK.molecule)));
      const downloadReport=async format=>{const pending=page.waitForEvent('download');await page.locator('#report-'+format).click();const d=await pending;return readFileSync(await d.path(),'utf8');};const partial=JSON.parse(await downloadReport('json'));assert.equal(partial.labId,'k306-ammonium');assert.deepEqual(partial.skillIds,['K3-06']);assert.equal(partial.neutralComparison,null);assert.equal(partial.evidence.ready,false);assert.equal(partial.evidence.reference,null);
      const pair=async(a,b,button='bond')=>{await page.selectOption('#mol-atom-0',String(a));await page.selectOption('#mol-atom-1',String(b));await page.locator('#mol-'+button).click();};
      const charge=async(id,value)=>{await page.selectOption('#mol-atom-0',String(id));await page.locator('#mol-charge-'+value).click();};
      const views=async()=>{for(const v of ['structural','dots','space'])await page.locator('#mol-view-'+v).click();};
      const answer=async(values=['tetrahedral','plusOne','fourNone','replaced'])=>{for(const[i,v]of values.entries())await page.locator('.ans select').nth(i).selectOption(v);await page.locator('.ans button').click();};
      const complete=()=>page.evaluate(()=>window.__lab3d.TASK.reached);
      // A correctly charged/inspected ion alone is insufficient without the learner's neutral comparison.
      for(const a of ['N','H','H','H','H'])await page.locator('#mol-add-'+a).click();await charge(1,1);for(const h of [2,3,4,5])await pair(1,h);await views();await page.locator('#mol-rotate').click();await answer();assert.equal(await complete(),false);const ionOnly=JSON.parse(await downloadReport('json'));assert.equal(ionOnly.evidence.graphReady,true);assert.equal(ionOnly.evidence.comparisonReady,false);assert.equal(ionOnly.evidence.ready,false);assert.equal(ionOnly.neutralComparison,null);
      await page.locator('#reset').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.neutralNitrogen),null);
      await page.locator('#mol-record-neutral').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.neutralNitrogen),null);
      for(const a of ['H','N','H','H'])await page.locator('#mol-add-'+a).click();let before=await state();await charge(1,1);assert.deepEqual(await state(),before);assert.match(await page.locator('#mol-status').textContent(),/Only neutral atoms/);
      await pair(2,2);assert.deepEqual(await state(),before);for(const h of [1,3,4])await pair(2,h);before=await state();await pair(2,1);assert.deepEqual(await state(),before);
      await page.locator('#mol-record-neutral').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.neutralNitrogen),null);
      await views();assert.equal(await page.locator('#mol-canvas').count(),1);await page.locator('#mol-rotate').focus();await page.keyboard.press('Enter');await page.locator('#mol-record-neutral').click();
      const saved=await page.evaluate(()=>JSON.parse(JSON.stringify(window.__lab3d.TASK.neutralNitrogen)));assert.equal(saved.atoms.length,4);assert.equal(saved.rotated,true);assert.match(await page.locator('#mol-neutral-comparison').textContent(),/NH3.*0.*3.*1/);
      await page.locator('#mol-add-H').click();before=await state();await pair(2,5);assert.deepEqual(await state(),before);assert.match(await page.locator('#mol-status').textContent(),/neutral N ≤ 3/);
      await charge(2,1);assert.deepEqual((await state()).views,{});assert.equal((await state()).rotated,false);assert.equal(await page.locator('#mol-canvas').count(),0);assert.equal(await page.locator('#mol-lone-pairs').count(),0);assert.match(await page.locator('#mol-total-charge').textContent(),/\+1/);await pair(2,5);
      before=await state();await charge(2,0);assert.deepEqual(await state(),before);await page.locator('#mol-add-H').click();assert.equal(await page.locator('#mol-canvas').count(),0);await page.selectOption('#mol-atom-0','6');await page.locator('#mol-delete').click();
      await page.locator('#mol-view-structural').click();assert.equal(await page.locator('#molecule-panel svg line').count(),4);assert.ok((await page.locator('#molecule-panel svg').textContent()).includes('N⁺'));
      await page.locator('#mol-view-dots').click();assert.equal(await page.locator('#molecule-panel svg circle[r="3.5"]').count(),8);assert.equal(await page.locator('[data-electrons="lone-pair"]').count(),0);assert.match(await page.locator('#mol-lone-pairs').textContent(),/four bonding pairs.*no nitrogen lone pair/);
      await page.locator('#mol-view-space').click();await page.locator('#mol-rotate').click();await pair(2,5,'unbond');assert.equal((await state()).rotated,false);assert.equal(await page.locator('#mol-canvas').count(),0);await pair(2,5);await answer();assert.equal(await complete(),false);await views();
      if(mobile){await page.locator('#mol-rotate').focus();await page.keyboard.press('Enter');}else{await page.locator('#mol-canvas').scrollIntoViewIfNeeded();const b=await page.locator('#mol-canvas').boundingBox();await page.mouse.move(b.x+b.width*.35,b.y+100);await page.mouse.down();await page.mouse.move(b.x+b.width*.65,b.y+130,{steps:10});await page.mouse.up();}
      assert.equal((await state()).rotated,true);before=await state();
      for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok(!(await page.locator('#card').textContent()).includes('x.ammonium.'));assert.ok(!(await page.locator('#card').textContent()).includes('x.mol.'));assert.deepEqual(await state(),before);assert.deepEqual(await page.evaluate(()=>window.__lab3d.TASK.neutralNitrogen),saved);}
      for(const values of [['pyramidal','plusOne','fourNone','replaced'],['tetrahedral','zero','fourNone','replaced'],['tetrahedral','plusOne','threeOne','replaced'],['tetrahedral','plusOne','fourNone','unchanged']]){await answer(values);assert.equal(await complete(),false);}
      await answer();assert.equal(await complete(),true);const completed=JSON.parse(await downloadReport('json'));assert.equal(completed.status,'complete');assert.equal(completed.evidence.ready,true);assert.equal(completed.evidence.summary.totalCharge,1);assert.equal(completed.evidence.summary.lonePairs,0);assert.equal(completed.evidence.summary.electrons,8);assert.equal(completed.evidence.reference.angle,109.5);assert.equal(completed.molecule.atoms.find(a=>a.element==='N').charge,1);assert.equal(completed.neutralComparison.evidence.ready,true);assert.equal(completed.neutralComparison.evidence.summary.lonePairs,1);assert.equal(completed.neutralComparison.evidence.reference.angle,107);assert.equal(completed.neutralComparison.molecule.atoms.find(a=>a.element==='N').charge,0);const exportState=await state();for(const lang of ['en','et','ru','uk']){await page.selectOption('#lang',lang);const md=await downloadReport('md');assert.ok(md.includes('K3-06'));assert.ok(md.includes('107°'));assert.ok(md.includes('109.5°'));assert.ok(!/x\.(?:mol|ammonia|ammonium|report)/.test(md));const labels={en:'Saved neutral NH₃ comparison',et:'Salvestatud neutraalse NH₃ võrdlus',ru:'Сохранённая нейтральная модель NH₃',uk:'Збережена нейтральна модель NH₃'};assert.ok(md.includes(labels[lang]));assert.deepEqual(await state(),exportState);}await page.selectOption('#lang','en');await page.locator('#mol-canvas').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec8-ammonium-3d'+(mobile?'-mobile':'')+'.png'),fullPage:true});
      await page.locator('#mol-view-dots').click();await page.locator('#molecule-panel svg').scrollIntoViewIfNeeded();const bounds=await page.locator('#molecule-panel').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=(mobile?390:1440));await page.screenshot({path:path.join(screenshots,'chemistry-dec8-ammonium'+(mobile?'-mobile':'')+'.png'),fullPage:true});
      await page.locator('#reset').click();assert.equal((await state()).atoms.length,0);assert.equal(await page.evaluate(()=>window.__lab3d.TASK.neutralNitrogen),null);assert.equal(await complete(),false);console.log(JSON.stringify({nativeLab:'k306-ammonium',path:['high','organic','structure'],mobile,bounds,wrongCharges:true,comparison:saved,current:before,reset:true}));await context.close();
    }
    assert.deepEqual(errors,[]);console.log('PASS native ammonium desktop/true-mobile comparison, charge validation, wrong answers, repair, four languages and reset');
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
