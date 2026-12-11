import {test} from 'node:test';
import {bondOrder,usedValence,carbonDioxidePositions,carbonDioxideSites} from './molecule_graph.mjs';
import {etheneCentres,ethenePositions} from './molecule_graph.mjs';
import {ethyneCentres,ethynePositions} from './molecule_graph.mjs';
import assert from 'node:assert/strict';
import {newMolecule,editMolecule,moleculeSummary,moleculeReady,visitMoleculeView,methanePositions,waterPositions,molecularEvidence,ethanePositions,ethaneCentres,visitCarbonCentre,ammoniaPositions,ammoniumPositions,recordNeutralNitrogen,ammoniumComparisonReady} from './molecule_graph.mjs';
test('ethyne requires neutral C≡C, two current carbon inspections and actual linear graph-ID positions',()=>{
 const g=newMolecule();for(const element of ['H','C','H','C','H'])editMolecule(g,'addAtom',element);for(const [a,b]of [[2,5],[4,1],[2,4]])editMolecule(g,'addBond',a,b);
 const reject=(...args)=>{const before=JSON.stringify(g);assert.equal(editMolecule(g,...args).ok,false);assert.equal(JSON.stringify(g),before);};reject('setBondOrder',2,5,3);reject('setBondOrder',2,4,4);reject('addBond',1,5,3);reject('addBond',2,2,3);
 editMolecule(g,'setBondOrder',2,4,2);assert.equal(moleculeSummary(g).ethyne,false);assert.equal(ethynePositions(g),null);editMolecule(g,'setBondOrder',2,4,3);assert.equal(moleculeSummary(g).ethyne,false);
 // Order 3 is not atom ID 3: deleting this unused H must retain the C≡C edge.
 editMolecule(g,'deleteAtom',3);assert.equal(g.bonds.length,3);assert.equal(bondOrder(g.bonds[2]),3);const summary=moleculeSummary(g);assert.equal(summary.ethyne,true);assert.equal(summary.ethene,false);assert.equal(summary.ethane,false);assert.equal(summary.formula,'C2H2');assert.equal(summary.totalCharge,0);assert.equal(summary.pairs,5);assert.equal(summary.electrons,10);assert.equal(summary.lonePairs,0);assert.equal(usedValence(g,2),4);
 const centres=ethyneCentres(g),p=ethynePositions(g);assert.deepEqual(centres.map(c=>[c.id,c.hydrogens,c.carbons,c.bondingRegions]),[[2,[5],[4],2],[4,[1],[2],2]]);assert.equal(p.size,4);assert.ok([...p.values()].every(v=>v[1]===0&&v[2]===0));assert.ok(p.get(5)[0]<p.get(2)[0]&&p.get(1)[0]>p.get(4)[0]);for(const c of centres){const origin=p.get(c.id),v=c.neighbours.map(id=>p.get(id).map((value,i)=>value-origin[i]));const cosine=v[0].reduce((sum,value,i)=>sum+value*v[1][i],0)/Math.hypot(...v[0])/Math.hypot(...v[1]);assert.ok(Math.abs(cosine+1)<1e-12);}
 for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'ethyne');g.rotated=true;assert.equal(moleculeReady(g,'ethyne'),false);assert.equal(visitCarbonCentre(g,1,'ethyne'),false);visitCarbonCentre(g,2,'ethyne');assert.equal(moleculeReady(g,'ethyne'),false);visitCarbonCentre(g,4,'ethyne');assert.ok(moleculeReady(g,'ethyne'));const e=molecularEvidence(g,'ethyne');assert.equal(e.reference.angle,180);assert.equal(e.reference.geometry,'linear around each carbon');assert.match(e.reference.source,/openstax.org/);e.carbonCentres[0].hydrogens.pop();assert.equal(ethyneCentres(g)[0].hydrogens.length,1);
 reject('addBond',2,4,3);reject('setCharge',2,1);editMolecule(g,'setBondOrder',2,4,2);assert.equal(ethynePositions(g),null);assert.deepEqual(ethyneCentres(g),[]);assert.deepEqual(g.centres,{});assert.deepEqual(g.views,{});assert.equal(g.rotated,false);editMolecule(g,'setBondOrder',2,4,3);assert.equal(moleculeReady(g,'ethyne'),false);
 editMolecule(g,'addAtom','H');reject('addBond',2,6);assert.equal(molecularEvidence(g,'ethyne').reference,null);editMolecule(g,'deleteAtom',6);editMolecule(g,'deleteBond',2,4);assert.equal(moleculeSummary(g).components,2);editMolecule(g,'addBond',2,4,3);assert.equal(moleculeSummary(g).ethyne,true);assert.equal(moleculeReady(g,'ethyne'),false);
 const other=newMolecule();for(const element of ['C','O','N'])editMolecule(other,'addAtom',element);assert.equal(editMolecule(other,'addBond',1,2,3).error,'bondOrder');assert.equal(editMolecule(other,'addBond',1,3,3).error,'bondOrder');
});
test('ethene requires one neutral C=C and both current three-region carbon inspections, with planar 120-degree graph-ID geometry',()=>{
 const g=newMolecule();for(const element of ['H','C','H','C','H','H'])editMolecule(g,'addAtom',element);for(const [a,b]of [[2,1],[2,3],[4,5],[4,6],[2,4]])editMolecule(g,'addBond',a,b);
 assert.equal(moleculeSummary(g).ethene,false);assert.equal(moleculeSummary(g).pairs,5);assert.equal(ethenePositions(g),null);assert.deepEqual(etheneCentres(g),[]);assert.equal(visitCarbonCentre(g,2,'ethene'),false);
 const reject=(...args)=>{const before=JSON.stringify(g);assert.equal(editMolecule(g,...args).ok,false);assert.equal(JSON.stringify(g),before);};reject('setBondOrder',2,1,2);reject('setBondOrder',2,4,3);reject('addBond',2,2,2);
 editMolecule(g,'setBondOrder',2,4,2);const summary=moleculeSummary(g);assert.equal(summary.ethene,true);assert.equal(summary.ethane,false);assert.equal(summary.co2,false);assert.equal(summary.formula,'C2H4');assert.equal(summary.totalCharge,0);assert.equal(summary.pairs,6);assert.equal(summary.electrons,12);assert.equal(summary.lonePairs,0);assert.equal(usedValence(g,2),4);reject('addBond',2,4,2);reject('addBond',1,5);
 const centres=etheneCentres(g),p=ethenePositions(g);assert.deepEqual(centres.map(c=>[c.id,c.hydrogens,c.carbons,c.bondingRegions]),[[2,[1,3],[4],3],[4,[5,6],[2],3]]);assert.equal(p.size,6);assert.ok([...p.values()].every(v=>v[2]===0));
 for(const c of centres){const origin=p.get(c.id),vectors=c.neighbours.map(id=>p.get(id).map((v,i)=>v-origin[i]));for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const cosine=vectors[i].reduce((n,v,k)=>n+v*vectors[j][k],0)/Math.hypot(...vectors[i])/Math.hypot(...vectors[j]);assert.ok(Math.abs(Math.acos(cosine)*180/Math.PI-120)<1e-10);}}
 for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'ethene');g.rotated=true;assert.equal(moleculeReady(g,'ethene'),false);assert.equal(visitCarbonCentre(g,1,'ethene'),false);visitCarbonCentre(g,2,'ethene');assert.equal(moleculeReady(g,'ethene'),false);visitCarbonCentre(g,4,'ethene');assert.ok(moleculeReady(g,'ethene'));assert.equal(moleculeReady(g,'ethane'),false);const e=molecularEvidence(g,'ethene');assert.equal(e.reference.angle,120);assert.equal(e.reference.geometry,'trigonal planar around each carbon');assert.equal(e.carbonCentres[0].bondingRegions,3);e.carbonCentres[0].hydrogens.pop();assert.equal(etheneCentres(g)[0].hydrogens.length,2);
 editMolecule(g,'setBondOrder',2,4,1);assert.deepEqual(g.centres,{});assert.deepEqual(g.views,{});assert.equal(g.rotated,false);assert.equal(ethenePositions(g),null);editMolecule(g,'setBondOrder',2,4,2);assert.equal(moleculeReady(g,'ethene'),false);
 editMolecule(g,'addAtom','H');reject('addBond',2,7);assert.equal(ethenePositions(g),null);assert.deepEqual(etheneCentres(g),[]);editMolecule(g,'deleteAtom',7);editMolecule(g,'deleteBond',2,4);assert.equal(moleculeSummary(g).components,2);assert.equal(molecularEvidence(g,'ethene').reference,null);editMolecule(g,'addBond',2,4,2);assert.equal(moleculeSummary(g).ethene,true);assert.equal(moleculeReady(g,'ethene'),false);
});
test('neutral CO2 uses weighted C=O bonds, actual endpoints, linear geometry and bounded oxygen lone pairs',()=>{
 const g=newMolecule();for(const element of ['H','H','O','C','O'])editMolecule(g,'addAtom',element);
 const reject=(...args)=>{const before=JSON.stringify(g);assert.equal(editMolecule(g,...args).ok,false);assert.equal(JSON.stringify(g),before);};
 for(const order of [0,3,-1,1.5,'2',null])reject('addBond',4,3,order);
 reject('addBond',1,2,2);reject('addBond',3,5,2);reject('setBondOrder',4,3,2);reject('addBond',4,4,2);
 assert.ok(editMolecule(g,'addBond',4,3,2).ok);assert.ok(editMolecule(g,'addBond',4,5,2).ok);assert.equal(usedValence(g,4),4);assert.equal(usedValence(g,3),2);
 // Bond order 2 is not an endpoint: deleting unrelated atom 2 must preserve both double bonds.
 editMolecule(g,'deleteAtom',2);assert.equal(g.bonds.length,2);editMolecule(g,'deleteAtom',1);
 const s=moleculeSummary(g);assert.equal(s.co2,true);assert.equal(s.formula,'CO2');assert.equal(s.components,1);assert.equal(s.pairs,4);assert.equal(s.electrons,8);assert.equal(s.lonePairs,0);assert.equal(s.totalCharge,0);
 const sites=carbonDioxideSites(g);assert.deepEqual(sites,{carbonId:4,neighbours:[3,5],bondingRegions:2,carbonLonePairs:0,oxygenLonePairs:[{atomId:3,pairs:2},{atomId:5,pairs:2}]});sites.neighbours.pop();assert.equal(carbonDioxideSites(g).neighbours.length,2);
 const p=carbonDioxidePositions(g);assert.deepEqual(p.get(4),[0,0,0]);const a=p.get(3),b=p.get(5);assert.equal(a.reduce((sum,v,i)=>sum+v*b[i],0)/Math.hypot(...a)/Math.hypot(...b),-1);
 reject('addBond',3,4);reject('addBond',3,5);reject('setBondOrder',3,4,3);reject('setCharge',4,1);reject('deleteBond',4,4);
 for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'co2');g.rotated=true;assert.ok(moleculeReady(g,'co2'));assert.equal(moleculeReady(g,'water'),false);assert.equal(molecularEvidence(g,'co2').reference.angle,180);assert.equal(molecularEvidence(g,'co2').reference.centralLonePairs,0);
 editMolecule(g,'setBondOrder',4,3,1);assert.equal(bondOrder(g.bonds[0]),1);assert.equal(moleculeSummary(g).pairs,3);assert.equal(moleculeSummary(g).co2,false);assert.equal(carbonDioxideSites(g),null);assert.equal(carbonDioxidePositions(g),null);assert.equal(molecularEvidence(g,'co2').reference,null);assert.deepEqual(g.views,{});assert.equal(g.rotated,false);
 editMolecule(g,'setBondOrder',4,3,2);assert.equal(moleculeReady(g,'co2'),false);editMolecule(g,'addAtom','O');reject('addBond',4,6,2);assert.equal(moleculeSummary(g).co2,false);editMolecule(g,'deleteAtom',6);editMolecule(g,'deleteBond',4,3);assert.equal(g.bonds.length,1);assert.equal(moleculeSummary(g).components,2);editMolecule(g,'addBond',4,3,2);editMolecule(g,'deleteAtom',3);assert.equal(g.bonds.length,1);assert.deepEqual(g.bonds[0],[4,5,2]);
 const mixed=newMolecule();for(const element of ['C','O','H'])editMolecule(mixed,'addAtom',element);editMolecule(mixed,'addBond',1,2);editMolecule(mixed,'addBond',2,3);const before=JSON.stringify(mixed);assert.equal(editMolecule(mixed,'setBondOrder',1,2,2).error,'valence');assert.equal(JSON.stringify(mixed),before);
});
test('scoped N charge edits are atomic, NH4+ is explicit and tetrahedral, and comparison requires real neutral evidence',()=>{
 const g=newMolecule();for(const element of ['H','N','H','H'])editMolecule(g,'addAtom',element);for(const h of [1,3,4])editMolecule(g,'addBond',2,h);
 const reject=(...args)=>{const before=JSON.stringify(g);assert.equal(editMolecule(g,...args).ok,false);assert.equal(JSON.stringify(g),before);};
 for(const charge of [-1,2,1.5,'1',null,undefined,NaN])reject('setCharge',2,charge);
 reject('setCharge',1,1);reject('setCharge',99,1);assert.equal(recordNeutralNitrogen(g),null);
 for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'ammonia');g.rotated=true;
 const neutral=recordNeutralNitrogen(g),original=JSON.stringify(neutral);assert.ok(neutral);assert.notEqual(neutral,g);
 assert.ok(editMolecule(g,'setCharge',2,1).ok);assert.equal(moleculeSummary(g).totalCharge,1);assert.equal(moleculeSummary(g).ammonia,false);assert.equal(moleculeSummary(g).lonePairs,null);assert.equal(ammoniaPositions(g),null);assert.equal(ammoniumPositions(g),null);assert.equal(molecularEvidence(g,'ammonium').reference,null);assert.deepEqual(g.views,{});assert.equal(g.rotated,false);
 editMolecule(g,'setCharge',2,0);assert.equal(moleculeSummary(g).ammonia,true);assert.equal(moleculeReady(g,'ammonia'),false);
 editMolecule(g,'addAtom','H');reject('addBond',2,5);editMolecule(g,'setCharge',2,1);assert.ok(editMolecule(g,'addBond',2,5).ok);
 const s=moleculeSummary(g);assert.equal(s.formula,'NH4+');assert.equal(s.totalCharge,1);assert.equal(s.ammonium,true);assert.equal(s.ammonia,false);assert.equal(s.pairs,4);assert.equal(s.electrons,8);assert.equal(s.lonePairs,0);assert.equal(molecularEvidence(g,'ammonium').reference.centralLonePairs,0);
 reject('setCharge',2,0);editMolecule(g,'addAtom','H');reject('addBond',2,6);assert.equal(ammoniumPositions(g),null);editMolecule(g,'deleteAtom',6);
 const positions=ammoniumPositions(g);assert.deepEqual(positions.get(2),[0,0,0]);const vectors=[1,3,4,5].map(id=>positions.get(id));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const cosine=vectors[i].reduce((n,v,k)=>n+v*vectors[j][k],0)/Math.hypot(...vectors[i])/Math.hypot(...vectors[j]);assert.ok(Math.abs(cosine+1/3)<1e-12);}
 for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'ammonium');g.rotated=true;assert.ok(moleculeReady(g,'ammonium'));assert.equal(ammoniumComparisonReady(g,null),false);assert.equal(ammoniumComparisonReady(g,newMolecule()),false);assert.ok(ammoniumComparisonReady(g,neutral));assert.equal(JSON.stringify(neutral),original);
 const stale=structuredClone(neutral);editMolecule(stale,'deleteBond',2,1);editMolecule(stale,'addBond',2,1);assert.equal(ammoniumComparisonReady(g,stale),false);
 editMolecule(g,'deleteBond',2,5);assert.equal(ammoniumComparisonReady(g,neutral),false);editMolecule(g,'setCharge',2,0);editMolecule(g,'deleteAtom',5);assert.equal(moleculeSummary(g).ammonia,true);assert.equal(moleculeSummary(g).lonePairs,1);assert.equal(moleculeSummary(g).totalCharge,0);assert.equal(moleculeReady(g,'ammonia'),false);
 for(const element of ['C','O']){const other=newMolecule();editMolecule(other,'addAtom',element);assert.equal(editMolecule(other,'setCharge',1,1).error,'charge');}
});
test('explicit graph validates edits atomically and invalidates view evidence',()=>{
 const g=newMolecule();assert.equal(moleculeReady(g),false);
 editMolecule(g,'addAtom','C');for(let i=0;i<5;i++)editMolecule(g,'addAtom','H');
 const reject=(...args)=>{const before=JSON.stringify(g);assert.equal(editMolecule(g,...args).ok,false);assert.equal(JSON.stringify(g),before);};
 reject('addBond',1,1);reject('addBond',1,99);reject('addAtom','F');
 editMolecule(g,'addBond',1,2);reject('addBond',2,1);reject('addBond',2,3);
 for(let id=3;id<=5;id++)assert.ok(editMolecule(g,'addBond',1,id).ok);
 reject('addBond',1,6);assert.equal(moleculeSummary(g).methane,false);
 editMolecule(g,'deleteAtom',6);assert.deepEqual(moleculeSummary(g),{formula:'CH4',totalCharge:0,components:1,pairs:4,electrons:8,methane:true,water:false,ethane:false,ammonia:false,ammonium:false,co2:false,ethene:false,ethyne:false,lonePairs:0});
 for(const v of ['structural','dots','space'])visitMoleculeView(g,v);assert.equal(moleculeReady(g),false);g.rotated=true;assert.ok(moleculeReady(g));
 const positions=[...methanePositions(g).values()].filter(p=>p.some(Boolean));const dot=positions[0].reduce((n,x,i)=>n+x*positions[1][i],0);assert.ok(Math.abs(Math.acos(dot/3)*180/Math.PI-109.47122)<.00001);
 editMolecule(g,'deleteBond',1,2);assert.equal(moleculeReady(g),false);assert.equal(moleculeSummary(g).components,2);assert.equal(methanePositions(g),null);
 editMolecule(g,'deleteAtom',1);assert.equal(g.bonds.length,0);assert.equal(moleculeSummary(g).formula,'H4');
});
test('neutral ammonia preserves N/H identities, pyramidal 107-degree geometry and one bounded lone pair',()=>{
 const g=newMolecule();for(const element of ['H','N','H','H'])editMolecule(g,'addAtom',element);for(const h of [1,3,4])editMolecule(g,'addBond',2,h);
 const summary=moleculeSummary(g);assert.equal(summary.formula,'NH3');assert.equal(summary.ammonia,true);assert.equal(summary.pairs,3);assert.equal(summary.electrons,6);assert.equal(summary.lonePairs,1);assert.equal(summary.water,false);assert.equal(summary.methane,false);assert.equal(summary.ethane,false);
 const p=ammoniaPositions(g);assert.deepEqual(p.get(2),[0,0,0]);const vectors=[1,3,4].map(id=>p.get(id));assert.ok(vectors.every(v=>v[1]<0));for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){const cosine=vectors[i].reduce((n,v,k)=>n+v*vectors[j][k],0)/Math.hypot(...vectors[i])/Math.hypot(...vectors[j]);assert.ok(Math.abs(Math.acos(cosine)*180/Math.PI-107)<1e-10);}
 assert.equal(waterPositions(g),null);assert.equal(methanePositions(g),null);assert.equal(ethanePositions(g),null);for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'ammonia');g.rotated=true;assert.ok(moleculeReady(g,'ammonia'));assert.equal(moleculeReady(g),false);const e=molecularEvidence(g,'ammonia');assert.equal(e.reference.geometry,'trigonal pyramidal');assert.equal(e.reference.centralLonePairs,1);assert.equal(e.reference.angle,107);
 editMolecule(g,'addAtom','H');const before=JSON.stringify(g);assert.equal(editMolecule(g,'addBond',2,5).error,'valence');assert.equal(JSON.stringify(g),before);assert.equal(moleculeSummary(g).ammonia,false);assert.equal(moleculeSummary(g).lonePairs,null);assert.equal(ammoniaPositions(g),null);assert.equal(molecularEvidence(g,'ammonia').reference,null);editMolecule(g,'deleteAtom',5);assert.equal(moleculeReady(g,'ammonia'),false);
 editMolecule(g,'deleteBond',2,3);assert.equal(moleculeSummary(g).components,2);assert.equal(moleculeSummary(g).lonePairs,null);assert.equal(ammoniaPositions(g),null);assert.equal(g.rotated,false);editMolecule(g,'addBond',2,3);assert.deepEqual(g.views,{});assert.equal(moleculeReady(g,'ammonia'),false);
});
test('ethane preserves graph identities and tetrahedral angles at both centres, with fresh centre evidence required after repair',()=>{
 const g=newMolecule();for(const element of ['H','C','H','H','C','H','H','H'])editMolecule(g,'addAtom',element);
 for(const [a,b]of [[2,1],[2,3],[2,4],[5,6],[5,7],[5,8]])editMolecule(g,'addBond',a,b);
 assert.equal(moleculeSummary(g).formula,'C2H6');assert.equal(moleculeSummary(g).components,2);assert.equal(ethanePositions(g),null);assert.deepEqual(ethaneCentres(g),[]);assert.equal(visitCarbonCentre(g,2),false);
 editMolecule(g,'addBond',2,5);const summary=moleculeSummary(g);assert.equal(summary.ethane,true);assert.equal(summary.pairs,7);assert.equal(summary.electrons,14);assert.equal(summary.lonePairs,0);assert.equal(waterPositions(g),null);assert.equal(methanePositions(g),null);
 const centres=ethaneCentres(g),positions=ethanePositions(g);assert.deepEqual(centres.map(c=>c.id),[2,5]);assert.equal(positions.size,8);assert.equal(new Set([...positions.values()].map(v=>JSON.stringify(v))).size,8);
 for(const c of centres){assert.equal(c.hydrogens.length,3);assert.equal(c.carbons.length,1);const p=positions.get(c.id),vectors=c.neighbours.map(id=>positions.get(id).map((v,i)=>v-p[i]));for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const cosine=vectors[i].reduce((n,v,k)=>n+v*vectors[j][k],0)/Math.hypot(...vectors[i])/Math.hypot(...vectors[j]);assert.ok(Math.abs(cosine+1/3)<1e-12);}}
 for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'ethane');g.rotated=true;assert.equal(moleculeReady(g,'ethane'),false);assert.equal(visitCarbonCentre(g,1),false);visitCarbonCentre(g,2);assert.equal(moleculeReady(g,'ethane'),false);visitCarbonCentre(g,5);assert.ok(moleculeReady(g,'ethane'));assert.equal(moleculeReady(g),false);
 const evidence=molecularEvidence(g,'ethane');assert.equal(evidence.carbonCentres.length,2);evidence.carbonCentres[0].hydrogens.pop();assert.equal(ethaneCentres(g)[0].hydrogens.length,3);
 editMolecule(g,'deleteBond',2,5);assert.deepEqual(g.centres,{});assert.equal(g.rotated,false);assert.equal(molecularEvidence(g,'ethane').reference,null);editMolecule(g,'addBond',2,5);assert.equal(moleculeReady(g,'ethane'),false);assert.deepEqual(g.views,{});
 editMolecule(g,'addAtom','H');const before=JSON.stringify(g);assert.equal(editMolecule(g,'addBond',2,9).error,'valence');assert.equal(JSON.stringify(g),before);assert.equal(moleculeSummary(g).ethane,false);assert.equal(ethanePositions(g),null);
});
test('water has explicit O/H valence, two lone pairs, identity-based bent geometry and target-specific evidence',()=>{
 const g=newMolecule();for(const element of ['H','O','H','H'])editMolecule(g,'addAtom',element);
 editMolecule(g,'addBond',2,1);editMolecule(g,'addBond',2,3);
 const before=JSON.stringify(g);assert.equal(editMolecule(g,'addBond',2,4).error,'valence');assert.equal(JSON.stringify(g),before);
 assert.equal(moleculeSummary(g).water,false);editMolecule(g,'deleteAtom',4);
 assert.deepEqual(moleculeSummary(g),{formula:'H2O',totalCharge:0,components:1,pairs:2,electrons:4,methane:false,water:true,ethane:false,ammonia:false,ammonium:false,co2:false,ethene:false,ethyne:false,lonePairs:2});
 assert.equal(methanePositions(g),null);const p=waterPositions(g),a=p.get(1),b=p.get(3);assert.deepEqual(p.get(2),[0,0,0]);const dot=a.reduce((n,x,i)=>n+x*b[i],0),length=v=>Math.hypot(...v);assert.ok(Math.abs(Math.acos(dot/(length(a)*length(b)))*180/Math.PI-104.5)<1e-10);
 visitMoleculeView(g,'structural');assert.deepEqual(g.views,{});for(const view of ['structural','dots','space'])visitMoleculeView(g,view,'water');g.rotated=true;assert.ok(moleculeReady(g,'water'));assert.equal(moleculeReady(g),false);assert.equal(moleculeReady(g,'unknown'),false);
 const evidence=molecularEvidence(g,'water');assert.equal(evidence.reference.centralLonePairs,2);assert.equal(evidence.reference.angle,104.5);assert.equal(evidence.ready,true);evidence.viewRevisions.space=0;assert.equal(g.views.space,g.revision);
 editMolecule(g,'deleteBond',2,3);assert.equal(moleculeSummary(g).lonePairs,null);assert.equal(molecularEvidence(g,'water').reference,null);assert.equal(waterPositions(g),null);assert.equal(g.rotated,false);editMolecule(g,'addBond',2,3);assert.equal(moleculeReady(g,'water'),false);
});
