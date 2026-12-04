import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newMolecule,editMolecule,moleculeSummary,moleculeReady,visitMoleculeView,methanePositions,waterPositions,molecularEvidence} from './molecule_graph.mjs';
test('explicit graph validates edits atomically and invalidates view evidence',()=>{
 const g=newMolecule();assert.equal(moleculeReady(g),false);
 editMolecule(g,'addAtom','C');for(let i=0;i<5;i++)editMolecule(g,'addAtom','H');
 const reject=(...args)=>{const before=JSON.stringify(g);assert.equal(editMolecule(g,...args).ok,false);assert.equal(JSON.stringify(g),before);};
 reject('addBond',1,1);reject('addBond',1,99);reject('addAtom','N');
 editMolecule(g,'addBond',1,2);reject('addBond',2,1);reject('addBond',2,3);
 for(let id=3;id<=5;id++)assert.ok(editMolecule(g,'addBond',1,id).ok);
 reject('addBond',1,6);assert.equal(moleculeSummary(g).methane,false);
 editMolecule(g,'deleteAtom',6);assert.deepEqual(moleculeSummary(g),{formula:'CH4',components:1,pairs:4,electrons:8,methane:true,water:false,lonePairs:0});
 for(const v of ['structural','dots','space'])visitMoleculeView(g,v);assert.equal(moleculeReady(g),false);g.rotated=true;assert.ok(moleculeReady(g));
 const positions=[...methanePositions(g).values()].filter(p=>p.some(Boolean));const dot=positions[0].reduce((n,x,i)=>n+x*positions[1][i],0);assert.ok(Math.abs(Math.acos(dot/3)*180/Math.PI-109.47122)<.00001);
 editMolecule(g,'deleteBond',1,2);assert.equal(moleculeReady(g),false);assert.equal(moleculeSummary(g).components,2);assert.equal(methanePositions(g),null);
 editMolecule(g,'deleteAtom',1);assert.equal(g.bonds.length,0);assert.equal(moleculeSummary(g).formula,'H4');
});
test('water has explicit O/H valence, two lone pairs, identity-based bent geometry and target-specific evidence',()=>{
 const g=newMolecule();for(const element of ['H','O','H','H'])editMolecule(g,'addAtom',element);
 editMolecule(g,'addBond',2,1);editMolecule(g,'addBond',2,3);
 const before=JSON.stringify(g);assert.equal(editMolecule(g,'addBond',2,4).error,'valence');assert.equal(JSON.stringify(g),before);
 assert.equal(moleculeSummary(g).water,false);editMolecule(g,'deleteAtom',4);
 assert.deepEqual(moleculeSummary(g),{formula:'H2O',components:1,pairs:2,electrons:4,methane:false,water:true,lonePairs:2});
 assert.equal(methanePositions(g),null);const p=waterPositions(g),a=p.get(1),b=p.get(3);assert.deepEqual(p.get(2),[0,0,0]);const dot=a.reduce((n,x,i)=>n+x*b[i],0),length=v=>Math.hypot(...v);assert.ok(Math.abs(Math.acos(dot/(length(a)*length(b)))*180/Math.PI-104.5)<1e-10);
 visitMoleculeView(g,'structural');assert.deepEqual(g.views,{});for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'water');g.rotated=true;assert.ok(moleculeReady(g,'water'));assert.equal(moleculeReady(g),false);assert.equal(moleculeReady(g,'unknown'),false);
 const evidence=molecularEvidence(g,'water');assert.equal(evidence.reference.centralLonePairs,2);assert.equal(evidence.reference.angle,104.5);assert.equal(evidence.ready,true);evidence.viewRevisions.space=0;assert.equal(g.views.space,g.revision);
 editMolecule(g,'deleteBond',2,3);assert.equal(moleculeSummary(g).lonePairs,null);assert.equal(molecularEvidence(g,'water').reference,null);assert.equal(waterPositions(g),null);assert.equal(g.rotated,false);editMolecule(g,'addBond',2,3);assert.equal(moleculeReady(g,'water'),false);
});
