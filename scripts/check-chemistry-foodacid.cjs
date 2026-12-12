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
      if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k319-foodacid"]');assert.equal(await leaf.count(),1);assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','organic','carboxylic']);const topic=leaf.locator('xpath=ancestor::details[1]');await topic.locator(':scope > summary').click();assert.equal(await leaf.isVisible(),false);await topic.locator(':scope > summary').focus();await page.keyboard.press('Enter');assert.equal(await leaf.isVisible(),true);await leaf.locator('button.start').click();
      await page.evaluate(()=>{const l=window.__lab3d;window.foodSettle=()=>{for(const v of l.vessels){v.g.position.copy(v.base);v.g.quaternion.identity();l.updateVessel(v,.1,100);}l.renderer.render(l.scene,l.camera);};window.foodDose=(L,amount=10)=>{const p=l.pipettes.find(p=>p.big),b=l.bottles.find(b=>b.id==='water'),v=l.vessels.find(v=>v.letter===L);b.open=true;l.pipTake(p,{kind:'bottle',b},amount);l.pipGive(p,{kind:'vessel',v},amount);l.doEq(v);};window.foodSettle();});
      const task=()=>page.evaluate(()=>JSON.parse(JSON.stringify(window.__lab3d.TASK))),reached=()=>page.evaluate(()=>window.__lab3d.TASK.reached);
      const draft=async(controls='volumeTemperature')=>{await page.locator('#food-question').fill('How does a twofold dilution change the model pH of ethanoic acid?');await page.selectOption('#food-independent','waterAdded');await page.selectOption('#food-controls',controls);await page.selectOption('#food-equipment','pipettePh');};
      const answer=async(values=['rises','concentration','model'])=>{for(const [i,v]of values.entries())await page.locator('.ans select').nth(i).selectOption(v);await page.locator('.ans button').click();};
      const dose=()=>page.evaluate(()=>{for(const L of ['A','B'])for(let i=0;i<2;i++)window.foodDose(L);window.foodSettle();});
      const reset=async()=>{await page.locator('#reset').click();await page.evaluate(()=>window.foodSettle());};
      await page.locator('#food-baseline').click();assert.deepEqual((await task()).foodEvidence,{});await draft();await page.locator('#food-save').click();assert.equal((await task()).foodPlan,null);await page.evaluate(()=>{window.__lab3d.setPPE('goggles');window.__lab3d.setPPE('gloves');});await draft('colour');await page.locator('#food-save').click();assert.equal((await task()).foodPlan,null);
      // A late plan cannot be recorded by returning the sample to nominal volumes.
      await page.evaluate(()=>window.foodDose('A'));await draft();await page.locator('#food-save').click();assert.equal((await task()).foodPlan,null);assert.ok(await page.locator('#food-save').isDisabled());await reset();await draft();await page.locator('#food-save').click();assert.ok((await task()).foodPlan);assert.ok(await page.locator('#food-question').isDisabled());await page.locator('#food-question').scrollIntoViewIfNeeded();const planBounds=await page.locator('#food-question').boundingBox();assert.ok(planBounds.x>=0&&planBounds.x+planBounds.width<=(mobile?390:1440));await page.screenshot({path:path.join(screenshots,'chemistry-dec12-foodacid-plan'+(mobile?'-mobile':'')+'.png'),fullPage:true});
      await answer();assert.equal(await reached(),false);await page.locator('#food-baseline').click();await page.evaluate(()=>{window.foodDose('A');for(let i=0;i<2;i++)window.foodDose('B');window.foodSettle();});await page.locator('#food-diluted').click();assert.equal((await task()).foodEvidence.diluted,undefined);await reset();await draft();await page.locator('#food-save').click();
      // Current proof must be rerecorded after edits; equal restored volume is insufficient.
      await page.locator('#food-baseline').click();await dose();await page.locator('#food-diluted').click();await page.evaluate(()=>{const l=window.__lab3d,b=l.vessels.find(v=>v.letter==='B');l.removeLiquid(b,1);window.foodDose('B',1);window.foodSettle();});await page.locator('#food-retain').click();assert.equal((await task()).foodTrials.length,0);await reset();await draft();await page.locator('#food-save').click();
      let first;
      for(let repeat=0;repeat<2;repeat++){
        await page.locator('#food-baseline').click();await dose();await page.locator('#food-diluted').click();const current=await task();assert.equal(current.foodEvidence.baseline[0].volume,20);assert.equal(current.foodEvidence.diluted[0].volume,40);assert.equal(current.foodEvidence.diluted[0].acidMmol,2);assert.equal(current.foodEvidence.diluted[0].concentration,.05);assert.ok(current.foodEvidence.diluted[0].pH>3&&current.foodEvidence.diluted[0].pH<3.1);assert.ok(Math.abs(current.foodEvidence.diluted[1].pH-7)<1e-8);
        await answer();assert.equal(await reached(),false);await page.locator('#food-retain').click();assert.equal((await task()).foodTrials.length,repeat+1);assert.ok(await page.locator('#food-retain').isDisabled());
        if(repeat===0){first=JSON.stringify((await task()).foodTrials[0]);await page.locator('#food-repeat').focus();await page.keyboard.press('Enter');const next=await task();assert.equal(next.foodTrials.length,1);assert.deepEqual(next.foodEvidence,{});assert.equal(await page.evaluate(()=>window.__lab3d.vessels.find(v=>v.letter==='A').chem.V),20);assert.ok(next.foodPlan);}
      }
      assert.equal(JSON.stringify((await task()).foodTrials[0]),first);assert.ok((await task()).foodTrials.every(t=>t.notebook.some(r=>r.head?.v==='B'&&r.head?.amt==='20.0 mL')));for(const wrong of [['neutral','concentration','model'],['rises','lost','model'],['rises','concentration','measured']]){await answer(wrong);assert.equal(await reached(),false);}const before=await task();for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok(!/x\.food\./.test(await page.locator('#card').textContent()));assert.deepEqual((await task()).foodTrials,before.foodTrials);assert.deepEqual((await task()).foodPlan,before.foodPlan);}
      await answer();assert.equal(await reached(),true);await page.locator('.ans').scrollIntoViewIfNeeded();const bounds=await page.locator('.ans').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=(mobile?390:1440));await page.screenshot({path:path.join(screenshots,'chemistry-dec12-foodacid'+(mobile?'-mobile':'')+'.png'),fullPage:true});await page.locator('#food-retain').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec12-foodacid-evidence'+(mobile?'-mobile':'')+'.png'),fullPage:true});await reset();assert.equal((await task()).foodPlan,null);assert.deepEqual((await task()).foodTrials,[]);assert.deepEqual((await task()).foodEvidence,{});assert.equal(await reached(),false);console.log(JSON.stringify({nativeLab:'k319-foodacid',path:['high','organic','carboxylic'],mobile,plan:before.foodPlan,trials:before.foodTrials,bounds,reset:true}));await context.close();
    }
    assert.deepEqual(errors,[]);console.log('PASS food-acid practical plan, native pipette dilution, water blank, two fresh trials, immutable archives, stale-proof rejection, wrong answers, four languages, desktop/true-mobile and reset');
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
