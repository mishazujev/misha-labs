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
      if(await page.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();const leaf=page.locator('[data-lab-id="k116-dilution"]');assert.equal(await leaf.count(),1);assert.deepEqual(await leaf.evaluate(e=>{const a=[];for(let n=e.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))a.unshift(n.dataset.treeValue);return a;}),['high','general','concentration']);const filter=page.locator('.filterrow').nth(2);await filter.getByRole('button',{name:'Solutions and concentration',exact:true}).click();assert.equal(await page.locator('.labcard').count(),1);await page.locator('.filterrow').nth(2).locator('button').first().click();const topic=leaf.locator('xpath=ancestor::details[1]');await topic.locator(':scope > summary').click();assert.equal(await leaf.isVisible(),false);await topic.locator(':scope > summary').focus();await page.keyboard.press('Enter');assert.equal(await leaf.isVisible(),true);await leaf.locator('button.start').click();
      await page.evaluate(()=>{const l=window.__lab3d;window.dilutionSettle=()=>{for(const v of l.vessels){v.g.position.copy(v.base);v.g.quaternion.identity();l.updateVessel(v,.1,100);}l.renderer.render(l.scene,l.camera);};window.takeStock=(amount=10)=>{const p=l.pipettes.find(p=>p.big),c=l.vessels.find(v=>v.letter==='C'),a=l.vessels.find(v=>v.letter==='A');l.pipTake(p,{kind:'vessel',v:c},amount);l.pipGive(p,{kind:'vessel',v:a},amount);};window.dilutionWater=()=>{const p=l.pipettes.find(p=>p.big),b=l.bottles.find(b=>b.id==='water'),a=l.vessels.find(v=>v.letter==='A');b.open=true;l.pipTake(p,{kind:'bottle',b},1);l.pipGive(p,{kind:'sink'},1);l.pipTake(p,{kind:'bottle',b},10);l.pipGive(p,{kind:'vessel',v:a},10);};window.dilutionSettle();});
      const task=()=>page.evaluate(()=>JSON.parse(JSON.stringify(window.__lab3d.TASK))),reached=()=>page.evaluate(()=>window.__lab3d.TASK.reached),reset=async()=>{await page.locator('#reset').click();await page.evaluate(()=>window.dilutionSettle());};
      const answer=async(n='0.050',values=['final','conserved'])=>{for(const [i,v]of values.entries())await page.locator('.ans select').nth(i).selectOption(v);await page.locator('.ans input').fill(n);await page.locator('.ans button').click();};
      const run=async()=>{await page.locator('#dilution-baseline').click();await page.evaluate(()=>{window.takeStock();window.dilutionSettle();});await page.locator('#dilution-aliquot').click();await page.evaluate(()=>{window.dilutionWater();window.dilutionSettle();});await page.locator('#dilution-diluted').click();};
      await page.locator('#dilution-baseline').click();assert.deepEqual((await task()).dilutionEvidence,{});await page.evaluate(()=>{window.__lab3d.setPPE('goggles');window.__lab3d.setPPE('gloves');});await page.locator('#dilution-aliquot').click();assert.deepEqual((await task()).dilutionEvidence,{});await answer();assert.equal(await reached(),false);
      await page.locator('#dilution-baseline').click();await page.evaluate(()=>{window.takeStock(5);window.dilutionSettle();});await page.locator('#dilution-aliquot').click();assert.equal((await task()).dilutionEvidence.aliquot,undefined);await reset();
      await run();const first=await task();assert.equal(first.dilutionEvidence.aliquot[0].volume,10);assert.equal(first.dilutionEvidence.aliquot[1].volume,10);assert.equal(first.dilutionEvidence.diluted[0].volume,20);assert.equal(first.dilutionEvidence.diluted[0].amountMol,.001);assert.equal(first.dilutionEvidence.diluted[0].concentration,.05);assert.equal(first.dilutionEvidence.diluted.reduce((sum,r)=>sum+r.sodium,0),2);
      // A real native take-and-return repairs donor volume/solute but invalidates old proof.
      await page.evaluate(()=>{const l=window.__lab3d,p=l.pipettes.find(p=>p.big),c=l.vessels.find(v=>v.letter==='C');l.pipTake(p,{kind:'vessel',v:c},1);l.pipGive(p,{kind:'vessel',v:c},1);window.dilutionSettle();});await answer();assert.equal(await reached(),false);await reset();await run();await answer('0.100');assert.equal(await reached(),false);assert.ok((await page.locator('#card').textContent()).includes('mol/L'));await answer('0.050',['water','conserved']);assert.equal(await reached(),false);await answer('0.050',['final','lost']);assert.equal(await reached(),false);
      const before=await task();for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);assert.ok(!/x\.dilution\.|topic\.concentration/.test(await page.locator('#card').textContent()));assert.deepEqual((await task()).dilutionEvidence,before.dilutionEvidence);}await answer('0,050');assert.equal(await reached(),true);await page.locator('.ans').scrollIntoViewIfNeeded();const bounds=await page.locator('.ans').boundingBox();assert.ok(bounds.x>=0&&bounds.x+bounds.width<=(mobile?390:1440));await page.screenshot({path:path.join(screenshots,'chemistry-dec13-dilution'+(mobile?'-mobile':'')+'.png'),fullPage:true});await page.locator('#dilution-diluted').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(screenshots,'chemistry-dec13-dilution-evidence'+(mobile?'-mobile':'')+'.png'),fullPage:true});await reset();assert.deepEqual((await task()).dilutionEvidence,{});assert.equal(await reached(),false);assert.equal(await page.evaluate(()=>window.__lab3d.vessels.find(v=>v.letter==='C').chem.V),20);assert.equal(await page.evaluate(()=>window.__lab3d.vessels.find(v=>v.letter==='A').chem.V),0);console.log(JSON.stringify({nativeLab:'k116-dilution',path:['high','general','concentration'],mobile,evidence:before.dilutionEvidence,bounds,resetRetry:true}));await context.close();
    }
    assert.deepEqual(errors,[]);console.log('PASS native dilution, finite donor loss, Na/Cl conservation, final-volume calculation, stale proof, wrong setup/answers, four languages, tree filter/collapse/keyboard and desktop/true-mobile reset/retry');
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
