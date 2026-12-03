// Explicit C/H single-bond graphs. No implicit hydrogens or general VSEPR solver.
export const valences = Object.freeze({C:4,H:1});
export function newMolecule(){return {atoms:[],bonds:[],nextId:1,revision:0,views:{},rotated:false};}
function changed(g){g.revision++;g.views={};g.rotated=false;return {ok:true};}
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
 const counts={C:0,H:0};for(const a of g.atoms)counts[a.element]++;
 const unseen=new Set(g.atoms.map(a=>a.id));let components=0;
 while(unseen.size){components++;const stack=[unseen.values().next().value];while(stack.length){const id=stack.pop();if(!unseen.delete(id))continue;for(const e of g.bonds)if(e.includes(id))stack.push(...e.filter(n=>n!==id));}}
 const formula=Object.entries(counts).filter(([,n])=>n).map(([e,n])=>e+(n===1?'':n)).join('')||'∅';
 const methane=counts.C===1&&counts.H===4&&components===1&&g.bonds.length===4&&g.atoms.every(a=>g.bonds.filter(e=>e.includes(a.id)).length===valences[a.element]);
 return {formula,components,pairs:g.bonds.length,electrons:2*g.bonds.length,methane};
}
export function visitMoleculeView(g,view){if(['structural','dots','space'].includes(view)&&moleculeSummary(g).methane)g.views[view]=g.revision;}
export function moleculeReady(g){return moleculeSummary(g).methane&&g.rotated&&['structural','dots','space'].every(v=>g.views[v]===g.revision);}
export function methanePositions(g){
 if(!moleculeSummary(g).methane)return null;
 const center=g.atoms.find(a=>a.element==='C');const dirs=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
 return new Map([[center.id,[0,0,0]],...g.atoms.filter(a=>a.element==='H').map((a,i)=>[a.id,dirs[i]])]);
}
