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
      const context=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:1000},isMobile:mobile,hasTouch:mobile}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
      await page.addInitScript(()=>{const schedule=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>schedule(t=>{if(!window.__pauseLab)cb(t);});});
      await page.goto(base+'/chemistry/lab3d/lab3d.html');await page.waitForFunction(()=>!!window.__lab3d,null,{timeout:60000});assert.equal(await page.evaluate(()=>document.documentElement.clientWidth),mobile?390:1440);await page.selectOption('#lang','en');await page.evaluate(()=>window.__pauseLab=true);
      if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k306-co2"]');assert.equal(await leaf.count(),1);
      assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','organic','structure']);const topic=leaf.locator('xpath=ancestor::details[1]');await topic.locator(':scope > summary').click();assert.equal(await leaf.isVisible(),false);await topic.locator(':scope > summary').focus();await page.keyboard.press('Enter');assert.equal(await leaf.isVisible(),true);await leaf.locator('button.start').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.id),'k306-co2');
      const state=()=>page.evaluate(()=>JSON.parse(JSON.stringify(window.__lab3d.TASK.molecule)));
      const pair=async(a,b,button='bond')=>{await page.selectOption('#mol-atom-0',String(a));await page.selectOption('#mol-atom-1',String(b));await page.locator('#mol-'+button).click();};
      const views=async()=>{for(const v of ['structural','dots','space'])await page.locator('#mol-view-'+v).click();};
      const answer=async(values=['linear','four','two','zeroTwo'])=>{for(const[i,v]of values.entries())await page.locator('.ans select').nth(i).selectOption(v);await page.locator('.ans button').click();};const reached=()=>page.evaluate(()=>window.__lab3d.TASK.reached);
      assert.equal(await page.locator('#mol-add-H').count(),0);assert.equal(await page.locator('#mol-add-N').count(),0);await answer();assert.equal(await reached(),false);
      for(const a of ['O','C','O'])await page.locator('#mol-add-'+a).click();let before=await state();await pair(2,2,'double');assert.deepEqual(await state(),before);await pair(1,3,'double');assert.deepEqual(await state(),before);assert.match(await page.locator('#mol-status').textContent(),/neutral C=O/);
      await pair(2,1);await pair(2,3);await page.locator('#mol-view-space').click();assert.equal(await page.locator('#mol-canvas').count(),0);assert.equal(await page.locator('#mol-co2-sites').count(),0);await answer();assert.equal(await reached(),false);
      await pair(2,1,'order-2');assert.equal(await page.locator('#mol-canvas').count(),0);await pair(2,3,'order-2');assert.equal(await page.locator('#mol-canvas').count(),1);assert.match(await page.locator('#mol-co2-sites').textContent(),/four shared pairs.*eight bonding electrons.*C · 2.*1, 3/);
      before=await state();await pair(1,2,'double');assert.deepEqual(await state(),before);await page.locator('#mol-add-O').click();before=await state();await pair(2,4,'double');assert.deepEqual(await state(),before);assert.match(await page.locator('#mol-status').textContent(),/C ≤ 4/);assert.equal(await page.locator('#mol-canvas').count(),0);assert.equal(await page.locator('#mol-co2-sites').count(),0);await page.selectOption('#mol-atom-0','4');await page.locator('#mol-delete').click();
      await page.locator('#mol-view-structural').click();assert.equal(await page.locator('#molecule-panel svg line').count(),4);await page.locator('#mol-view-dots').click();assert.equal(await page.locator('#molecule-panel svg circle[r="3.5"]').count(),16);assert.equal(await page.locator('[data-electrons="lone-pair"]').count(),8);assert.equal(await page.locator('[data-electrons="lone-pair"][data-atom-id="1"]').count(),4);assert.equal(await page.locator('[data-electrons="lone-pair"][data-atom-id="3"]').count(),4);assert.equal(await page.locator('[data-electrons="lone-pair"][data-atom-id="2"]').count(),0);
      await page.locator('#mol-view-space').click();assert.match(await page.locator('#molecule-panel').textContent(),/180°/);await answer();assert.equal(await reached(),false);await page.locator('#mol-rotate').focus();await page.keyboard.press('Enter');assert.equal((await state()).rotated,true);await pair(2,1,'order-1');assert.equal((await state()).rotated,false);assert.equal(await page.locator('#mol-canvas').count(),0);await pair(2,1,'order-2');await answer();assert.equal(await reached(),false);await views();
      if(mobile){await page.locator('#mol-rotate').focus();await page.keyboard.press('Enter');}else{await page.locator('#mol-canvas').scrollIntoViewIfNeeded();const b=await page.locator('#mol-canvas').boundingBox();await page.mouse.move(b.x+b.width*.35,b.y+100);await page.mouse.down();await page.mouse.move(b.x+b.width*.65,b.y+120,{steps:10});await page.mouse.up();}assert.equal((await state()).rotated,true);before=await state();
      for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok(!/x\.(?:co2|mol)\./.test(await page.locator('#card').textContent()));assert.deepEqual(await state(),before);}
      for(const values of [['bent','four','two','zeroTwo'],['linear','two','two','zeroTwo'],['linear','four','four','zeroTwo'],['linear','four','two','twoZero']]){await answer(values);assert.equal(await reached(),false);}await answer();assert.equal(await reached(),true);
      await page.locator('#mol-canvas').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec9-co2-3d'+(mobile?'-mobile':'')+'.png'),fullPage:true});await page.locator('#mol-view-dots').click();await page.locator('#molecule-panel svg').scrollIntoViewIfNeeded();const bounds=await page.locator('#molecule-panel').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=(mobile?390:1440));await page.screenshot({path:path.join(screenshots,'chemistry-dec9-co2'+(mobile?'-mobile':'')+'.png'),fullPage:true});
      await page.locator('#reset').click();assert.equal((await state()).atoms.length,0);assert.equal((await state()).rotated,false);assert.equal(await reached(),false);
      // Retry with direct double-bond creation instead of changing initial singles.
      for(const a of ['C','O','O'])await page.locator('#mol-add-'+a).click();await pair(1,2,'double');await pair(1,3,'double');await views();await page.locator('#mol-rotate').click();await answer();assert.equal(await reached(),true);await page.locator('#reset').click();assert.equal((await state()).atoms.length,0);
      console.log(JSON.stringify({nativeLab:'k306-co2',path:['high','organic','structure'],mobile,bounds,graph:before,resetRetry:true}));await context.close();
    }
    assert.deepEqual(errors,[]);console.log('PASS CO2 actual single/double editing, atomic invalid edits, pairs/regions/lone pairs, evidence repair, wrong answers, four languages and desktop/true-mobile reset/retry');
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
