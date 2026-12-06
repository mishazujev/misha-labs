import {MOLECULE_MODELS} from './course_lab_models.mjs';
// Explicit neutral C/H/O single-bond graphs. No implicit H or general Lewis/VSEPR solver.
export const valences = Object.freeze({C:4,H:1,O:2});
export function newMolecule(){return {atoms:[],bonds:[],nextId:1,revision:0,views:{},centres:{},rotated:false};}
function changed(g){g.revision++;g.views={};g.centres={};g.rotated=false;return {ok:true};}
export function editMolecule(g,action,...args){
 const [a,b]=args,atom=id=>g.atoms.find(n=>n.id===id);
 if(action==='addAtom'){
  if(!Object.hasOwn(valences,a))return {ok:false,error:'element'};
  if(g.atoms.length>=12)return {ok:false,error:'capacity'};
  g.atoms.push({id:g.nextId++,element:a});
 }else if(action==='deleteAtom'){
  if(!atom(a))return {ok:false,error:'selection'};
  g.atoms=g.atoms.filter(n=>n.id!==a);g.bonds=g.bonds.filter(e=>!e.includes(a));
 }else if(action==='addBond'){
  if(!atom(a)||!atom(b))return {ok:false,error:'selection'};
  if(a===b)return {ok:false,error:'self'};
  if(g.bonds.some(e=>e.includes(a)&&e.includes(b)))return {ok:false,error:'duplicate'};
  if([a,b].some(id=>g.bonds.filter(e=>e.includes(id)).length>=valences[atom(id).element]))return {ok:false,error:'valence'};
  g.bonds.push([a,b]);
 }else if(action==='deleteBond'){
  const i=g.bonds.findIndex(e=>e.includes(a)&&e.includes(b));if(i<0)return {ok:false,error:'selection'};g.bonds.splice(i,1);
 }else return {ok:false,error:'selection'};
 return changed(g);
}
export function moleculeSummary(g){
 const counts={C:0,H:0,O:0};for(const a of g.atoms)counts[a.element]++;
 const unseen=new Set(g.atoms.map(a=>a.id));let components=0;
 while(unseen.size){components++;const stack=[unseen.values().next().value];while(stack.length){const id=stack.pop();if(!unseen.delete(id))continue;for(const e of g.bonds)if(e.includes(id))stack.push(...e.filter(n=>n!==id));}}
 const formula=Object.entries(counts).filter(([,n])=>n).map(([e,n])=>e+(n===1?'':n)).join('')||'∅';
 const saturated=g.atoms.every(a=>g.bonds.filter(e=>e.includes(a.id)).length===valences[a.element]);
 const methane=counts.C===1&&counts.H===4&&counts.O===0&&components===1&&g.bonds.length===4&&saturated;
 const water=counts.C===0&&counts.H===2&&counts.O===1&&components===1&&g.bonds.length===2&&saturated;
 const ethane=counts.C===2&&counts.H===6&&counts.O===0&&components===1&&g.bonds.length===7&&saturated;
 return {formula,components,pairs:g.bonds.length,electrons:2*g.bonds.length,methane,water,ethane,lonePairs:water?2:methane||ethane?0:null};
}
export function visitMoleculeView(g,view,target='methane'){if(['structural','dots','space'].includes(view)&&['methane','water','ethane'].includes(target)&&moleculeSummary(g)[target])g.views[view]=g.revision;}
export function moleculeReady(g,target='methane'){return ['methane','water','ethane'].includes(target)&&moleculeSummary(g)[target]&&g.rotated&&['structural','dots','space'].every(v=>g.views[v]===g.revision)&&(target!=='ethane'||ethaneCentres(g).every(c=>g.centres?.[c.id]===g.revision));}
export function ethaneCentres(g){
 if(!moleculeSummary(g).ethane)return [];
 return g.atoms.filter(a=>a.element==='C').map(a=>{const neighbours=g.bonds.filter(e=>e.includes(a.id)).map(e=>e.find(id=>id!==a.id));return {id:a.id,neighbours,hydrogens:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='H'),carbons:neighbours.filter(id=>g.atoms.find(n=>n.id===id).element==='C')};});
}
export function visitCarbonCentre(g,id){if(!ethaneCentres(g).some(c=>c.id===id))return false;g.centres[id]=g.revision;return true;}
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
export function molecularEvidence(g,target='methane'){
 const summary=moleculeSummary(g),valid=['methane','water','ethane'].includes(target)&&summary[target];
 return {revision:g.revision,summary,viewRevisions:{...g.views},centreRevisions:{...g.centres},carbonCentres:target==='ethane'?ethaneCentres(g):[],rotated:g.rotated,ready:moleculeReady(g,target),reference:valid?{target,geometry:MOLECULE_MODELS[target==='water'?'h2o':'ch4'].geometry,angle:MOLECULE_MODELS[target==='water'?'h2o':'ch4'].angle,angleUnit:'degree',centralLonePairs:summary.lonePairs,idealised:true}:null};
}
