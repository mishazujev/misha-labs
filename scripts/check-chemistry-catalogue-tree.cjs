const {screenshots,runtimeDir,downloads}=require('./chemistry-artifacts.cjs');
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



    await page.evaluate(()=>{window.__pauseLab=true;});
    await page.locator('#inspectorToggle').click();await page.locator('#card .procedure-actions button').first().click();
    const copper=page.locator('[data-lab-id="k117-copper"]'),salt=page.locator('[data-lab-id="k311"]');
    const paths=await page.locator('.labcard').evaluateAll(cards=>cards.map(card=>({id:card.dataset.labId,path:[...function*(node){for(let n=node.parentElement;n;n=n.parentElement)if(n.matches('.labtree-node'))yield n.dataset.treeKind+':'+n.dataset.treeValue;}(card)].reverse()})));
    assert.equal(new Set(paths.map(x=>x.id)).size,paths.length);assert.ok(paths.every(x=>x.path.length===3));assert.deepEqual(paths.find(x=>x.id==='k117-copper').path,['level:high','course:general','topic:ionreactions']);assert.deepEqual(paths.find(x=>x.id==='k311').path,['level:high','course:organic','topic:solubility']);
    const topic=copper.locator('xpath=ancestor::details[1]');await topic.locator(':scope > summary').click();assert.equal(await copper.isVisible(),false);await topic.locator(':scope > summary').focus();await page.keyboard.press('Enter');assert.equal(await copper.isVisible(),true);
    await page.screenshot({path:path.join(screenshots,'chemistry-catalogue-tree.png'),fullPage:true});
    await copper.locator('button.start').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.id),'k117-copper');
    for(const lang of ['et','ru','uk','en']){await page.selectOption('#lang',lang);await page.locator('#card .procedure-actions button').first().click();assert.equal(await page.locator('[data-lab-id="k117-copper"]').count(),1);assert.equal(await page.locator('[data-lab-id="k311"]').count(),1);assert.ok((await page.locator('[data-tree-value="solubility"] > summary').textContent()).length>3);await page.locator('#picker .invx').click();}
    await page.locator('#card .procedure-actions button').first().click();await page.setViewportSize({width:390,height:844});await salt.scrollIntoViewIfNeeded();const b=await salt.boundingBox();assert.ok(b.x>=0&&b.x+b.width<=390);await page.screenshot({path:path.join(screenshots,'chemistry-catalogue-tree-mobile.png'),fullPage:true});await salt.locator('button.start').click();assert.equal(await page.evaluate(()=>window.__lab3d.TASK.id),'k311');assert.deepEqual(errors,[]);console.log('PASS every catalogue leaf has level/course/topic ancestors; native copper and solubility launches; keyboard collapse/expand; four languages; mobile bounds');
    // A real mobile startup needs the device viewport, not only a resized desktop tab.
    const mobileContext=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const mobile=await mobileContext.newPage();mobile.on('pageerror',e=>errors.push(e.message));
    await mobile.addInitScript(()=>{const schedule=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>schedule(t=>{if(!window.__pauseLab)cb(t);});});
    await mobile.goto(base+'/chemistry/lab3d/lab3d.html');await mobile.waitForFunction(()=>!!window.__lab3d,null,{timeout:60000});await mobile.evaluate(()=>window.__pauseLab=true);await mobile.selectOption('#lang','en');
    const initialViewport=await mobile.evaluate(()=>({inner:innerWidth,client:document.documentElement.clientWidth,visual:visualViewport.width}));assert.equal(initialViewport.inner,390);assert.equal(initialViewport.client,390);assert.ok(Math.abs(initialViewport.visual-390)<1);
    if(await mobile.locator('#inspectorToggle').getAttribute('aria-expanded')!=='true')await mobile.locator('#inspectorToggle').click();await mobile.locator('#card .procedure-actions button').first().click();await mobile.locator('[data-lab-id="k306-ethane"] button.start').click();assert.equal(await mobile.evaluate(()=>window.__lab3d.TASK.id),'k306-ethane');
    await mobile.locator('#mol-add-C').click();assert.equal(await mobile.evaluate(()=>window.__lab3d.TASK.molecule.atoms.length),1);await mobile.locator('#reset').click();assert.equal(await mobile.evaluate(()=>window.__lab3d.TASK.molecule.atoms.length),0);
    const mobileBounds=await mobile.locator('#molecule-panel').boundingBox();assert.ok(mobileBounds.x>=0&&mobileBounds.x+mobileBounds.width<=390);await mobile.screenshot({path:path.join(screenshots,'chemistry-dec6-initial-mobile-viewport.png'),fullPage:true});assert.deepEqual(errors,[]);await mobileContext.close();console.log(JSON.stringify({initialMobileViewport:initialViewport,mobileBounds}));
  }finally{if(browser)await browser.close();child.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
