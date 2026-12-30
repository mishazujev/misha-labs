import {MOLECULE_MODELS} from './course_lab_models.mjs';
// Explicit C/H/O/N single bonds plus neutral C=O/C=C/C≡C and scoped N(+1). No general Lewis/VSEPR solver.
export const valences = Object.freeze({C:4,H:1,O:2,N:3});
const chargeOf=a=>a.charge??0;
export function atomValence(a){const charge=chargeOf(a);return charge===0?valences[a.element]:a.element==='N'&&charge===1?4:undefined;}
export const bondOrder=e=>e[2]??1;
const bondHas=(e,id)=>e[0]===id||e[1]===id;
export const usedValence=(g,id)=>g.bonds.filter(e=>bondHas(e,id)).reduce((sum,e)=>sum+bondOrder(e),0);
function supportedOrder(a,b,order){const elements=[a.element,b.element].sort().join('');return order===1||chargeOf(a)===0&&chargeOf(b)===0&&(order===2&&['CO','CC'].includes(elements)||order===3&&elements==='CC');}
export function newMolecule(){return {atoms:[],bonds:[],nextId:1,revision:0,views:{},centres:{},rotated:false};}
function changed(g){g.revision++;g.views={};g.centres={};if(g.oxygenSites)g.oxygenSites={};g.rotated=false;return {ok:true};}
export function editMolecule(g,action,...args){
 const [a,b]=args,atom=id=>g.atoms.find(n=>n.id===id);
 if(action==='addAtom'){
  if(!Object.hasOwn(valences,a))return {ok:false,error:'element'};
  if(g.atoms.length>=12)return {ok:false,error:'capacity'};
  g.atoms.push({id:g.nextId++,element:a});
 }else if(action==='deleteAtom'){
  if(!atom(a))return {ok:false,error:'selection'};
  g.atoms=g.atoms.filter(n=>n.id!==a);g.bonds=g.bonds.filter(e=>!bondHas(e,a));
 }else if(action==='setCharge'){
  if(!atom(a))return {ok:false,error:'selection'};
  const proposed={...atom(a),charge:b};
  if(!Number.isInteger(b)||atomValence(proposed)===undefined)return {ok:false,error:'charge'};
  if(usedValence(g,a)>atomValence(proposed))return {ok:false,error:'valence'};
  if(chargeOf(atom(a))===b)return {ok:true};
  atom(a).charge=b;
 }else if(action==='addBond'){
  if(!atom(a)||!atom(b))return {ok:false,error:'selection'};
  if(a===b)return {ok:false,error:'self'};
  if(g.bonds.some(e=>bondHas(e,a)&&bondHas(e,b)))return {ok:false,error:'duplicate'};
  const order=args.length>2?args[2]:1;if(!supportedOrder(atom(a),atom(b),order))return {ok:false,error:'bondOrder'};
  if([a,b].some(id=>atomValence(atom(id))===undefined||usedValence(g,id)+order>atomValence(atom(id))))return {ok:false,error:'valence'};
  g.bonds.push(order===1?[a,b]:[a,b,order]);
 }else if(action==='setBondOrder'){
  if(!atom(a)||!atom(b)||a===b)return {ok:false,error:'selection'};
  const i=g.bonds.findIndex(e=>bondHas(e,a)&&bondHas(e,b)),order=args[2];if(i<0)return {ok:false,error:'selection'};
  if(!supportedOrder(atom(a),atom(b),order))return {ok:false,error:'bondOrder'};
  const delta=order-bondOrder(g.bonds[i]);if([a,b].some(id=>usedValence(g,id)+delta>atomValence(atom(id))))return {ok:false,error:'valence'};
  if(delta===0)return {ok:true};g.bonds[i]=order===1?[...g.bonds[i].slice(0,2)]:[...g.bonds[i].slice(0,2),order];
 }else if(action==='deleteBond'){
  const i=g.bonds.findIndex(e=>bondHas(e,a)&&bondHas(e,b));if(i<0||a===b)return {ok:false,error:'selection'};g.bonds.splice(i,1);
 }else return {ok:false,error:'selection'};
 return changed(g);
}
export function moleculeSummary(g){
 const counts={C:0,H:0,O:0,N:0};for(const a of g.atoms)counts[a.element]++;
 const unseen=new Set(g.atoms.map(a=>a.id));let components=0;
 while(unseen.size){components++;const stack=[unseen.values().next().value];while(stack.length){const id=stack.pop();if(!unseen.delete(id))continue;for(const e of g.bonds)if(bondHas(e,id))stack.push(...e.slice(0,2).filter(n=>n!==id));}}
 const formula=Object.entries(counts).filter(([,n])=>n).map(([e,n])=>e+(n===1?'':n)).join('')||'∅';
 const totalCharge=g.atoms.reduce((sum,a)=>sum+chargeOf(a),0),neutral=g.atoms.every(a=>chargeOf(a)===0);
 const saturated=g.atoms.every(a=>atomValence(a)!==undefined&&usedValence(g,a.id)===atomValence(a)),single=g.bonds.every(e=>bondOrder(e)===1);
 const methane=neutral&&single&&counts.C===1&&counts.H===4&&counts.O===0&&counts.N===0&&components===1&&g.bonds.length===4&&saturated;
 const water=neutral&&single&&counts.C===0&&counts.H===2&&counts.O===1&&counts.N===0&&components===1&&g.bonds.length===2&&saturated;
 const ethane=neutral&&single&&counts.C===2&&counts.H===6&&counts.O===0&&counts.N===0&&components===1&&g.bonds.length===7&&saturated;
 const ammonia=neutral&&single&&counts.C===0&&counts.O===0&&counts.N===1&&counts.H===3&&components===1&&g.bonds.length===3&&saturated;
 const ammonium=single&&counts.C===0&&counts.O===0&&counts.N===1&&counts.H===4&&components===1&&g.bonds.length===4&&saturated&&g.atoms.every(a=>chargeOf(a)===(a.element==='N'?1:0));
 const co2=neutral&&counts.C===1&&counts.O===2&&counts.H===0&&counts.N===0&&components===1&&g.bonds.length===2&&saturated&&g.bonds.every(e=>bondOrder(e)===2&&supportedOrder(...e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id)),2));
 const ethene=neutral&&counts.C===2&&counts.H===4&&counts.O===0&&counts.N===0&&components===1&&g.bonds.length===5&&saturated&&g.bonds.every(e=>{const elements=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return elements==='CC'?bondOrder(e)===2:elements==='CH'&&bondOrder(e)===1;})&&g.bonds.filter(e=>bondOrder(e)===2).length===1;
 const ethyne=neutral&&counts.C===2&&counts.H===2&&counts.O===0&&counts.N===0&&components===1&&g.bonds.length===3&&saturated&&g.bonds.every(e=>{const elements=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return elements==='CC'?bondOrder(e)===3:elements==='CH'&&bondOrder(e)===1;})&&g.bonds.filter(e=>bondOrder(e)===3).length===1;
 const ethanol=neutral&&single&&counts.C===2&&counts.H===6&&counts.O===1&&counts.N===0&&components===1&&g.bonds.length===8&&saturated&&g.bonds.filter(e=>e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('')==='HO').length===1;
 const dimethylether=neutral&&single&&counts.C===2&&counts.H===6&&counts.O===1&&counts.N===0&&components===1&&g.bonds.length===8&&saturated&&!ethanol;
 const methanal=neutral&&counts.C===1&&counts.H===2&&counts.O===1&&counts.N===0&&components===1&&g.bonds.length===3&&saturated&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?bondOrder(e)===2:pair==='CH'&&bondOrder(e)===1;});
 const ethanal=neutral&&counts.C===2&&counts.H===4&&counts.O===1&&counts.N===0&&components===1&&g.bonds.length===6&&saturated&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?bondOrder(e)===2:['CC','CH'].includes(pair)&&bondOrder(e)===1;});
 const propanone=neutral&&counts.C===3&&counts.H===6&&counts.O===1&&counts.N===0&&components===1&&g.bonds.length===9&&saturated&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?bondOrder(e)===2:['CC','CH'].includes(pair)&&bondOrder(e)===1;})&&g.atoms.filter(a=>a.element==='C').some(a=>g.bonds.some(e=>bondHas(e,a.id)&&bondOrder(e)===2)&&g.bonds.filter(e=>bondHas(e,a.id)).filter(e=>e.slice(0,2).some(id=>id!==a.id&&g.atoms.find(n=>n.id===id).element==='C')).length===2);
 const propanal=neutral&&counts.C===3&&counts.H===6&&counts.O===1&&counts.N===0&&components===1&&g.bonds.length===9&&saturated&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?bondOrder(e)===2:['CC','CH'].includes(pair)&&bondOrder(e)===1;})&&g.atoms.filter(a=>a.element==='C').some(a=>g.bonds.some(e=>bondHas(e,a.id)&&bondOrder(e)===2)&&g.bonds.filter(e=>bondHas(e,a.id)).filter(e=>e.slice(0,2).some(id=>id!==a.id&&g.atoms.find(n=>n.id===id).element==='C')).length===1&&g.bonds.filter(e=>bondHas(e,a.id)).some(e=>e.slice(0,2).some(id=>id!==a.id&&g.atoms.find(n=>n.id===id).element==='H')));
 const methanoicacid=neutral&&counts.C===1&&counts.H===2&&counts.O===2&&counts.N===0&&components===1&&g.bonds.length===4&&saturated&&g.bonds.filter(e=>bondOrder(e)===2).length===1&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?[1,2].includes(bondOrder(e)):['CH','HO'].includes(pair)&&bondOrder(e)===1;});
 const ethanoicacid=neutral&&counts.C===2&&counts.H===4&&counts.O===2&&counts.N===0&&components===1&&g.bonds.length===7&&saturated&&g.bonds.filter(e=>bondOrder(e)===2).length===1&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?[1,2].includes(bondOrder(e)):['CC','CH','HO'].includes(pair)&&bondOrder(e)===1;})&&g.bonds.filter(e=>e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('')==='HO').length===1;
 const methylmethanoate=neutral&&counts.C===2&&counts.H===4&&counts.O===2&&counts.N===0&&components===1&&g.bonds.length===7&&saturated&&g.bonds.filter(e=>bondOrder(e)===2).length===1&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?[1,2].includes(bondOrder(e)):['CH'].includes(pair)&&bondOrder(e)===1;})&&g.bonds.filter(e=>e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('')==='HO').length===0;
 const methylethanoate=neutral&&counts.C===3&&counts.H===6&&counts.O===2&&counts.N===0&&components===1&&g.bonds.length===10&&saturated&&g.bonds.filter(e=>bondOrder(e)===2).length===1&&g.bonds.every(e=>{const pair=e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('');return pair==='CO'?[1,2].includes(bondOrder(e)):['CC','CH'].includes(pair)&&bondOrder(e)===1;})&&g.bonds.filter(e=>e.slice(0,2).map(id=>g.atoms.find(a=>a.id===id).element).sort().join('')==='HO').length===0&&g.atoms.some(c=>c.element==='C'&&g.bonds.some(e=>bondHas(e,c.id)&&bondOrder(e)===2)&&g.bonds.some(e=>bondHas(e,c.id)&&e.slice(0,2).some(id=>id!==c.id&&g.atoms.find(a=>a.id===id).element==='C')));
 const pairs=g.bonds.reduce((sum,e)=>sum+bondOrder(e),0);
 const chargeSuffix=totalCharge===0?'':(Math.abs(totalCharge)===1?'':Math.abs(totalCharge))+(totalCharge>0?'+':'−');
 return {formula:(ammonia?'NH3':ammonium?'NH4':formula)+chargeSuffix,totalCharge,components,pairs,electrons:2*pairs,methane,water,ethane,ammonia,ammonium,co2,ethene,ethyne,ethanol,dimethylether,methanal,ethanal,propanone,propanal,methanoicacid,ethanoicacid,methylmethanoate,methylethanoate,lonePairs:methanoicacid||ethanoicacid||methylmethanoate||methylethanoate?4:water||ethanol||dimethylether||methanal||ethanal||propanone||propanal?2:ammonia?1:methane||ethane||ammonium||co2||ethene||ethyne?0:null};
}
const targets=['methane','water','ethane','ammonia','ammonium','co2','ethene','ethyne','ethanol','dimethylether','methanal','ethanal','propanone','propanal','methanoicacid','ethanoicacid','methylmethanoate','methylethanoate'];
export function visitMoleculeView(g,view,target='methane'){if(['structural','dots','space'].includes(view)&&targets.includes(target)&&moleculeSummary(g)[target])g.views[view]=g.revision;}
export function moleculeReady(g,target='methane'){
 return targets.includes(target)&&moleculeSummary(g)[target]&&g.rotated&&['structural','dots','space'].every(v=>g.views[v]===g.revision)&&carbonCentresFor(g,target).every(c=>g.centres?.[c.id]===g.revision)&&oxygenSitesFor(g,target).every(site=>g.oxygenSites?.[site.id]===g.revision);
}
export function recordNeutralNitrogen(g){return moleculeReady(g,'ammonia')?JSON.parse(JSON.stringify(g)):null;}
export function ammoniumComparisonReady(g,neutral){return moleculeReady(g,'ammonium')&&!!neutral&&moleculeReady(neutral,'ammonia');}
export function ethaneCentres(g){
 if(!moleculeSummary(g).ethane)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id));return {id:a.id,neighbours,hydrogens:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='H'),carbons:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='C')};});
}
export function etheneCentres(g){
 if(!moleculeSummary(g).ethene)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id));return {id:a.id,neighbours,hydrogens:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='H'),carbons:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='C'),bondingRegions:neighbours.length};});
}
export function ethyneCentres(g){
 if(!moleculeSummary(g).ethyne)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id));return {id:a.id,neighbours,hydrogens:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='H'),carbons:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='C'),bondingRegions:neighbours.length};});
}
function carbonCentresFor(g,target){return target==='methylethanoate'?methylEthanoateCentres(g):target==='methylmethanoate'?methylMethanoateCentres(g):target==='ethanoicacid'?ethanoicCentres(g):target==='methanoicacid'?methanoicCentres(g):target==='propanal'?propanalCentres(g):target==='propanone'?propanoneCentres(g):target==='ethanal'?ethanalCentres(g):target==='methanal'?methanalCentres(g):target==='dimethylether'?dimethylEtherCentres(g):target==='ethanol'?ethanolCentres(g):target==='ethyne'?ethyneCentres(g):target==='ethene'?etheneCentres(g):target==='ethane'?ethaneCentres(g):[];}
export function visitCarbonCentre(g,id,target='ethane'){const centres=carbonCentresFor(g,target);if(!centres.some(c=>c.id===id))return false;g.centres[id]=g.revision;return true;}
export function ethanolCentres(g){
 if(!moleculeSummary(g).ethanol)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id)),of=element=>neighbours.filter(id=>g.atoms.find(a=>a.id===id).element===element);return{id:a.id,neighbours,hydrogens:of('H'),carbons:of('C'),oxygens:of('O'),bondingRegions:neighbours.length};});
}
export function ethanolOxygenSite(g){
 if(!moleculeSummary(g).ethanol)return null;
 const oxygen=g.atoms.find(a=>a.element==='O'),neighbours=g.bonds.filter(e=>bondHas(e,oxygen.id)).map(e=>e.slice(0,2).find(id=>id!==oxygen.id));return{id:oxygen.id,neighbours,carbonId:neighbours.find(id=>g.atoms.find(a=>a.id===id).element==='C'),hydrogenId:neighbours.find(id=>g.atoms.find(a=>a.id===id).element==='H'),bondingRegions:2,lonePairs:2};
}
function oxygenSitesFor(g,target){
 if(target==='methylethanoate')return methylEthanoateOxygenSites(g);
 if(target==='methylmethanoate')return methylMethanoateOxygenSites(g);
 if(target==='ethanoicacid')return ethanoicOxygenSites(g);
 if(target==='methanoicacid')return methanoicOxygenSites(g);
 const fn={ethanol:ethanolOxygenSite,dimethylether:dimethylEtherOxygenSite,methanal:methanalOxygenSite,ethanal:ethanalOxygenSite,propanone:propanoneOxygenSite,propanal:propanalOxygenSite}[target],site=fn?.(g);return site?[site]:[];
}
export function visitOxygenSite(g,id,target='ethanol'){if(!oxygenSitesFor(g,target).some(site=>site.id===id))return false;(g.oxygenSites??={})[id]=g.revision;return true;}
export function methanalCentres(g){
 if(!moleculeSummary(g).methanal)return [];
 const c=g.atoms.find(a=>a.element==='C'),neighbours=g.bonds.filter(e=>bondHas(e,c.id)).map(e=>e.slice(0,2).find(id=>id!==c.id));return[{id:c.id,neighbours,hydrogens:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='H'),carbons:[],oxygens:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='O'),bondingRegions:neighbours.length}];
}
export function methanalOxygenSite(g){
 if(!moleculeSummary(g).methanal)return null;const o=g.atoms.find(a=>a.element==='O'),c=g.atoms.find(a=>a.element==='C');return{id:o.id,neighbours:[c.id],carbonId:c.id,hydrogenIds:[],bondingRegions:1,lonePairs:2};
}
export function methanalPositions(g){
 const c=methanalCentres(g)[0],o=methanalOxygenSite(g);if(!c||!o)return null;return new Map([[c.id,[0,0,0]],[o.id,[1.5,0,0]],...c.hydrogens.map((id,i)=>[id,[-.7,(i?1:-1)*.7*Math.sqrt(3),0]])]);
}
export function methanalDiagramPositions(g){
 const c=methanalCentres(g)[0],o=methanalOxygenSite(g);if(!c||!o)return null;return new Map([[c.id,[145,130]],[o.id,[260,130]],...c.hydrogens.map((id,i)=>[id,[60,i?210:50]])]);
}
export function recordEthanolReference(g){return moleculeReady(g,'ethanol')?JSON.parse(JSON.stringify(g)):null;}
export function dimethylEtherComparisonReady(g,reference){return moleculeReady(g,'dimethylether')&&!!reference&&moleculeReady(reference,'ethanol');}
export function dimethylEtherCentres(g){
 if(!moleculeSummary(g).dimethylether)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id)),of=element=>neighbours.filter(id=>g.atoms.find(a=>a.id===id).element===element);return{id:a.id,neighbours,hydrogens:of('H'),carbons:of('C'),oxygens:of('O'),bondingRegions:4};});
}
export function dimethylEtherOxygenSite(g){
 if(!moleculeSummary(g).dimethylether)return null;
 const oxygen=g.atoms.find(a=>a.element==='O'),neighbours=g.bonds.filter(e=>bondHas(e,oxygen.id)).map(e=>e.slice(0,2).find(id=>id!==oxygen.id));return{id:oxygen.id,neighbours,carbonIds:[...neighbours],hydrogenIds:[],bondingRegions:2,lonePairs:2};
}
export function dimethylEtherPositions(g){
 const centres=dimethylEtherCentres(g),site=dimethylEtherOxygenSite(g);if(!site)return null;
 const p=new Map([[site.id,[0,0,0]]]);centres.forEach((c,i)=>{const sign=i?1:-1,center=[sign*1.2,-.6,0];p.set(c.id,center);c.hydrogens.forEach((id,j)=>p.set(id,[[center[0]+sign*.8,-1,1],[center[0]+sign*.8,-1,-1],[center[0],-1.8,0]][j]));});return p;
}
export function dimethylEtherDiagramPositions(g){
 const centres=dimethylEtherCentres(g),site=dimethylEtherOxygenSite(g);if(!site)return null;const p=new Map([[site.id,[160,75]]]);centres.forEach((c,i)=>{p.set(c.id,[i?245:75,140]);c.hydrogens.forEach((id,j)=>p.set(id,(i?[[295,80],[295,210],[220,210]]:[[25,80],[25,210],[100,210]])[j]));});return p;
}
// Supplied conformer only; coordinates are not measured geometry or a force solution.
export function ethanolPositions(g){
 const centres=ethanolCentres(g),site=ethanolOxygenSite(g);if(centres.length!==2||!site)return null;
 const methyl=centres.find(c=>c.hydrogens.length===3),other=centres.find(c=>c.hydrogens.length===2),p=new Map([[methyl.id,[-.8,0,0]],[other.id,[.8,0,0]]]);
 methyl.hydrogens.forEach((id,j)=>{const a=j*2*Math.PI/3;p.set(id,[-.8-1.3/3,1.3*Math.sqrt(8/9)*Math.cos(a),1.3*Math.sqrt(8/9)*Math.sin(a)]);});
 other.hydrogens.forEach((id,j)=>{const a=(j+1)*2*Math.PI/3;p.set(id,[.8+1.3/3,1.3*Math.sqrt(8/9)*Math.cos(a),1.3*Math.sqrt(8/9)*Math.sin(a)]);});
 const o=[.8+1.4/3,1.4*Math.sqrt(8/9),0];p.set(site.id,o);p.set(site.hydrogenId,[o[0]+1.1,o[1]+.2,.4]);return p;
}
export function ethanolDiagramPositions(g){
 const centres=ethanolCentres(g),site=ethanolOxygenSite(g);if(!site)return null;const methyl=centres.find(c=>c.hydrogens.length===3),other=centres.find(c=>c.hydrogens.length===2),p=new Map([[methyl.id,[80,140]],[other.id,[170,140]],[site.id,[250,140]],[site.hydrogenId,[295,65]]]);methyl.hydrogens.forEach((id,i)=>p.set(id,[[25,90],[25,210],[80,40]][i]));other.hydrogens.forEach((id,i)=>p.set(id,[[170,40],[170,215]][i]));return p;
}
export function methanePositions(g){
 if(!moleculeSummary(g).methane)return null;
 const center=g.atoms.find(a=>a.element==='C');const dirs=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
 return new Map([[center.id,[0,0,0]],...g.atoms.filter(a=>a.element==='H').map((a,i)=>[a.id,dirs[i]])]);
}
export function waterPositions(g){
 if(!moleculeSummary(g).water)return null;
 const center=g.atoms.find(a=>a.element==='O'),half=MOLECULE_MODELS.h2o.angle*Math.PI/360;
 return new Map([[center.id,[0,0,0]],...g.atoms.filter(a=>a.element==='H').map((a,i)=>[a.id,[(i?1:-1)*Math.sin(half)*1.6,-Math.cos(half)*1.6,0]])]);
}
export function ethanePositions(g){
 const centres=ethaneCentres(g);if(centres.length!==2)return null;
 const positions=new Map();
 centres.forEach((c,i)=>{const sign=i?1:-1,center=[sign*.8,0,0];positions.set(c.id,center);c.hydrogens.forEach((id,j)=>{const angle=j*2*Math.PI/3+i*Math.PI/3;positions.set(id,[center[0]+sign*1.3/3,1.3*Math.sqrt(8/9)*Math.cos(angle),1.3*Math.sqrt(8/9)*Math.sin(angle)]);});});
 return positions;
}
export function ethenePositions(g){
 const centres=etheneCentres(g);if(centres.length!==2)return null;
 const positions=new Map();centres.forEach((c,i)=>{const sign=i?1:-1;positions.set(c.id,[sign*.8,0,0]);c.hydrogens.forEach((id,j)=>positions.set(id,[sign*(.8+1.3/2),(j?1:-1)*1.3*Math.sqrt(3)/2,0]));});return positions;
}
export function ethynePositions(g){
 const centres=ethyneCentres(g);if(centres.length!==2)return null;
 const positions=new Map();centres.forEach((c,i)=>{const sign=i?1:-1;positions.set(c.id,[sign*.65,0,0]);positions.set(c.hydrogens[0],[sign*1.8,0,0]);});return positions;
}
export function ammoniaPositions(g){
 if(!moleculeSummary(g).ammonia)return null;
 const centre=g.atoms.find(a=>a.element==='N'),height=Math.sqrt((1+2*Math.cos(MOLECULE_MODELS.nh3.angle*Math.PI/180))/3),radius=Math.sqrt(1-height*height);
 return new Map([[centre.id,[0,0,0]],...g.atoms.filter(a=>a.element==='H').map((a,i)=>{const angle=i*2*Math.PI/3;return [a.id,[1.6*radius*Math.cos(angle),-1.6*height,1.6*radius*Math.sin(angle)]];})]);
}
export function ammoniumPositions(g){
 if(!moleculeSummary(g).ammonium)return null;
 const centre=g.atoms.find(a=>a.element==='N'),dirs=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
 return new Map([[centre.id,[0,0,0]],...g.atoms.filter(a=>a.element==='H').map((a,i)=>[a.id,dirs[i]])]);
}
export function carbonDioxidePositions(g){
 if(!moleculeSummary(g).co2)return null;
 const centre=g.atoms.find(a=>a.element==='C');return new Map([[centre.id,[0,0,0]],...g.atoms.filter(a=>a.element==='O').map((a,i)=>[a.id,[i?1.8:-1.8,0,0]])]);
}
export function carbonDioxideSites(g){
 if(!moleculeSummary(g).co2)return null;
 const carbon=g.atoms.find(a=>a.element==='C'),oxygen=g.atoms.filter(a=>a.element==='O');return {carbonId:carbon.id,neighbours:oxygen.map(a=>a.id),bondingRegions:oxygen.length,carbonLonePairs:0,oxygenLonePairs:oxygen.map(a=>({atomId:a.id,pairs:2}))};
}
export function molecularEvidence(g,target='methane'){
 const summary=moleculeSummary(g),valid=targets.includes(target)&&summary[target],key=target==='ethyne'?'c2h2':target==='ethene'?'c2h4':target==='co2'?'co2':target==='water'?'h2o':target==='ammonia'?'nh3':'ch4';
 return {revision:g.revision,summary,viewRevisions:{...g.views},centreRevisions:{...g.centres},carbonCentres:carbonCentresFor(g,target),rotated:g.rotated,ready:moleculeReady(g,target),...(target==='co2'?{co2Sites:carbonDioxideSites(g)}:{}),...(['methanoicacid','ethanoicacid','methylmethanoate','methylethanoate'].includes(target)?{oxygenSites:target==='methylethanoate'?methylEthanoateOxygenSites(g):target==='methylmethanoate'?methylMethanoateOxygenSites(g):target==='ethanoicacid'?ethanoicOxygenSites(g):methanoicOxygenSites(g),oxygenSiteRevisions:{...g.oxygenSites}}:{}),...(['ethanol','dimethylether','methanal','ethanal','propanone','propanal'].includes(target)?{oxygenSite:target==='propanal'?propanalOxygenSite(g):target==='propanone'?propanoneOxygenSite(g):target==='ethanal'?ethanalOxygenSite(g):target==='methanal'?methanalOxygenSite(g):target==='ethanol'?ethanolOxygenSite(g):dimethylEtherOxygenSite(g),oxygenSiteRevisions:{...g.oxygenSites}}:{}),reference:valid&&['ethanol','dimethylether','methanal','ethanal','propanone','propanal','methanoicacid','ethanoicacid','methylmethanoate','methylethanoate'].includes(target)?{target,geometry:target==='methylethanoate'?'supplied methyl ethanoate conformer':target==='methylmethanoate'?'supplied methyl methanoate conformer':target==='ethanoicacid'?'supplied ethanoic acid conformer':target==='methanoicacid'?'supplied methanoic acid conformer':target==='propanal'?'supplied propanal conformer':target==='propanone'?'supplied propanone reference':target==='ethanal'?'supplied ethanal reference':target==='methanal'?'supplied methanal planar reference':target==='ethanol'?'supplied ethanol conformer':'supplied dimethyl ether conformer',idealised:true,measuredGeometry:false,generalGeometrySolver:false}:valid?{target,geometry:MOLECULE_MODELS[key].geometry,angle:MOLECULE_MODELS[key].angle,angleUnit:'degree',centralLonePairs:summary.lonePairs,idealised:true,...(MOLECULE_MODELS[key].source?{source:MOLECULE_MODELS[key].source}:{})}:null};
}

// Bounded neutral ethanal reference. Coordinates are supplied, not measurements.
export function ethanalCentres(g){
 if(!moleculeSummary(g).ethanal)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id));const ids=element=>neighbours.filter(id=>g.atoms.find(n=>n.id===id).element===element);return{id:a.id,neighbours,hydrogens:ids('H'),carbons:ids('C'),oxygens:ids('O'),bondingRegions:neighbours.length};});
}
export function ethanalOxygenSite(g){
 if(!moleculeSummary(g).ethanal)return null;
 const o=g.atoms.find(a=>a.element==='O'),c=ethanalCentres(g).find(c=>c.oxygens.length);return{id:o.id,neighbours:[c.id],carbonId:c.id,hydrogenIds:[],bondingRegions:1,lonePairs:2};
}
export function ethanalPositions(g){
 const sites=ethanalCentres(g);if(!sites.length)return null;
 const c=sites.find(c=>c.oxygens.length),m=sites.find(c=>!c.oxygens.length),p=new Map([[c.id,[0,0,0]],[c.oxygens[0],[1.5,0,0]],[c.hydrogens[0],[-.7,-1.2,0]],[m.id,[-.8,1.4,0]]]);
 for(const [i,id]of m.hydrogens.entries())p.set(id,[[-2,1.4,0],[-.5,2.1,1],[-.5,2.1,-1]][i]);return p;
}
export function ethanalDiagramPositions(g){
 const sites=ethanalCentres(g);if(!sites.length)return null;
 const c=sites.find(c=>c.oxygens.length),m=sites.find(c=>!c.oxygens.length);return new Map([[c.id,[200,125]],[c.oxygens[0],[275,125]],[c.hydrogens[0],[200,210]],[m.id,[110,125]],...m.hydrogens.map((id,i)=>[id,[[35,125],[100,45],[100,210]][i]])]);
}

export function propanoneCentres(g){
 if(!moleculeSummary(g).propanone)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id));const ids=element=>neighbours.filter(id=>g.atoms.find(n=>n.id===id).element===element);return{id:a.id,neighbours,hydrogens:ids('H'),carbons:ids('C'),oxygens:ids('O'),bondingRegions:neighbours.length};});
}
export function propanoneOxygenSite(g){
 if(!moleculeSummary(g).propanone)return null;
 const o=g.atoms.find(a=>a.element==='O'),c=propanoneCentres(g).find(c=>c.oxygens.length);return{id:o.id,neighbours:[c.id],carbonId:c.id,hydrogenIds:[],bondingRegions:1,lonePairs:2};
}

export function propanonePositions(g){
 const sites=propanoneCentres(g);if(!sites.length)return null;const c=sites.find(c=>c.oxygens.length),m=sites.filter(c=>!c.oxygens.length),p=new Map([[c.id,[0,0,0]],[c.oxygens[0],[1.5,0,0]]]);
 for(const [i,site]of m.entries()){const sign=i?1:-1;p.set(site.id,[-.8,sign*1.4,0]);for(const[j,id]of site.hydrogens.entries())p.set(id,[[-2,sign*1.4,0],[-.5,sign*2.1,1],[-.5,sign*2.1,-1]][j]);}return p;
}
export function propanoneDiagramPositions(g){
 const sites=propanoneCentres(g);if(!sites.length)return null;const c=sites.find(c=>c.oxygens.length),m=sites.filter(c=>!c.oxygens.length),p=new Map([[c.id,[165,125]],[c.oxygens[0],[270,125]]]);for(const[i,site]of m.entries()){const y=i?200:70;p.set(site.id,[100,y]);for(const[j,id]of site.hydrogens.entries())p.set(id,[[30,y],[100,i?260:20],[180,y]][j]);}return p;
}

// Bounded neutral propanal: terminal carbonyl, supplied coordinates only.
export function propanalCentres(g){
 if(!moleculeSummary(g).propanal)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>bondHas(e,a.id)).map(e=>e.slice(0,2).find(id=>id!==a.id));const ids=element=>neighbours.filter(id=>g.atoms.find(n=>n.id===id).element===element);return{id:a.id,neighbours,hydrogens:ids('H'),carbons:ids('C'),oxygens:ids('O'),bondingRegions:neighbours.length};});
}
export function propanalOxygenSite(g){
 if(!moleculeSummary(g).propanal)return null;
 const o=g.atoms.find(a=>a.element==='O'),c=propanalCentres(g).find(c=>c.oxygens.length);return{id:o.id,neighbours:[c.id],carbonId:c.id,hydrogenIds:[],bondingRegions:1,lonePairs:2};
}


export function propanalPositions(g){
 const sites=propanalCentres(g);if(!sites.length)return null;
 const c=sites.find(c=>c.oxygens.length),m=sites.find(c=>c.carbons.length===2),t=sites.find(c=>c.hydrogens.length===3),p=new Map([[c.id,[1.4,0,0]],[m.id,[0,.8,0]],[t.id,[-1.4,0,0]],[c.oxygens[0],[2.7,.7,0]],[c.hydrogens[0],[1.4,-1.2,0]]]);
 m.hydrogens.forEach((id,i)=>p.set(id,[0,1.3,i?1:-1]));t.hydrogens.forEach((id,i)=>p.set(id,[[-2.2,.7,.7],[-2.2,.7,-.7],[-1.4,-1.3,0]][i]));return p;
}
export function propanalDiagramPositions(g){
 const sites=propanalCentres(g);if(!sites.length)return null;
 const c=sites.find(c=>c.oxygens.length),m=sites.find(c=>c.carbons.length===2),t=sites.find(c=>c.hydrogens.length===3),p=new Map([[c.id,[240,150]],[m.id,[155,105]],[t.id,[70,150]],[c.oxygens[0],[285,65]],[c.hydrogens[0],[285,225]]]);
 m.hydrogens.forEach((id,i)=>p.set(id,[[150,30],[160,210]][i]));t.hydrogens.forEach((id,i)=>p.set(id,[[25,65],[25,225],[80,260]][i]));return p;
}

// Bounded explicit neutral H-C(=O)-O-H; supplied planar reference, no acid reaction model.
export function methanoicCentres(g){
 if(!moleculeSummary(g).methanoicacid)return [];
 const c=g.atoms.find(a=>a.element==='C'),neighbours=g.bonds.filter(e=>bondHas(e,c.id)).map(e=>e.slice(0,2).find(id=>id!==c.id)),ids=element=>neighbours.filter(id=>g.atoms.find(a=>a.id===id).element===element);
 return[{id:c.id,neighbours,hydrogens:ids('H'),carbons:[],oxygens:ids('O'),bondingRegions:neighbours.length}];
}
export function methanoicOxygenSites(g){
 if(!moleculeSummary(g).methanoicacid)return [];
 const c=g.atoms.find(a=>a.element==='C');return g.atoms.filter(a=>a.element==='O').map(o=>{const edges=g.bonds.filter(e=>bondHas(e,o.id)),neighbours=edges.map(e=>e.slice(0,2).find(id=>id!==o.id));return{id:o.id,neighbours,carbonId:c.id,hydrogenIds:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='H'),role:edges.some(e=>bondOrder(e)===2)?'carbonyl':'hydroxyl',bondingRegions:neighbours.length,lonePairs:2};});
}
export function methanoicPositions(g){
 const c=methanoicCentres(g)[0],sites=methanoicOxygenSites(g);if(!c||sites.length!==2)return null;const carbonyl=sites.find(s=>s.role==='carbonyl'),hydroxyl=sites.find(s=>s.role==='hydroxyl');
 return new Map([[c.id,[0,0,0]],[c.hydrogens[0],[-1.2,-.7,0]],[carbonyl.id,[0,1.5,0]],[hydroxyl.id,[1.3,-.75,0]],[hydroxyl.hydrogenIds[0],[2.2,-.1,0]]]);
}
export function methanoicDiagramPositions(g){
 const c=methanoicCentres(g)[0],sites=methanoicOxygenSites(g);if(!c||sites.length!==2)return null;const carbonyl=sites.find(s=>s.role==='carbonyl'),hydroxyl=sites.find(s=>s.role==='hydroxyl');
 return new Map([[c.id,[140,145]],[c.hydrogens[0],[45,190]],[carbonyl.id,[140,50]],[hydroxyl.id,[240,190]],[hydroxyl.hydrogenIds[0],[295,110]]]);
}

// Bounded explicit CH3-C(=O)-O-H; supplied conformer, no acid dissociation/reaction model.
export function ethanoicCentres(g){
 if(!moleculeSummary(g).ethanoicacid)return [];
 return g.atoms.filter(a=>a.element==='C').map(c=>{const neighbours=g.bonds.filter(e=>bondHas(e,c.id)).map(e=>e.slice(0,2).find(id=>id!==c.id)),ids=element=>neighbours.filter(id=>g.atoms.find(a=>a.id===id).element===element);return{id:c.id,neighbours,hydrogens:ids('H'),carbons:ids('C'),oxygens:ids('O'),bondingRegions:neighbours.length};});
}
export function ethanoicOxygenSites(g){
 if(!moleculeSummary(g).ethanoicacid)return [];
 return g.atoms.filter(a=>a.element==='O').map(o=>{const edges=g.bonds.filter(e=>bondHas(e,o.id)),neighbours=edges.map(e=>e.slice(0,2).find(id=>id!==o.id));return{id:o.id,neighbours,carbonId:neighbours.find(id=>g.atoms.find(a=>a.id===id).element==='C'),hydrogenIds:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='H'),role:edges.some(e=>bondOrder(e)===2)?'carbonyl':'hydroxyl',bondingRegions:neighbours.length,lonePairs:2};});
}
export function ethanoicPositions(g){
 const centres=ethanoicCentres(g),sites=ethanoicOxygenSites(g);if(centres.length!==2||sites.length!==2)return null;const c=centres.find(c=>c.oxygens.length),m=centres.find(c=>c.hydrogens.length===3),carbonyl=sites.find(s=>s.role==='carbonyl'),hydroxyl=sites.find(s=>s.role==='hydroxyl'),p=new Map([[c.id,[0,0,0]],[m.id,[-1.4,-.7,0]],[carbonyl.id,[0,1.5,0]],[hydroxyl.id,[1.3,-.75,0]],[hydroxyl.hydrogenIds[0],[2.2,-.1,0]]]);m.hydrogens.forEach((id,i)=>p.set(id,[[-2.2,0,.8],[-2.2,0,-.8],[-1.4,-2,0]][i]));return p;
}
export function ethanoicDiagramPositions(g){
 const centres=ethanoicCentres(g),sites=ethanoicOxygenSites(g);if(centres.length!==2||sites.length!==2)return null;const c=centres.find(c=>c.oxygens.length),m=centres.find(c=>c.hydrogens.length===3),carbonyl=sites.find(s=>s.role==='carbonyl'),hydroxyl=sites.find(s=>s.role==='hydroxyl'),p=new Map([[c.id,[170,155]],[m.id,[70,155]],[carbonyl.id,[170,55]],[hydroxyl.id,[260,205]],[hydroxyl.hydrogenIds[0],[300,120]]]);m.hydrogens.forEach((id,i)=>p.set(id,[[25,75],[25,235],[90,265]][i]));return p;
}

// Bounded neutral H-C(=O)-O-CH3 reference; no physical esterification model.
export function methylMethanoateCentres(g){
 if(!moleculeSummary(g).methylmethanoate)return [];
 return g.atoms.filter(a=>a.element==='C').map(c=>{const neighbours=g.bonds.filter(e=>bondHas(e,c.id)).map(e=>e.slice(0,2).find(id=>id!==c.id)),ids=element=>neighbours.filter(id=>g.atoms.find(a=>a.id===id).element===element);return{id:c.id,neighbours,hydrogens:ids('H'),carbons:ids('C'),oxygens:ids('O'),bondingRegions:neighbours.length};});
}
export function methylMethanoateOxygenSites(g){
 if(!moleculeSummary(g).methylmethanoate)return [];
 return g.atoms.filter(a=>a.element==='O').map(o=>{const edges=g.bonds.filter(e=>bondHas(e,o.id)),neighbours=edges.map(e=>e.slice(0,2).find(id=>id!==o.id));return{id:o.id,neighbours,carbonId:neighbours.find(id=>g.atoms.find(a=>a.id===id).element==='C'),hydrogenIds:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='H'),carbonIds:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='C'),role:edges.some(e=>bondOrder(e)===2)?'carbonyl':'ester',bondingRegions:neighbours.length,lonePairs:2};});
}

export function methylMethanoatePositions(g){
 const centres=methylMethanoateCentres(g),sites=methylMethanoateOxygenSites(g);if(centres.length!==2||sites.length!==2)return null;const c=centres.find(c=>c.hydrogens.length===1),m=centres.find(c=>c.hydrogens.length===3),carbonyl=sites.find(s=>s.role==='carbonyl'),ester=sites.find(s=>s.role==='ester'),p=new Map([[c.id,[-1,0,0]],[m.id,[1.6,0,0]],[carbonyl.id,[-1,1.5,0]],[ester.id,[.3,-.75,0]],[c.hydrogens[0],[-2.2,-.7,0]]]);m.hydrogens.forEach((id,i)=>p.set(id,[[2.4,.6,.8],[2.4,.6,-.8],[1.6,-1.3,0]][i]));return p;
}
export function methylMethanoateDiagramPositions(g){
 const centres=methylMethanoateCentres(g),sites=methylMethanoateOxygenSites(g);if(centres.length!==2||sites.length!==2)return null;const c=centres.find(c=>c.hydrogens.length===1),m=centres.find(c=>c.hydrogens.length===3),carbonyl=sites.find(s=>s.role==='carbonyl'),ester=sites.find(s=>s.role==='ester'),p=new Map([[c.id,[100,155]],[m.id,[265,155]],[carbonyl.id,[100,55]],[ester.id,[190,205]],[c.hydrogens[0],[25,210]]]);m.hydrogens.forEach((id,i)=>p.set(id,[[270,55],[300,245],[220,265]][i]));return p;
}
export function recordEthanoicReference(g){return moleculeReady(g,'ethanoicacid')?JSON.parse(JSON.stringify(g)):null;}

export function methylEthanoateDiagramPositions(g){
 const cs=methylEthanoateCentres(g),os=methylEthanoateOxygenSites(g);if(cs.length!==3||os.length!==2)return null;
 const c=cs.find(c=>c.hydrogens.length===0),left=cs.find(c=>c.carbons.length===1&&c.hydrogens.length===3),right=cs.find(c=>c.oxygens.length===1&&c.hydrogens.length===3),carbonyl=os.find(o=>o.role==='carbonyl'),ester=os.find(o=>o.role==='ester');
 const p=new Map([[c.id,[140,140]],[left.id,[50,190]],[right.id,[270,140]],[carbonyl.id,[140,45]],[ester.id,[220,210]]]);
 left.hydrogens.forEach((id,i)=>p.set(id,[[15,95],[15,265],[90,280]][i]));right.hydrogens.forEach((id,i)=>p.set(id,[[270,45],[310,220],[265,285]][i]));return p;
}
export function methylEthanoatePositions(g){
 const cs=methylEthanoateCentres(g),os=methylEthanoateOxygenSites(g);if(cs.length!==3||os.length!==2)return null;
 const c=cs.find(c=>c.hydrogens.length===0),left=cs.find(c=>c.carbons.length===1&&c.hydrogens.length===3),right=cs.find(c=>c.oxygens.length===1&&c.hydrogens.length===3),carbonyl=os.find(o=>o.role==='carbonyl'),ester=os.find(o=>o.role==='ester');
 const p=new Map([[c.id,[0,0,0]],[left.id,[-1.3,-.75,0]],[right.id,[2.6,0,0]],[carbonyl.id,[0,1.5,0]],[ester.id,[1.3,-.75,0]]]);
 left.hydrogens.forEach((id,i)=>p.set(id,[[-2.2,-.1,.8],[-2.2,-.1,-.8],[-1.3,-2,0]][i]));right.hydrogens.forEach((id,i)=>p.set(id,[[3.4,.6,.8],[3.4,.6,-.8],[2.6,-1.3,0]][i]));return p;
}

export function methylMethanoateComparisonReady(g,reference){return moleculeReady(g,'methylmethanoate')&&!!reference&&moleculeReady(reference,'ethanoicacid');}

// Bounded methyl ethanoate reference. Not a physical ester reaction model.
export function methylEthanoateCentres(g){
 if(!moleculeSummary(g).methylethanoate)return [];
 return g.atoms.filter(a=>a.element==='C').map(c=>{const neighbours=g.bonds.filter(e=>bondHas(e,c.id)).map(e=>e.slice(0,2).find(id=>id!==c.id)),ids=element=>neighbours.filter(id=>g.atoms.find(a=>a.id===id).element===element);return{id:c.id,neighbours,hydrogens:ids('H'),carbons:ids('C'),oxygens:ids('O'),bondingRegions:neighbours.length};});
}
export function methylEthanoateOxygenSites(g){
 if(!moleculeSummary(g).methylethanoate)return [];
 return g.atoms.filter(a=>a.element==='O').map(o=>{const edges=g.bonds.filter(e=>bondHas(e,o.id)),neighbours=edges.map(e=>e.slice(0,2).find(id=>id!==o.id));return{id:o.id,neighbours,carbonId:neighbours.find(id=>g.atoms.find(a=>a.id===id).element==='C'),hydrogenIds:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='H'),carbonIds:neighbours.filter(id=>g.atoms.find(a=>a.id===id).element==='C'),role:edges.some(e=>bondOrder(e)===2)?'carbonyl':'ester',bondingRegions:neighbours.length,lonePairs:2};});
}

