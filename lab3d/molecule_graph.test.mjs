import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newMolecule,editMolecule,moleculeSummary,moleculeReady,visitMoleculeView,methanePositions} from './molecule_graph.mjs';
test('explicit graph validates edits atomically and invalidates view evidence',()=>{
 const g=newMolecule();assert.equal(moleculeReady(g),false);
 editMolecule(g,'addAtom','C');for(let i=0;i<5;i++)editMolecule(g,'addAtom','H');
 const reject=(...args)=>{const before=JSON.stringify(g);assert.equal(editMolecule(g,...args).ok,false);assert.equal(JSON.stringify(g),before);};
 reject('addBond',1,1);reject('addBond',1,99);reject('addAtom','O');
 editMolecule(g,'addBond',1,2);reject('addBond',2,1);reject('addBond',2,3);
 for(let id=3;id<=5;id++)assert.ok(editMolecule(g,'addBond',1,id).ok);
 reject('addBond',1,6);assert.equal(moleculeSummary(g).methane,false);
 editMolecule(g,'deleteAtom',6);assert.deepEqual(moleculeSummary(g),{formula:'CH4',components:1,pairs:4,electrons:8,methane:true});
 for(const v of ['structural','dots','space'])visitMoleculeView(g,v);assert.equal(moleculeReady(g),false);g.rotated=true;assert.ok(moleculeReady(g));
 const positions=[...methanePositions(g).values()].filter(p=>p.some(Boolean));const dot=positions[0].reduce((n,x,i)=>n+x*positions[1][i],0);assert.ok(Math.abs(Math.acos(dot/3)*180/Math.PI-109.47122)<.00001);
 editMolecule(g,'deleteBond',1,2);assert.equal(moleculeReady(g),false);assert.equal(moleculeSummary(g).components,2);assert.equal(methanePositions(g),null);
 editMolecule(g,'deleteAtom',1);assert.equal(g.bonds.length,0);assert.equal(moleculeSummary(g).formula,'H4');
});
