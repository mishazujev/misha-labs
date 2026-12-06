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

    const layers = await page.evaluate(() => {
      window.__pauseLab = true; const l = window.__lab3d;
      l.setupTask(l.TASKS.find(t => t.id === 'acidalkali'));
      const [a,b,c] = ['A','B','C'].map(x => l.vessels.find(v => v.letter === x));
      for (const v of [a,b,c]) {
        v.chem = { V: 0, tot: {}, ind: {}, solv: {}, cap: 250 }; v.temp = v.warmLogT = 22; v.neutPrev = 0; v.solid = 0; v.stir = 0;
        v.g.position.copy(v.base); v.g.quaternion.identity();
      }
      const hx = l.chemOfProp({ f: 'C₆H₁₄', form: 'bottle', c: '' }), dc = l.chemOfProp({ f: 'CH₂Cl₂', form: 'bottle', c: '' });
      if (!hx.known || !dc.known) throw Error('Cabinet solvents must be recognised');
      l.addLiquid(a, l.compOf('water'), 40); l.addLiquid(a, hx.comp, 20);
      l.addLiquid(b, l.compOf('water'), 40); l.addLiquid(b, dc.comp, 20);
      for (let i=0;i<350;i++) { l.updateVessel(a,.1,100+i*.1); l.updateVessel(b,.1,100+i*.1); }
      window.phasePair = { a,b,c };
      window.layerInventory = JSON.stringify([a,b].map(v => ({ V:v.chem.V, tot:v.chem.tot, solv:v.chem.solv })));
      l.renderer.render(l.scene,l.camera);
      return [a,b].map(v => ({ layers:l.liquidLayers(v.chem).layers.map(x=>x.id), visible:v.phaseVisuals.layers.every(m=>m.visible), line:v.phaseVisuals.line.visible, y:v.phaseVisuals.layers.map(m=>m.position.y) }));
    });
    assert.deepEqual(layers[0].layers, ['water','hexane']); assert.deepEqual(layers[1].layers,['dcm','water']);
    for (const v of layers) { assert.equal(v.visible,true); assert.equal(v.line,true); assert.ok(v.y[0]<v.y[1]); }
    await page.locator('#inspectorToggle').click();
    await page.locator('#sampleSelect').selectOption('A');
    const separationText = { en:'Two separated liquid phases', et:'Kaks eraldunud vedelfaasi', ru:'Две разделённые жидкие фазы', uk:'Дві розділені рідкі фази' };
    for (const lang of ['et','ru','uk','en']) {
      await page.selectOption('#lang',lang); await page.locator('#sampleSelect').selectOption('A');
      assert.ok((await page.locator('#sampleReport').textContent()).includes(separationText[lang]));
    }
    await page.getByRole('button',{name:'Shake sample',exact:true}).click();
    const dispersed = await page.evaluate(() => { const l=window.__lab3d,v=window.phasePair.a; l.updateVessel(v,.1,200); return { line:v.phaseVisuals.line.visible,V:v.chem.V,hexane:v.chem.solv.hexane }; });
    assert.equal(dispersed.line,false); assert.equal(dispersed.V,60); assert.equal(dispersed.hexane,20);
    const recovered = await page.evaluate(() => {
      const l=window.__lab3d, {a,b}=window.phasePair;
      for(let i=0;i<400;i++) l.updateVessel(a,.1,201+i*.1);
      return { line:a.phaseVisuals.line.visible, same:JSON.stringify([a,b].map(v=>({V:v.chem.V,tot:v.chem.tot,solv:v.chem.solv})))===window.layerInventory };
    });
    assert.equal(recovered.line,true); assert.equal(recovered.same,true);
    await page.getByRole('button',{name:'Refresh',exact:true}).click();
    await page.waitForTimeout(400);
    await page.screenshot({path:path.join(screenshots,'chemistry-nov23-layers-report.png'),fullPage:true});
    await page.locator('#inspectorClose').click();
    await page.evaluate(() => { const l=window.__lab3d,{a,b}=window.phasePair; const t=a.g.position.clone().lerp(b.g.position,.5);t.y=.025;l.camera.position.copy(t).add({x:.08,y:.14,z:.23});l.camera.lookAt(t);l.camera.updateMatrixWorld();l.renderer.render(l.scene,l.camera); });
    await page.screenshot({path:path.join(screenshots,'chemistry-nov23-layers.png'),fullPage:true});
    const precip = await page.evaluate(() => {
      const l=window.__lab3d,c=window.phasePair.c;
      l.addLiquid(c,l.compOf('agno3'),10);l.addLiquid(c,l.compOf('nacl'),10);
      for(let i=0;i<400;i++)l.updateVessel(c,.1,500+i*.1);
      window.precipInventory=JSON.stringify(c.chem);
      const t=c.g.position.clone();t.y=.012;l.camera.position.copy(t).add({x:.04,y:.10,z:.14});l.camera.lookAt(t);l.camera.updateMatrixWorld();l.renderer.render(l.scene,l.camera);
      return {ppt:c.chem.eq.ppt.AgCl,amount:c.agclState.amount,settled:c.agclState.settled,particles:c.phaseVisuals.grains.count,bed:c.phaseVisuals.bed.visible};
    });
    assert.ok(precip.ppt>.99);assert.equal(precip.ppt,precip.amount);assert.ok(precip.settled>.99);assert.ok(precip.particles>0);assert.equal(precip.bed,true);
    await page.screenshot({path:path.join(screenshots,'chemistry-nov23-agcl-settled.png'),fullPage:true});
    await page.locator('#inspectorToggle').click(); await page.locator('#sampleSelect').selectOption('C');
    assert.match(await page.locator('#sampleReport').textContent(),/settled white precipitate/);
    await page.getByRole('button',{name:'Shake sample',exact:true}).click();
    const suspended=await page.evaluate(()=>{const l=window.__lab3d,c=window.phasePair.c;l.updateVessel(c,.1,600);l.renderer.render(l.scene,l.camera);return {settled:c.agclState.settled,bed:c.phaseVisuals.bed.visible,same:JSON.stringify(c.chem)===window.precipInventory};});
    assert.equal(suspended.settled,0);assert.equal(suspended.bed,false);assert.equal(suspended.same,true);
    await page.getByRole('button',{name:'Refresh',exact:true}).click();
    assert.match(await page.locator('#sampleReport').textContent(),/in suspension/);
    await page.setViewportSize({width:390,height:844});
    await page.screenshot({path:path.join(screenshots,'chemistry-nov23-mobile.png'),fullPage:true});
    await page.getByRole('button',{name:'Refresh',exact:true}).click();
    await page.setViewportSize({width:1440,height:1000});
    const control=await page.evaluate(()=>{
      const l=window.__lab3d,c=window.phasePair.c;
      c.chem={V:0,cap:250,tot:{},ind:{},solv:{}};c.neutPrev=0;c.stir=0;
      l.addLiquid(c,l.compOf('agno3'),10);l.addLiquid(c,{id:'control',tot:{Na:.1,NO3:.1},ind:{}},10);
      l.updateVessel(c,.1,1000);
      return {ppt:c.agclState.amount,particles:c.phaseVisuals.grains.count,bed:c.phaseVisuals.bed.visible};
    });
    assert.deepEqual(control,{ppt:0,particles:0,bed:false});
    const redissolved=await page.evaluate(()=>{
      const l=window.__lab3d,c=window.phasePair.c;
      c.chem={V:0,cap:250,tot:{},ind:{},solv:{}};c.neutPrev=0;c.stir=0;
      l.addLiquid(c,l.compOf('water'),1);l.addLiquid(c,l.compOf('agno3'),.01);l.addLiquid(c,l.compOf('nacl'),.01);
      l.updateVessel(c,.1,1002);const formed=c.phaseVisuals.grains.count;
      l.addLiquid(c,l.compOf('water'),200);l.updateVessel(c,.1,1003);
      return{formed,after:c.phaseVisuals.grains.count,bed:c.phaseVisuals.bed.visible,Ag:c.chem.tot.Ag,Cl:c.chem.tot.Cl};
    });
    assert.ok(redissolved.formed>0);assert.equal(redissolved.after,0);assert.equal(redissolved.bed,false);assert.equal(redissolved.Ag,.001);assert.equal(redissolved.Cl,.001);

    const dissolution=await page.evaluate(()=>{
      const l=window.__lab3d,{a,b,c}=window.phasePair;
      for(const v of[a,b,c]){v.chem={V:10,cap:250,tot:{},ind:{},solv:{}};v.neutPrev=0;v.solid=5;v.temp=20;v.stir=0;v.eqDirty=true;}
      b.chem.solv.hexane=10;c.solid=0;c.chem.V=2;
      for(let i=0;i<700;i++){a.temp=b.temp=20;l.updateVessel(a,.1,1100+i*.1);l.updateVessel(b,.1,1100+i*.1);}
      const salt={residue:a.solid,dissolved:a.chem.tot.Na*58.44/1000,organicResidue:b.solid};
      const compound=l.chemOfProp({f:'KNO₃',form:'jar',c:'s'});
      const mesh=c.pile.clone();mesh.geometry=c.pile.geometry.clone();c.g.add(mesh);
      const piece={cmp:{...compound.d,f:'KNO₃'},m:3,m0:3,sz:.001,mesh};c.particles=[piece];c.rxLog=new Set();c.temp=20;
      l.updateSolidReactions(10000);const cold=c.chem.tot.K*101/1000;c.temp=60;l.updateSolidReactions(10000);const hot=c.chem.tot.K*101/1000;
      l.addLiquid(a,l.compOf('water'),10);
      for(let i=0;i<700;i++){a.temp=20;l.updateVessel(a,.1,1300+i*.1);}
      return{...salt,cold,hot,nitrateMass:piece.m+hot,afterWater:a.solid,saltMass:a.solid+a.chem.tot.Na*58.44/1000};
    });
    assert.ok(Math.abs(dissolution.dissolved-3.58)<1e-8);assert.ok(Math.abs(dissolution.residue-1.42)<1e-8);assert.equal(dissolution.organicResidue,5);
    assert.ok(Math.abs(dissolution.cold-.6332)<1e-8);assert.ok(Math.abs(dissolution.hot-2.198)<1e-8);assert.ok(Math.abs(dissolution.nitrateMass-3)<1e-8);
    assert.ok(dissolution.afterWater<1e-8);assert.ok(Math.abs(dissolution.saltMass-5)<1e-8);
    await page.locator('#reset').click();
    const reset=await page.evaluate(()=>{const l=window.__lab3d;for(const v of l.vessels)l.updateVessel(v,0,2000);return l.vessels.every(v=>v.agclState.amount===0&&!v.phaseVisuals.bed.visible&&!v.phaseVisuals.line.visible);});
    assert.equal(reset,true);assert.deepEqual(errors,[]);
    console.log('PASS actual layer render/order, four-language observations, UI shake/recovery, AgCl particles/bed/resuspension/control, bounded NaCl and cabinet KNO3 dissolution, water/heat effects, conservation and reset');
  } finally { if(browser)await browser.close();child.kill(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
