import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {methanalCentres,methanalOxygenSite,methanalPositions,methanalDiagramPositions,dimethylEtherCentres,dimethylEtherOxygenSite,dimethylEtherPositions,dimethylEtherDiagramPositions,recordEthanolReference,ethanolCentres,ethanolOxygenSite,ethanolPositions,ethanolDiagramPositions,visitOxygenSite,editMolecule,moleculeSummary,visitMoleculeView,methanePositions,waterPositions,ethanePositions,ethaneCentres,visitCarbonCentre,ammoniaPositions,ammoniumPositions,recordNeutralNitrogen,bondOrder,carbonDioxidePositions,carbonDioxideSites,ethenePositions,etheneCentres,ethynePositions,ethyneCentres,molecularEvidence} from './molecule_graph.mjs';

export function mountMoleculePanel(parent,task,t){
 const g=task.molecule,target=task.id==='k306-methanal'?'methanal':task.id==='k306-dimethylether'?'dimethylether':task.id==='k306-ethanol'?'ethanol':task.id==='k306-ethyne'?'ethyne':task.id==='k306-ethene'?'ethene':task.id==='k306-co2'?'co2':task.id==='k306-ammonium'?'ammonium':task.id==='k306-water'?'water':task.id==='k306-ethane'?'ethane':task.id==='k306-ammonia'?'ammonia':'methane';let view=task.moleculeView||'structural',disposeView=()=>{},selected=[null,null],feedback='';
 const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
 const root=el('section');root.className='activity molecule-panel';root.id='molecule-panel';parent.append(root);
 const button=(key,id,fn)=>{const b=el('button',t(key));b.type='button';b.className='btn';b.id='mol-'+id;b.disabled=task.reached;b.addEventListener('click',fn);return b;};
 function edit(action,...args){if(task.reached)return;if(['co2','methanal'].includes(target)&&['addBond','setBondOrder'].includes(action)&&args[2]===2&&args[0]!==args[1]){const pair=args.slice(0,2).map(id=>g.atoms.find(a=>a.id===id));if(pair.every(Boolean)&&pair.map(a=>a.element).sort().join('')!=='CO'){feedback='bondOrder';redraw();return;}}const result=editMolecule(g,action,...args);feedback=result.ok?'edited':result.error;redraw();}
 function redraw(){const id=document.activeElement?.id;draw();if(id)root.querySelector('#'+id)?.focus({preventScroll:true});}
 function draw(){
  disposeView();disposeView=()=>{};root.replaceChildren();
  root.append(el('h2',t('builder')),el('p',t('scope')));
  const tools=el('div');tools.style.cssText='display:flex;flex-wrap:wrap;gap:6px';
  for(const atom of ['ethanol','dimethylether','methanal'].includes(target)?['C','O','H']:target==='co2'?['C','O']:target==='water'?['O','H']:['ammonia','ammonium'].includes(target)?['N','H']:['C','H'])tools.append(button('add'+atom,'add-'+atom,()=>edit('addAtom',atom)));
  root.append(tools);
  for(let i=0;i<2;i++){
   const label=el('label',t(i?'atomB':'atomA')),select=el('select');select.id='mol-atom-'+i;select.disabled=task.reached;select.setAttribute('aria-label',label.textContent);select.append(new Option('—',''));
   for(const a of g.atoms)select.append(new Option(a.element+((a.charge??0)===1?'⁺':'')+' · '+a.id,String(a.id)));
   if(!g.atoms.some(a=>a.id===selected[i]))selected[i]=null;select.value=selected[i]??'';select.addEventListener('change',()=>selected[i]=Number(select.value)||null);label.append(select);root.append(label);
  }
  const bonds=el('div');bonds.style.cssText='display:flex;flex-wrap:wrap;gap:6px';
  bonds.append(button('bond','bond',()=>edit('addBond',...selected)),button('unbond','unbond',()=>edit('deleteBond',...selected)),button('delete','delete',()=>edit('deleteAtom',selected[0])));root.append(bonds);
  if(['co2','ethene','ethyne','methanal'].includes(target)){const orders=el('div');orders.style.cssText='display:flex;flex-wrap:wrap;gap:6px';orders.append(button('double','double',()=>edit('addBond',...selected,2)),button('orderOne','order-1',()=>edit('setBondOrder',...selected,1)),button('orderTwo','order-2',()=>edit('setBondOrder',...selected,2)));if(target==='ethyne')orders.append(button('triple','triple',()=>edit('addBond',...selected,3)),button('orderThree','order-3',()=>edit('setBondOrder',...selected,3)));root.append(orders);}
  if(target==='ammonium'){
   const charges=el('div');charges.style.cssText='display:flex;flex-wrap:wrap;gap:6px';charges.append(el('p',t('chargeHelp')),button('neutralCharge','charge-0',()=>edit('setCharge',selected[0],0)),button('positiveCharge','charge-1',()=>edit('setCharge',selected[0],1)));root.append(charges);
  }
  const summary=moleculeSummary(g),referenceTarget=target==='dimethylether'&&summary.ethanol?'ethanol':target==='ammonium'&&summary.ammonia?'ammonia':target;root.append(el('p',t('summary')+': '+summary.formula+' · '+t('components')+': '+summary.components+' · '+t('pairs')+': '+summary.pairs+' ('+summary.electrons+' e⁻)'));
  if(target==='dimethylether'){const save=button('recordEthanol','record-ethanol',()=>{if(task.ethanolReference)return;const ref=recordEthanolReference(g);if(ref){task.ethanolReference=ref;feedback='referenceSaved';}else feedback='referenceNotReady';redraw();});save.disabled=!!task.ethanolReference||task.reached;root.append(save);if(task.ethanolReference){const ref=ethanolOxygenSite(task.ethanolReference),note=el('p',t('referenceSaved')+' C2H6O · O · '+ref.id+' → C · '+ref.carbonId+'; H · '+ref.hydrogenId);note.id='mol-ethanol-comparison';root.append(note);}}
  if(target==='co2'&&summary.co2){const sites=carbonDioxideSites(g),note=el('p',t('siteSummary')+' C · '+sites.carbonId+' → O · '+sites.neighbours.join(', '));note.id='mol-co2-sites';root.append(note);}
  if(target==='ammonium'){
   const charge=el('p',t('totalCharge')+': '+(summary.totalCharge>0?'+':'')+summary.totalCharge);charge.id='mol-total-charge';root.append(charge);
   root.append(button('recordNeutral','record-neutral',()=>{const snapshot=recordNeutralNitrogen(g);if(snapshot){task.neutralNitrogen=snapshot;feedback='neutralRecorded';}else feedback='neutralNotReady';redraw();}));
   if(task.neutralNitrogen){const neutral=moleculeSummary(task.neutralNitrogen),comparison=el('p',t('neutralRecorded')+' '+neutral.formula+' · '+t('totalCharge')+': '+neutral.totalCharge+' · '+t('pairs')+': '+neutral.pairs+' · '+t('neutralLone')+': '+neutral.lonePairs);comparison.id='mol-neutral-comparison';root.append(comparison);}
   if(summary.ammonia||summary.ammonium){const pairs=el('p',t(summary.ammonia?'neutralPairs':'chargedPairs'));pairs.id='mol-lone-pairs';root.append(pairs);}
  }
  if((target==='water'&&summary.water)||(target==='ammonia'&&summary.ammonia)){const pairs=el('p',t('lonePairs'));pairs.id='mol-lone-pairs';root.append(pairs);}
  if(['ethane','ethene','ethyne','ethanol','dimethylether','methanal'].includes(target)&&summary[referenceTarget]){
   const centres=el('div');centres.id='mol-centres';
   const carbonCentres=referenceTarget==='methanal'?methanalCentres(g):referenceTarget==='dimethylether'?dimethylEtherCentres(g):referenceTarget==='ethanol'?ethanolCentres(g):target==='ethyne'?ethyneCentres(g):target==='ethene'?etheneCentres(g):ethaneCentres(g);for(const c of carbonCentres){const b=button('inspectCentre','centre-'+c.id,()=>{visitCarbonCentre(g,c.id,referenceTarget);task.moleculeCentre=c.id;redraw();});b.textContent+=(g.centres[c.id]===g.revision?' ✓':'')+' C · '+c.id;b.setAttribute('aria-pressed',String(task.moleculeCentre===c.id));centres.append(b);}
   const centre=carbonCentres.find(c=>c.id===task.moleculeCentre);if(centre){const description=el('p',t('centre')+' C · '+centre.id+': '+t('neighbours')+' '+centre.neighbours.join(', ')+' · '+t('localShape'));description.id='mol-centre-description';centres.append(description);}root.append(centres);
  }
  if(['ethanol','dimethylether','methanal'].includes(target)&&summary[referenceTarget]){const site=referenceTarget==='methanal'?methanalOxygenSite(g):referenceTarget==='dimethylether'?dimethylEtherOxygenSite(g):ethanolOxygenSite(g),b=button('inspectOxygen','oxygen-'+site.id,()=>{visitOxygenSite(g,site.id,referenceTarget);task.moleculeOxygen=site.id;redraw();});b.textContent+=(g.oxygenSites?.[site.id]===g.revision?' ✓':'')+' O · '+site.id;b.setAttribute('aria-pressed',String(task.moleculeOxygen===site.id));root.append(b);if(task.moleculeOxygen===site.id){const note=el('p',t('oxygenNeighbours')+' O · '+site.id+': C · '+(site.carbonIds?site.carbonIds.join(', '):site.carbonId)+'; H · '+(site.hydrogenIds?'—':site.hydrogenId)+' · '+t('lonePairs'));note.id='mol-oxygen-description';root.append(note);}}
  const status=el('p',t(feedback||'help'));status.id='mol-status';status.setAttribute('role','status');root.append(status);
  const tabs=el('div');tabs.style.cssText='display:flex;flex-wrap:wrap;gap:6px';
  for(const v of ['structural','dots','space']){const b=button(v,'view-'+v,()=>{view=v;task.moleculeView=v;redraw();});b.disabled=false;b.setAttribute('aria-pressed',String(v===view));tabs.append(b);}root.append(tabs);
  visitMoleculeView(g,view,referenceTarget);
  if(view==='space'){
   const positions=referenceTarget==='methanal'?methanalPositions(g):referenceTarget==='dimethylether'?dimethylEtherPositions(g):referenceTarget==='ethanol'?ethanolPositions(g):referenceTarget==='ethyne'?ethynePositions(g):referenceTarget==='ethene'?ethenePositions(g):referenceTarget==='co2'?carbonDioxidePositions(g):referenceTarget==='ammonium'?ammoniumPositions(g):referenceTarget==='water'?waterPositions(g):referenceTarget==='ethane'?ethanePositions(g):referenceTarget==='ammonia'?ammoniaPositions(g):methanePositions(g);if(!positions){root.append(el('p',t('finish')));return;}
   root.append(el('p',t(target==='dimethylether'&&referenceTarget==='ethanol'?'ethanolGeometry':target==='ammonium'&&summary.ammonia?'neutralGeometry':'geometry')));
   if(target==='ethyne'){const source=el('a',t('source'));source.href=molecularEvidence(g,'ethyne').reference.source;source.target='_blank';source.rel='noopener';root.append(source);}
   const host=el('div');host.style.cssText='width:100%;height:230px;min-width:0;background:#e8eef5;border-radius:8px;touch-action:none';root.append(host);
   const scene=new THREE.Scene();scene.background=new THREE.Color('#e8eef5');
   const camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(...(referenceTarget==='ammonia'?[5,3,2]:[4,3,6]));
   const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.domElement.id='mol-canvas';renderer.domElement.setAttribute('aria-label',t('space'));host.append(renderer.domElement);
   const controls=new OrbitControls(camera,renderer.domElement);controls.enablePan=false;controls.minDistance=4;controls.maxDistance=12;
   const model=new THREE.Group();scene.add(model,new THREE.HemisphereLight(0xffffff,0x444466,3));
   for(const a of g.atoms){const sphere=new THREE.Mesh(new THREE.SphereGeometry(a.element==='H'?.27:.4,24,16),new THREE.MeshStandardMaterial({color:['ethane','ethene','ethyne','ethanol','dimethylether','methanal'].includes(target)&&task.moleculeCentre===a.id?0x7549ac:a.element==='N'?0x3e68ca:a.element==='O'?0xd84444:a.element==='C'?0x303b4f:0xffffff,roughness:.65}));sphere.position.fromArray(positions.get(a.id));model.add(sphere);}
   for(const edge of g.bonds){const[a,b]=edge,start=new THREE.Vector3(...positions.get(a)),end=new THREE.Vector3(...positions.get(b)),dir=end.clone().sub(start),order=bondOrder(edge);for(let j=0;j<order;j++){const bond=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,dir.length(),12),new THREE.MeshStandardMaterial({color:0x70849b}));bond.position.copy(start.clone().add(end).multiplyScalar(.5)).add(new THREE.Vector3(0,0,(j-(order-1)/2)*.22));bond.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.clone().normalize());model.add(bond);}}
   const render=()=>renderer.render(scene,camera);let interacting=false;const lastDirection=camera.position.clone().normalize();
   controls.addEventListener('start',()=>interacting=true);controls.addEventListener('end',()=>interacting=false);controls.addEventListener('change',()=>{const direction=camera.position.clone().sub(controls.target).normalize();if(interacting&&!task.reached&&direction.distanceTo(lastDirection)>1e-5)g.rotated=true;lastDirection.copy(direction);render();});
   const resize=()=>{const width=Math.max(1,host.clientWidth);renderer.setSize(width,230);camera.aspect=width/230;camera.updateProjectionMatrix();render();};const observer=new ResizeObserver(resize);observer.observe(host);resize();
   root.append(button('rotate','rotate',()=>{model.rotation.y+=Math.PI/6;g.rotated=true;render();}));
   disposeView=()=>{observer.disconnect();controls.dispose();model.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});renderer.dispose();renderer.forceContextLoss();};
  }else{
   const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 260');svg.style.cssText='display:block;width:100%;max-height:260px;background:#eef3f8;border-radius:8px';svg.setAttribute('role','img');svg.setAttribute('aria-label',t(view)+' · '+summary.formula);
   const positions=new Map(g.atoms.map((a,i)=>[a.id,i===0?[160,130]:[160+105*Math.cos((i-1)*Math.PI*2/Math.max(1,g.atoms.length-1)),130+85*Math.sin((i-1)*Math.PI*2/Math.max(1,g.atoms.length-1))]]));
   if(target==='co2'&&summary.co2){positions.set(g.atoms.find(a=>a.element==='C').id,[160,130]);g.atoms.filter(a=>a.element==='O').forEach((a,i)=>positions.set(a.id,[i?270:50,130]));}
   if(target==='water'&&summary.water){const oxygen=g.atoms.find(a=>a.element==='O');positions.set(oxygen.id,[160,105]);g.atoms.filter(a=>a.element==='H').forEach((a,i)=>positions.set(a.id,[i?250:70,175]));}
   if(['ammonia','ammonium'].includes(target)&&summary.ammonia){positions.set(g.atoms.find(a=>a.element==='N').id,[160,100]);g.atoms.filter(a=>a.element==='H').forEach((a,i)=>positions.set(a.id,[[70,185],[160,215],[250,185]][i]));}
   if(target==='ammonium'&&summary.ammonium){positions.set(g.atoms.find(a=>a.element==='N').id,[160,130]);g.atoms.filter(a=>a.element==='H').forEach((a,i)=>positions.set(a.id,[[160,40],[260,130],[160,220],[60,130]][i]));}
   if(target==='ethyne'&&summary.ethyne)ethyneCentres(g).forEach((c,i)=>{positions.set(c.id,[i?215:105,130]);positions.set(c.hydrogens[0],[i?290:30,130]);});
   if(target==='ethene'&&summary.ethene)etheneCentres(g).forEach((c,i)=>{positions.set(c.id,[i?215:105,130]);c.hydrogens.forEach((id,j)=>positions.set(id,[i?280:40,j?205:55]));});
   if(target==='ethane'&&summary.ethane)ethaneCentres(g).forEach((c,i)=>{positions.set(c.id,[i?215:105,130]);c.hydrogens.forEach((id,j)=>positions.set(id,[i?[275,290,275][j]:[45,30,45][j],[50,130,215][j]]));});
   if(['ethanol','dimethylether'].includes(target)&&summary.ethanol)for(const [id,p]of ethanolDiagramPositions(g))positions.set(id,p);
   if(target==='dimethylether'&&summary.dimethylether)for(const [id,p]of dimethylEtherDiagramPositions(g))positions.set(id,p);
   if(target==='methanal'&&summary.methanal)for(const [id,p]of methanalDiagramPositions(g))positions.set(id,p);
   const shape=(tag,attrs,text)=>{const n=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;svg.append(n);};
   for(const edge of g.bonds){const[a,b]=edge,[x1,y1]=positions.get(a),[x2,y2]=positions.get(b),order=bondOrder(edge),length=Math.hypot(x2-x1,y2-y1)||1;for(let j=0;j<order;j++){const offset=(j-(order-1)/2)*12,ox=-(y2-y1)/length*offset,oy=(x2-x1)/length*offset;if(view==='structural')shape('line',{x1:x1+ox,y1:y1+oy,x2:x2+ox,y2:y2+oy,stroke:'#425778','stroke-width':3});else for(const dx of [-5,5])shape('circle',{cx:(x1+x2)/2+ox+dx,cy:(y1+y2)/2+oy,r:3.5,fill:'#425778'});}}
   if(view==='dots'&&['ethanol','dimethylether'].includes(target)&&summary.ethanol){const site=ethanolOxygenSite(g);for(const [cx,cy]of [[245,180],[253,180],[278,154],[286,154]])shape('circle',{cx,cy,r:3.5,fill:'#7549ac','data-electrons':'lone-pair','data-atom-id':site.id});root.append(el('p',t('dotLegend')));}
   if(view==='dots'&&target==='dimethylether'&&summary.dimethylether){const site=dimethylEtherOxygenSite(g);for(const x of [140,180])for(const dx of [-4,4])shape('circle',{cx:x+dx,cy:35,r:3.5,fill:'#7549ac','data-electrons':'lone-pair','data-atom-id':site.id});root.append(el('p',t('dotLegend')));}
   if(view==='dots'&&target==='methanal'&&summary.methanal){const site=methanalOxygenSite(g);for(const y of [92,168])for(const dx of [-4,4])shape('circle',{cx:260+dx,cy:y,r:3.5,fill:'#7549ac','data-electrons':'lone-pair','data-atom-id':site.id});root.append(el('p',t('dotLegend')));}
   if(view==='dots'&&target==='co2'&&summary.co2){for(const site of carbonDioxideSites(g).oxygenLonePairs){const[x,y]=positions.get(site.atomId);for(const dy of [-36,36])for(const dx of [-4,4])shape('circle',{cx:x+dx,cy:y+dy,r:3.5,fill:'#7549ac','data-electrons':'lone-pair','data-atom-id':site.atomId});}root.append(el('p',t('dotLegend')));}
   if(view==='dots'&&target==='water'&&summary.water){for(const x of [140,180])for(const dx of [-4,4])shape('circle',{cx:x+dx,cy:65,r:3.5,fill:'#7549ac','data-electrons':'lone-pair'});root.append(el('p',t(target==='ammonium'?'neutralDotLegend':'dotLegend')));}
   if(view==='dots'&&['ammonia','ammonium'].includes(target)&&summary.ammonia){for(const dx of [-4,4])shape('circle',{cx:160+dx,cy:60,r:3.5,fill:'#7549ac','data-electrons':'lone-pair'});root.append(el('p',t(target==='ammonium'?'neutralDotLegend':'dotLegend')));}
   for(const a of g.atoms){const[x,y]=positions.get(a.id);shape('circle',{cx:x,cy:y,r:19,fill:['ethane','ethene','ethyne','ethanol','dimethylether','methanal'].includes(target)&&task.moleculeCentre===a.id?'#d9c8ee':a.element==='N'?'#d5e0ff':a.element==='O'?'#f8d4d4':a.element==='C'?'#d3dfed':'white',stroke:'#425778'});shape('text',{x,y:y+5,'text-anchor':'middle',fill:'#17283c','font-size':16},a.element+((a.charge??0)===1?'⁺':''));shape('text',{x,y:y+33,'text-anchor':'middle',fill:'#425778','font-size':11},String(a.id));}root.append(svg);
  }
 }
 draw();return ()=>disposeView();
}
