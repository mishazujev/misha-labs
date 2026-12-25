import {SERIAL_DILUTION_STAGES,serialDilutionObservation,serialDilutionReady} from './investigation_models.mjs';
import {sampleComposition,mixSample,drainSample} from './sample_transfer.mjs';
import {dilutionObservation,dilutionReady} from './investigation_models.mjs';
import {foodAcidObservation,makeFoodAcidPlan,foodAcidTrialSnapshot,foodAcidReady} from './investigation_models.mjs';
import test from 'node:test';
import {equilDilutionObservation,equilDilutionReady,makeEquilDilutionPrediction} from './investigation_models.mjs';
test('dilution distinguishes buffered saturated concentration from conserved unsaturated dissolved amount',()=>{
 const samples=['A','B','C'].map((letter,i)=>({letter,temp:22,chem:{V:i===2?50:20,tot:i===2?{}:Object.fromEntries(['Ag','Cl','Na','NO3'].map(k=>[k,i===0?.2:.0001])),solv:{},ind:{}}})),eq=()=>samples.forEach(v=>v.chem.eq=engine.speciate(v.chem.tot,v.chem.V)),task={equilEvidence:{},equilRevision:0,equilRecordedRevision:null,equilPrediction:null};eq();const baseline=equilDilutionObservation(samples,'baseline');assert.ok(baseline);assert.ok(baseline[0].silverMicroM>13);assert.equal(baseline[1].silverMicroM,5);task.equilPrediction=makeEquilDilutionPrediction(samples,task,'half');task.equilEvidence.baseline=baseline;const transfer=(to,n)=>{const c=sampleComposition(samples[2].chem);drainSample(samples[2].chem,n);mixSample(samples[to].chem,c,n);task.equilRevision+=2;eq();};transfer(0,10);transfer(1,20);assert.equal(equilDilutionObservation(samples,'tested',task.equilEvidence),null);transfer(0,10);const rows=equilDilutionObservation(samples,'tested',task.equilEvidence);assert.ok(rows);assert.ok(Math.abs(rows[0].silverMicroM-baseline[0].silverMicroM)<1e-8);assert.ok(Math.abs(rows[0].dissolvedSilver-2*baseline[0].dissolvedSilver)<1e-12);assert.equal(rows[1].silverMicroM,2.5);assert.equal(rows[1].dissolvedSilver,baseline[1].dissolvedSilver);assert.equal(rows[2].volume,10);assert.ok(rows[0].precipitate<baseline[0].precipitate);task.equilEvidence.tested=rows;task.equilRecordedRevision=task.equilRevision;assert.equal(equilDilutionReady(samples,task),true);task.equilRevision+=2;assert.equal(equilDilutionReady(samples,task),false);task.equilRecordedRevision=task.equilRevision;samples[0].temp+=1;assert.equal(equilDilutionReady(samples,task),false);assert.equal(baseline[0].volume,20);
});
import {commonIonObservation,commonIonReady,makeCommonIonPrediction} from './investigation_models.mjs';
test('common-ion observations conserve actual inventories and keep small dissolved silver values at fixed Ksp',()=>{
 const samples=['A','B','C','D'].map((letter,i)=>({letter,temp:22,chem:{V:20,tot:i<2?{Ag:.2,Cl:.2,Na:.2,NO3:.2}:i===2?{Na:.02,Cl:.02}:{},solv:{},ind:{}}})),eq=()=>samples.forEach(v=>v.chem.eq=engine.speciate(v.chem.tot,v.chem.V)),task={commonEvidence:{},commonRevision:0,commonRecordedRevision:null,commonPrediction:null};eq();const baseline=commonIonObservation(samples,'baseline');assert.ok(baseline);assert.ok(baseline[0].silverMicroM>13&&baseline[0].silverMicroM<14);assert.equal(commonIonObservation(samples,'tested'),null);task.commonPrediction=makeCommonIonPrediction(samples,task,'B');assert.equal(makeCommonIonPrediction(samples,task,'A'),null);task.commonEvidence.baseline=baseline;
 const transfer=(from,to,n)=>{const c=sampleComposition(samples[from].chem);drainSample(samples[from].chem,n);mixSample(samples[to].chem,c,n);task.commonRevision+=2;eq();};transfer(2,0,4);transfer(3,1,5);assert.equal(commonIonObservation(samples,'tested',task.commonEvidence),null);transfer(2,0,1);const rows=commonIonObservation(samples,'tested',task.commonEvidence);assert.ok(rows);assert.ok(rows[0].silverMicroM<1);assert.ok(rows[1].silverMicroM>13);assert.ok(rows[0].precipitate>rows[1].precipitate);for(const key of ['silverTotal','chlorideTotal','sodium','nitrate'])assert.ok(Math.abs(rows.reduce((n,r)=>n+r[key],0)-baseline.reduce((n,r)=>n+r[key],0))<1e-10);task.commonEvidence.tested=rows;task.commonRecordedRevision=task.commonRevision;assert.equal(commonIonReady(samples,task),true);assert.equal(task.commonPrediction.lowerSilver,'B');transfer(2,2,1);assert.equal(commonIonReady(samples,task),false);task.commonRecordedRevision=task.commonRevision;assert.equal(commonIonReady(samples,task),true);samples[0].temp+=1;assert.equal(commonIonReady(samples,task),false);samples[0].temp-=1;samples[0].held=true;assert.equal(commonIonReady(samples,task),false);samples[0].held=false;samples[0].chem.tot.Cu=.0001;eq();assert.equal(commonIonReady(samples,task),false);assert.equal(baseline[0].volume,20);
});
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {copperCycleObservation,makeSolubilityDesign,solubilityTrialRecord,chlorideObservation,miscibilityObservation,carbonateObservation,neutralisationObservation,makeMixingPrediction,mixingPredictionSupported,agclSeriesObservation} from './investigation_models.mjs';
import {solubilityTrial} from './phase_state.mjs';
const engine=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../lab/engine.js',import.meta.url),'utf8'),engine);
const copper=()=>['A','B'].map(letter=>({letter,temp:22,solid:0,chem:{V:20,tot:{Cu:2,SO4:2,Cl:.2},solv:{},ind:{}}}));
const eq=samples=>samples.forEach(v=>v.chem.eq=engine.speciate(v.chem.tot,v.chem.V));
const positive=samples=>{samples[0].chem.V=30;samples[0].chem.tot.Na=5;samples[1].chem.V=30;eq(samples);};
const recover=samples=>{samples[0].chem.V=42;samples[0].chem.tot.Cl=6.2;samples[1].chem.V=42;eq(samples);};
test('native copper cycle records matched control, positive and acid recovery with conserved copper',()=>{
 const samples=copper();eq(samples);const evidence={baseline:copperCycleObservation(samples,'baseline')};assert.ok(evidence.baseline);
 positive(samples);evidence.positive=copperCycleObservation(samples,'positive',evidence);assert.ok(evidence.positive);assert.ok(evidence.positive[0].precipitate>1.99);assert.ok(evidence.positive[1].precipitate<1e-7);
 recover(samples);const final=copperCycleObservation(samples,'dissolved',evidence);assert.ok(final);assert.equal(final[0].copper,2);assert.ok(final[0].precipitate<1e-7);assert.equal(final[0].volume,final[1].volume);
 for(const v of samples)assert.ok(Math.abs(v.chem.eq.dis.Cu*v.chem.V-2)<1e-7);
});
test('wrong copper setups, missing stages, and contamination cannot manufacture observations',()=>{
 const samples=copper();eq(samples);assert.equal(copperCycleObservation(samples,'dissolved'),null);
 const baseline=copperCycleObservation(samples,'baseline');positive(samples);assert.equal(copperCycleObservation(samples,'positive'),null);
 const valid=structuredClone(samples);for(const mutate of [()=>samples[1].chem.V=20,()=>samples[1].chem.tot.Na=5,()=>samples[0].chem.tot.Cu=1,()=>samples[0].chem.ind.univ=1,()=>samples[0].solid=.5,()=>samples[1].held=true]){mutate();eq(samples);assert.equal(copperCycleObservation(samples,'positive',{baseline}),null);samples.splice(0,2,...structuredClone(valid));}
 const before=JSON.stringify(samples);const record=copperCycleObservation(samples,'positive',{baseline});record[0].copper=99;assert.equal(JSON.stringify(samples),before);
});
const solventSamples=()=>['A','B'].map((letter,i)=>({letter,temp:22,solid:0,chem:{V:40,tot:{},ind:{},solv:i?{hexane:40}:{}}}));
test('K3-11 design identifies solvent and all three controls before salt, and rejects wrong or late plans',()=>{
 const samples=solventSamples(),task={doses:{}};const design=makeSolubilityDesign(samples,task,'solvent','volumeDoseTemperature',2);assert.equal(design.independent,'solvent');assert.equal(design.controls.length,3);
 for(const [ind,controls]of [['dose','volumeDoseTemperature'],['solvent','volumeOnly'],['temperature','none']])assert.equal(makeSolubilityDesign(samples,task,ind,controls,2),null);
 assert.equal(makeSolubilityDesign(samples,{...task,design},'solvent','volumeDoseTemperature',3),null);
 assert.equal(makeSolubilityDesign(samples,{...task,saltStarted:true},'solvent','volumeDoseTemperature',3),null);
 samples[0].solid=.1;assert.equal(makeSolubilityDesign(samples,task,'solvent','volumeDoseTemperature',3),null);
});
test('retained trials are independent snapshots of hypothesis, controls, measurements, conclusion and notebook',()=>{
 const samples=solventSamples(),task={doses:{A:.5,B:.5},reached:true,hypothesis:{prediction:'hexane',reason:'Initial idea'},design:{independent:'solvent',controls:['volume','dose','temperature']},picks:{outcome:'water'}};
 samples[0].chem.tot={Na:.5/58.44*1000,Cl:.5/58.44*1000};samples[1].solid=.5;task.comparison=solubilityTrial(samples,task.doses);
 const notebook=[{parts:[['key',{reason:'Original'}]]}],record=solubilityTrialRecord(samples,task,notebook);assert.equal(record.skill,'K3-11');assert.equal(record.conclusion,'water');
 task.hypothesis.reason='Changed';task.comparison[0].dose=7;notebook[0].parts[0][1].reason='Changed';assert.equal(record.hypothesis.reason,'Initial idea');assert.equal(record.measurements[0].dose,.5);assert.equal(record.notebook[0].parts[0][1].reason,'Original');
 task.reached=false;assert.equal(solubilityTrialRecord(samples,task,notebook),null);
});
test('the new lab, controls, history and equation prompts have all four language entries',()=>{
 const c=vm.createContext({I18N:{en:{},et:{},ru:{},uk:{}}});vm.runInContext(fs.readFileSync(new URL('./i18n3d.js',import.meta.url),'utf8'),c);
 for(const key of ['copper.steps','copper.row.precip','copper.notReady','k311.designFirst','k311.startRepeat','k311.trialHistory'])for(const lang of ['en','et','ru','uk'])assert.ok(c.I18N[lang]['x.'+key]);
});

const chlorideSamples=key=>['A','B','C','D'].map(letter=>{const kind=letter==='C'?'chloride':letter==='D'?'nitrate':key[letter];return {letter,tilt:0,temp:22,solid:0,chem:{V:20,tot:kind==='chloride'?{Na:2,Cl:2,NO3:.2}:{Na:2,NO3:2.2},ind:{},solv:{}}};});
test('both blinded chloride assignments produce actual AgCl only in the unknown chloride and positive control',()=>{
 for(const key of [{A:'chloride',B:'nitrate'},{A:'nitrate',B:'chloride'}]){
  const samples=chlorideSamples(key);eq(samples);const baseline=chlorideObservation(samples,'baseline',key);assert.ok(baseline);
  for(const v of samples){v.chem.V+=.2;v.chem.tot.Ag=.02;v.chem.tot.NO3+=.02;}eq(samples);
  assert.equal(chlorideObservation(samples,'tested',key),null);const rows=chlorideObservation(samples,'tested',key,{baseline});assert.ok(rows);
  assert.ok(rows.find(r=>r.vessel==='C').precipitate>.019);assert.equal(rows.find(r=>r.vessel==='D').precipitate,0);
  for(const v of samples)assert.ok(Math.abs((v.chem.eq.ppt.AgCl||0)+(v.chem.eq.dis.Ag||0)*v.chem.V-.02)<1e-7);
  assert.equal(rows.find(r=>r.vessel==='A').appearance,key.A==='chloride'?'precipitate':'clear');
 }
});
test('chloride observation rejects missing, extra and contaminated reagent/control doses',()=>{
 const key={A:'chloride',B:'nitrate'},samples=chlorideSamples(key);eq(samples);const baseline=chlorideObservation(samples,'baseline',key);
 for(const v of samples){v.chem.V+=.2;v.chem.tot.Ag=.02;v.chem.tot.NO3+=.02;}eq(samples);const good=structuredClone(samples);
 for(const mutate of [()=>samples[0].chem.tot.Ag=.015,()=>samples[1].chem.V+=.05,()=>samples[3].chem.tot.Cl=1,()=>samples[2].chem.ind.univ=1,()=>samples[1].stowed=true]){mutate();eq(samples);assert.equal(chlorideObservation(samples,'tested',key,{baseline}),null);samples.splice(0,4,...structuredClone(good));}
});

const mixing=()=>['A','B','C','D'].map((letter,i)=>({letter,temp:22,tilt:0,solid:0,layerSettle:1,chem:{V:20,tot:{},ind:{},solv:i===2?{ethanol:20}:i===3?{hexane:20}:{}}}));
const addOrganics=s=>{for(const [i,id]of ['ethanol','hexane'].entries()){s[i].chem.V=30;s[i].chem.solv[id]=10;s[i+2].chem.V=10;s[i+2].chem.solv[id]=10;}};
test('new native miscibility reference records actual matched binary phases and conserves water and donor solvents',()=>{
 const s=mixing(),e={baseline:miscibilityObservation(s,'baseline'),shaken:{A:true,B:true}};assert.ok(e.baseline);addOrganics(s);const before=JSON.stringify(s),rows=miscibilityObservation(s,'mixed',e);assert.deepEqual(rows.map(r=>r.phaseCount),[1,2,1,1]);assert.deepEqual(rows[1].layers.map(l=>l.id),['water','hexane']);assert.equal(rows.reduce((n,r)=>n+r.water,0),40);assert.equal(rows.reduce((n,r)=>n+r.organic,0),40);rows[0].layers[0].volume=99;assert.equal(JSON.stringify(s),before);
});
test('miscibility evidence rejects missing baseline/shakes, unsettled phases, wrong solvent, contamination and unmatched controls',()=>{
 const s=mixing(),baseline=miscibilityObservation(s,'baseline');addOrganics(s);assert.equal(miscibilityObservation(s,'mixed'),null);assert.equal(miscibilityObservation(s,'mixed',{baseline}),null);const valid=structuredClone(s),e={baseline,shaken:{A:true,B:true}};
 for(const mutate of [()=>s[1].layerSettle=.5,()=>s[0].chem.V=29,()=>s[0].chem.solv={hexane:10},()=>s[0].chem.tot.Na=1,()=>s[0].temp=24,()=>s[3].chem.V=20,()=>s[0].stowed=true,()=>s[1].stir=.5]){mutate();assert.equal(miscibilityObservation(s,'mixed',e),null);s.splice(0,4,...structuredClone(valid));}
});

const carbonate=()=>['A','B'].map((letter,i)=>({letter,temp:22,tilt:0,solid:0,co2Released:0,chem:{V:20,tot:i?{Na:4,Cl:4}:{Na:4,Ct:2},solv:{},ind:{}}}));
function carbonateEq(samples){for(const v of samples)v.co2Released+=engine.equilibrate(v.chem);}
function addAcid(samples){for(const v of samples){v.chem.V+=10;v.chem.tot.Cl=(v.chem.tot.Cl||0)+5;}carbonateEq(samples);}
test('new carbonate lab uses actual released CO2 and conserves carbon after visual bubbles fade',()=>{
 const s=carbonate();carbonateEq(s);const baseline=carbonateObservation(s,'baseline');assert.ok(baseline);addAcid(s);const rows=carbonateObservation(s,'acid',{baseline});assert.ok(rows);assert.ok(rows[0].co2Released>.9&&rows[0].co2Released<1);assert.equal(rows[1].co2Released,0);assert.equal(rows[0].totalCarbon,2);assert.equal(rows[0].volume,rows[1].volume);
 s[0].gas=0;carbonateEq(s);assert.ok(carbonateObservation(s,'acid',{baseline}));const before=JSON.stringify(s);rows[0].totalCarbon=99;assert.equal(JSON.stringify(s),before);
});
test('carbonate evidence rejects missing baselines, acid/dose/control errors, lost carbon and contamination',()=>{
 const s=carbonate();carbonateEq(s);const baseline=carbonateObservation(s,'baseline');addAcid(s);assert.equal(carbonateObservation(s,'acid'),null);const valid=structuredClone(s);
 for(const mutate of [()=>s[1].chem.tot.Cl=4,()=>s[0].chem.V=25,()=>s[0].co2Released=0,()=>s[1].co2Released=.1,()=>s[0].chem.tot.Na=2,()=>s[0].chem.solv.ethanol=1,()=>s[1].held=true,()=>s[0].temp=50]){mutate();assert.equal(carbonateObservation(s,'acid',{baseline}),null);s.splice(0,2,...structuredClone(valid));}
});

const neutral=()=>['A','B'].map(letter=>({letter,temp:22,tilt:0,solid:0,neutPrev:0,chem:{V:20,tot:{Cl:2},solv:{},ind:{}}}));
test('neutralisation lab records actual pH and a matched no-base thermal comparison',()=>{
 const s=neutral();eq(s);const baseline=neutralisationObservation(s,'baseline');for(const v of s)v.chem.V=23;s[0].chem.tot.Na=1.5;s[0].neutPrev=1.5;s[0].temp+=1.5*57.3/(23*4.18);eq(s);const rows=neutralisationObservation(s,'compared',{baseline});assert.ok(rows);assert.ok(rows[0].pH>1.6&&rows[0].pH<1.8);assert.ok(rows[1].pH<1.1);assert.ok(rows[0].deltaTemperature>.8);assert.equal(rows[1].deltaTemperature,0);assert.equal(neutralisationObservation(s,'compared'),null);
 const valid=structuredClone(s);for(const mutate of [()=>s[1].chem.tot.Na=2,()=>s[0].temp=22,()=>s[0].heatSource={},()=>s[0].chem.V=25,()=>s[0].chem.ind.univ=1]){mutate();eq(s);assert.equal(neutralisationObservation(s,'compared',{baseline}),null);s.splice(0,2,...structuredClone(valid));}
});
test('miscibility prediction locks an original claim and reason before transfer, preserves incorrect predictions and rejects late records',()=>{
 const s=mixing(),task={mixingEvidence:{baseline:miscibilityObservation(s,'baseline')}};assert.equal(makeMixingPrediction(s,task,'oneTwo','short',0),null);const record=makeMixingPrediction(s,task,'bothTwo','I predict two phases in both because of their structures.',1);assert.ok(record);task.mixingPrediction=record;assert.equal(makeMixingPrediction(s,task,'oneTwo','A different claim after locking.',2),null);task.mixingEvidence.mixed=[{phaseCount:1},{phaseCount:2}];assert.equal(mixingPredictionSupported(task),false);task.mixingPrediction=null;task.mixingStarted=true;assert.equal(makeMixingPrediction(s,task,'oneTwo','After restoring the samples.',3),null);
});

const agclSeries=()=>['A','B','C'].map((letter,i)=>({letter,temp:22,tilt:0,solid:0,chem:{V:20,tot:i===2?{Ag:2,NO3:2}:{Na:1,Cl:1,NO3:.2},solv:{},ind:{}}}));
function seriesDose(s){s[0].chem.V+=5;s[0].chem.tot.Ag=(s[0].chem.tot.Ag||0)+.5;s[0].chem.tot.NO3+=.5;s[1].chem.V+=5;s[2].chem.V-=5;s[2].chem.tot.Ag-=.5;s[2].chem.tot.NO3-=.5;eq(s);}
test('native AgCl dose series uses actual equilibrium, retained donors and dissolved ions to establish a plateau with conserved silver/chloride',()=>{
 const s=agclSeries();eq(s);const evidence={baseline:agclSeriesObservation(s,'baseline')};assert.ok(evidence.baseline);
 for(const stage of ['first','equivalent','excess']){seriesDose(s);evidence[stage]=agclSeriesObservation(s,stage,evidence);assert.ok(evidence[stage]);const [a,b,c]=evidence[stage];assert.ok(Math.abs(a.precipitate+a.dissolvedSilver+c.silverTotal-2)<1e-9);assert.ok(Math.abs(a.precipitate+a.dissolvedChloride-1)<1e-9);assert.equal(b.precipitate,0);}
 assert.ok(evidence.first[0].precipitate>.49&&evidence.first[0].precipitate<.51);assert.ok(evidence.excess[0].precipitate-evidence.equivalent[0].precipitate<.002);assert.ok(evidence.excess[0].dissolvedSilver>.49);assert.ok(evidence.excess[0].dissolvedChloride<.001);assert.equal(s[2].chem.V,5);
});
test('AgCl series rejects skipped stages, contaminated controls, wrong doses and missing donor inventories',()=>{
 const s=agclSeries();eq(s);const baseline=agclSeriesObservation(s,'baseline');seriesDose(s);assert.equal(agclSeriesObservation(s,'first'),null);assert.equal(agclSeriesObservation(s,'excess',{baseline}),null);const valid=structuredClone(s);
 for(const mutate of [()=>s[1].chem.tot.Ag=.5,()=>s[2].chem.V=20,()=>s[0].chem.V=24,()=>s[0].chem.ind.univ=1,()=>s[2].stowed=true,()=>s[0].temp=40]){mutate();eq(s);assert.equal(agclSeriesObservation(s,'first',{baseline}),null);s.splice(0,3,...structuredClone(valid));}
});

const food=()=>['A','B'].map((letter,i)=>({letter,temp:22,solid:0,chem:{V:20,tot:i?{}:{Ac:2},ind:{},solv:{}}}));
const planDraft={question:'How does adding water change the acid pH?',procedure:'Wear PPE, record baseline, add measured water to both samples, record and repeat.',independent:'waterAdded',controls:'volumeTemperature',equipment:'pipettePh'};
const foodTask=()=>({foodPlan:null,foodStarted:false,foodTrials:[],foodEvidence:{},foodRevision:0,foodDilutedRevision:null,foodTrialSaved:false});
test('K3-19 saves a bounded editable plan only before actual dosing and with valid controls',()=>{
 const samples=food();eq(samples);const t=foodTask(),p=makeFoodAcidPlan(samples,t,planDraft,1);assert.ok(p);assert.equal(p.question,planDraft.question);assert.deepEqual(p.equipment,['beakers','10mLPipette','modelPH']);
 for(const draft of [{...planDraft,question:''},{...planDraft,procedure:'short'},{...planDraft,independent:'acidAdded'},{...planDraft,controls:'colour'},{...planDraft,equipment:'spoon'}])assert.equal(makeFoodAcidPlan(samples,t,draft,1),null);
 t.foodStarted=true;assert.equal(makeFoodAcidPlan(samples,t,planDraft,1),null);t.foodStarted=false;t.foodPlan=p;assert.equal(makeFoodAcidPlan(samples,t,planDraft,1),null);
});
test('K3-19 records actual conserved acid and water blank with half concentration, not neutralisation',()=>{
 const samples=food();eq(samples);const baseline=foodAcidObservation(samples,'baseline');assert.ok(baseline);assert.ok(baseline[0].pH>2.8&&baseline[0].pH<2.9);assert.equal(foodAcidObservation(samples,'diluted'),null);
 for(const v of samples)v.chem.V=40;eq(samples);const rows=foodAcidObservation(samples,'diluted',{baseline});assert.ok(rows);assert.equal(rows[0].acidMmol,2);assert.equal(rows[0].concentration,.05);assert.ok(rows[0].pH>3&&rows[0].pH<3.1);assert.ok(rows[0].pH-baseline[0].pH>.14);assert.ok(Math.abs(rows[1].pH-7)<1e-8);
 for(const change of [s=>s[0].chem.tot.Na=.01,s=>s[0].chem.tot.Ac=1.99,s=>s[0].chem.V=39,s=>s[1].temp=24,s=>s[0].chem.ind.univ=1,s=>s[0].chem.solv.ethanol=.01,s=>s[0].held=true,s=>s[0].tilt=5]){const wrong=JSON.parse(JSON.stringify(samples));change(wrong);eq(wrong);assert.equal(foodAcidObservation(wrong,'diluted',{baseline}),null);}
});
test('K3-19 retains independent fresh repeats and rejects stale or repaired current evidence',()=>{
 const samples=food(),t=foodTask();eq(samples);t.foodPlan=makeFoodAcidPlan(samples,t,planDraft,1);t.foodEvidence.baseline=foodAcidObservation(samples,'baseline');for(const v of samples)v.chem.V=40;eq(samples);t.foodRevision=4;t.foodDilutedRevision=4;t.foodEvidence.diluted=foodAcidObservation(samples,'diluted',t.foodEvidence);
 const first=foodAcidTrialSnapshot(samples,t,'first trial');assert.ok(first);t.foodTrials.push(first);t.foodTrialSaved=true;assert.equal(foodAcidReady(samples,t),false);assert.equal(foodAcidTrialSnapshot(samples,t,''),null);
 const archived=JSON.stringify(first),fresh=food();eq(fresh);const next={...foodTask(),foodPlan:t.foodPlan,foodTrials:t.foodTrials};next.foodEvidence.baseline=foodAcidObservation(fresh,'baseline');for(const v of fresh)v.chem.V=40;eq(fresh);next.foodRevision=4;next.foodDilutedRevision=4;next.foodEvidence.diluted=foodAcidObservation(fresh,'diluted',next.foodEvidence);const second=foodAcidTrialSnapshot(fresh,next,'second trial');assert.equal(second.number,2);t.foodTrials.push(second);assert.equal(foodAcidReady(samples,t),true);t.foodEvidence.diluted[0].pH=0;assert.equal(JSON.stringify(first),archived);assert.equal(second.diluted[0].pH,first.diluted[0].pH);assert.equal(foodAcidReady(samples,t),false);t.foodEvidence.diluted[0].pH=first.diluted[0].pH;t.foodRevision++;assert.equal(foodAcidReady(samples,t),false);
});

const dilution=()=>['A','C'].map((letter,i)=>({letter,temp:22,solid:0,chem:{V:i?20:0,tot:i?{Na:2,Cl:2}:{},solv:{},ind:{}}}));
function aliquot(s){s[0].chem.V=10;s[0].chem.tot={Na:1,Cl:1};s[1].chem.V=10;s[1].chem.tot={Na:1,Cl:1};}
test('K1-16 measures actual stock loss, conserved solute and amount over final volume',()=>{
 const s=dilution(),e={baseline:dilutionObservation(s,'baseline')};assert.ok(e.baseline);assert.equal(e.baseline[0].concentration,null);aliquot(s);e.aliquot=dilutionObservation(s,'aliquot',e);assert.ok(e.aliquot);assert.equal(e.baseline[1].volume-e.aliquot[1].volume,10);assert.equal(e.aliquot[0].amountMol,.001);assert.equal(e.aliquot[0].concentration,.1);s[0].chem.V=20;e.diluted=dilutionObservation(s,'diluted',e);assert.ok(e.diluted);assert.equal(e.diluted[0].volumeL,.020);assert.equal(e.diluted[0].concentration,.050);for(const ion of ['sodium','chloride'])assert.equal(e.diluted.reduce((sum,r)=>sum+r[ion],0),2);
});
test('K1-16 rejects skipped stages, absent stock loss, incorrect volume, contamination and mismatched conditions',()=>{
 const s=dilution(),e={baseline:dilutionObservation(s,'baseline')};aliquot(s);assert.equal(dilutionObservation(s,'aliquot'),null);e.aliquot=dilutionObservation(s,'aliquot',e);s[0].chem.V=20;assert.equal(dilutionObservation(s,'diluted',{baseline:e.baseline}),null);
 for(const mutate of [s=>s[1].chem.V=20,s=>s[1].chem.tot.Na=2,s=>s[0].chem.V=10,s=>s[0].chem.tot.Cl=.5,s=>s[0].chem.tot.Ac=.1,s=>s[0].chem.ind.univ=1,s=>s[1].chem.solv.ethanol=.1,s=>s[0].temp=24,s=>s[1].held=true]){const wrong=structuredClone(s);mutate(wrong);assert.equal(dilutionObservation(wrong,'diluted',e),null);}
});
test('K1-16 current proof is independent and cannot survive an edit/repair',()=>{
 const s=dilution(),t={dilutionEvidence:{baseline:dilutionObservation(s,'baseline')},dilutionRevision:3,dilutionRecordedRevision:3};aliquot(s);t.dilutionEvidence.aliquot=dilutionObservation(s,'aliquot',t.dilutionEvidence);s[0].chem.V=20;t.dilutionEvidence.diluted=dilutionObservation(s,'diluted',t.dilutionEvidence);assert.equal(dilutionReady(s,t),true);s[0].chem.V=21;assert.equal(t.dilutionEvidence.diluted[0].volume,20);assert.equal(dilutionReady(s,t),false);s[0].chem.V=20;t.dilutionRevision++;assert.equal(dilutionReady(s,t),false);
});

const serial=()=>['A','B','C'].map((letter,i)=>({letter,temp:22,solid:0,chem:{V:i===2?20:0,tot:i===2?{Na:2,Cl:2}:{},solv:{},ind:{},temp:22}}));
function serialTransfer(s,from,to,volume){const comp=sampleComposition(s[from].chem);drainSample(s[from].chem,volume);mixSample(s[to].chem,comp,volume);}
function serialWater(v){mixSample(v.chem,{tot:{},ind:{},solv:{},temp:22},10);}
function serialStages(s){const e={baseline:serialDilutionObservation(s,'baseline')};serialTransfer(s,2,0,10);e.firstAliquot=serialDilutionObservation(s,'firstAliquot',e);serialWater(s[0]);e.firstDilution=serialDilutionObservation(s,'firstDilution',e);serialTransfer(s,0,1,10);e.secondAliquot=serialDilutionObservation(s,'secondAliquot',e);serialWater(s[1]);e.secondDilution=serialDilutionObservation(s,'secondDilution',e);return e;}
test('serial dilution uses actual intermediate transfers and conserves both ions in all five states',()=>{
 const s=serial(),e=serialStages(s);assert.deepEqual(Object.keys(e),SERIAL_DILUTION_STAGES);assert.ok(Object.values(e).every(Boolean));assert.equal(e.firstDilution[0].concentration,.05);assert.equal(e.firstDilution[0].volume,20);assert.equal(e.secondAliquot[0].volume,10);assert.equal(e.secondAliquot[1].sodium,.5);assert.equal(e.secondDilution[1].amountMol,.0005);assert.equal(e.secondDilution[1].volumeL,.02);assert.equal(e.secondDilution[1].concentration,.025);for(const rows of Object.values(e))for(const ion of ['sodium','chloride'])assert.ok(Math.abs(rows.reduce((sum,r)=>sum+r[ion],0)-2)<1e-12);
});
test('serial dilution rejects missing stages, original-stock assumptions, contamination and invalid donor setups',()=>{
 const s=serial(),e=serialStages(s);assert.equal(serialDilutionObservation(s,'secondDilution',{baseline:e.baseline}),null);const valid=structuredClone(s);
 for(const mutate of [s=>s[1].chem.tot.Na=1,s=>s[1].chem.tot.Cl=1,s=>s[0].chem.V=20,s=>s[2].chem.V=20,s=>s[1].chem.tot.Ac=.1,s=>s[0].chem.ind.univ=1,s=>s[1].chem.solv.ethanol=1,s=>s[1].temp=24,s=>s[0].held=true,s=>s[2].tilt=5]){const wrong=structuredClone(valid);mutate(wrong);assert.equal(serialDilutionObservation(wrong,'secondDilution',e),null);}
 const before=serial();const evidence={baseline:serialDilutionObservation(before,'baseline')};serialTransfer(before,2,0,10);evidence.firstAliquot=serialDilutionObservation(before,'firstAliquot',evidence);serialWater(before[0]);evidence.firstDilution=serialDilutionObservation(before,'firstDilution',evidence);serialTransfer(before,2,1,5);assert.equal(serialDilutionObservation(before,'secondAliquot',evidence),null);
});
test('serial final proof is current while historical intermediate snapshots remain independent',()=>{
 const s=serial(),e=serialStages(s),t={serialEvidence:e,serialRevision:6,serialRecordedRevision:6};assert.equal(serialDilutionReady(s,t),true);const history=JSON.stringify(e);serialTransfer(s,0,1,1);assert.equal(serialDilutionReady(s,t),false);assert.equal(JSON.stringify(e),history);const fresh=serial(),saved=serialStages(fresh);const task={serialEvidence:saved,serialRevision:8,serialRecordedRevision:6};assert.equal(serialDilutionReady(fresh,task),false);assert.equal(saved.firstDilution[0].volume,20);assert.equal(saved.secondDilution[0].volume,10);
});
import {sulfateObservation,sulfateReady} from './investigation_models.mjs';
const sulfate=()=>['A','B','C'].map((letter,i)=>({letter,temp:22,solid:0,chem:{V:20,tot:[{Na:4,SO4:2},{Na:4,NO3:4},{Ba:2,Cl:4}][i],solv:{},ind:{}}}));
test('sulfate comparison uses two actual finite-donor aliquots and conserved Ba/sulfate/chloride',()=>{
 const s=sulfate();eq(s);const e={baseline:sulfateObservation(s,'baseline')};assert.ok(e.baseline);serialTransfer(s,2,0,5);eq(s);assert.equal(sulfateObservation(s,'tested',e),null);serialTransfer(s,2,1,5);eq(s);e.tested=sulfateObservation(s,'tested',e);assert.ok(e.tested);assert.ok(e.tested[0].precipitate>.499);assert.equal(e.tested[1].precipitate,0);assert.equal(e.tested[2].volume,10);for(const [ion,total]of [['bariumTotal',2],['sulfateTotal',2],['chloride',4]])assert.equal(e.tested.reduce((n,r)=>n+r[ion],0),total);
 const t={sulfateEvidence:e,sulfateRevision:4,sulfateRecordedRevision:4};assert.equal(sulfateReady(s,t),true);const before=JSON.stringify(e);serialTransfer(s,2,2,1);eq(s);t.sulfateRevision+=2;assert.equal(sulfateReady(s,t),false);assert.equal(JSON.stringify(e),before);
});
test('sulfate evidence rejects skipped baseline, wrong doses/reagents/control, contamination and mismatched conditions',()=>{
 const s=sulfate();eq(s);const e={baseline:sulfateObservation(s,'baseline')};serialTransfer(s,2,0,5);serialTransfer(s,2,1,5);eq(s);assert.equal(sulfateObservation(s,'tested'),null);
 for(const mutate of [s=>s[0].chem.V=24,s=>s[1].chem.tot.SO4=.2,s=>s[2].chem.tot.Ba=2,s=>s[0].chem.tot.Ag=.1,s=>s[1].chem.ind.univ=1,s=>s[1].chem.solv.ethanol=1,s=>s[0].held=true,s=>s[1].temp=24,s=>s[2].tilt=5]){const bad=structuredClone(s);mutate(bad);eq(bad);assert.equal(sulfateObservation(bad,'tested',e),null);}
});
import {sulfateLimitObservation,sulfateLimitReady,makeSulfateLimitPrediction} from './investigation_models.mjs';
const sulfateLimited=()=>['A','B','C'].map((letter,i)=>({letter,temp:22,solid:0,chem:{V:20,tot:[{Na:2,SO4:.25,NO3:1.5},{Na:2,SO4:1},{Ba:2,Cl:4}][i],solv:{},ind:{}}}));
test('equal actual Ba aliquots expose different limiting ions with conserved total and dissolved/solid inventories',()=>{
 const s=sulfateLimited();eq(s);const t={sulfateLimitRevision:0,sulfateLimitEvidence:{}};t.sulfateLimitPrediction=makeSulfateLimitPrediction(s,t,'A');assert.equal(t.sulfateLimitPrediction.largerPrecipitate,'A');t.sulfateLimitEvidence.baseline=sulfateLimitObservation(s,'baseline');serialTransfer(s,2,0,5);eq(s);assert.equal(sulfateLimitObservation(s,'tested',t.sulfateLimitEvidence),null);serialTransfer(s,2,1,5);eq(s);t.sulfateLimitEvidence.tested=sulfateLimitObservation(s,'tested',t.sulfateLimitEvidence);t.sulfateLimitRevision=t.sulfateLimitRecordedRevision=4;const rows=t.sulfateLimitEvidence.tested;assert.ok(rows);assert.ok(Math.abs(rows[0].precipitate-.25)<1e-6);assert.ok(Math.abs(rows[1].precipitate-.5)<1e-6);assert.ok(rows[0].dissolvedBarium>.249);assert.ok(rows[1].dissolvedSulfate>.499);assert.ok(rows[0].dissolvedSulfate>0&&rows[1].dissolvedBarium>0);for(const r of rows){assert.ok(Math.abs(r.precipitate+r.dissolvedBarium-r.bariumTotal)<1e-10);assert.ok(Math.abs(r.precipitate+r.dissolvedSulfate-r.sulfateTotal)<1e-10);}for(const [ion,n]of [['bariumTotal',2],['sulfateTotal',1.25],['chloride',4]])assert.equal(rows.reduce((n,r)=>n+r[ion],0),n);assert.equal(sulfateLimitReady(s,t),true);
 const history=JSON.stringify(t.sulfateLimitEvidence);serialTransfer(s,2,2,1);eq(s);t.sulfateLimitRevision+=2;assert.equal(sulfateLimitReady(s,t),false);assert.equal(JSON.stringify(t.sulfateLimitEvidence),history);
});
test('limiting comparison requires a valid pre-dose prediction but retains incorrect hypotheses',()=>{
 const s=sulfateLimited();eq(s);const t={sulfateLimitRevision:0};for(const choice of ['A','B','same'])assert.equal(makeSulfateLimitPrediction(s,t,choice).largerPrecipitate,choice);assert.equal(makeSulfateLimitPrediction(s,t,''),null);assert.equal(makeSulfateLimitPrediction(s,{...t,sulfateLimitPrediction:{largerPrecipitate:'A'}},'B'),null);serialTransfer(s,2,0,5);eq(s);assert.equal(makeSulfateLimitPrediction(s,t,'B'),null);serialTransfer(s,0,2,5);eq(s);assert.equal(makeSulfateLimitPrediction(s,{sulfateLimitRevision:4},'B'),null);
});
test('limiting-ion proof rejects skipped stages, control/dose errors, contamination and invalid conditions',()=>{
 const s=sulfateLimited();eq(s);const e={baseline:sulfateLimitObservation(s,'baseline')};serialTransfer(s,2,0,5);serialTransfer(s,2,1,5);eq(s);assert.equal(sulfateLimitObservation(s,'tested'),null);for(const mutate of [s=>s[0].chem.V=24,s=>s[0].chem.tot.SO4=1,s=>s[1].chem.tot.Ba=.4,s=>s[2].chem.V=20,s=>s[1].chem.tot.Ag=.1,s=>s[0].chem.ind.univ=1,s=>s[1].chem.solv.ethanol=1,s=>s[1].temp=24,s=>s[0].held=true,s=>s[2].tilt=5]){const bad=structuredClone(s);mutate(bad);eq(bad);assert.equal(sulfateLimitObservation(bad,'tested',e),null);}const t={sulfateLimitEvidence:{...e,tested:sulfateLimitObservation(s,'tested',e)},sulfateLimitRevision:4,sulfateLimitRecordedRevision:4};assert.equal(sulfateLimitReady(s,t),false);
});

import {solidReservoirObservation,solidReservoirReady,makeSolidReservoirPrediction} from './investigation_models.mjs';
function reservoirFixture(){
 const samples=['A','B','C'].map((letter,i)=>({letter,temp:22,chem:{V:i===2?50:20,tot:i===2?{}:Object.fromEntries(['Ag','Cl','Na','NO3'].map(k=>[k,i===0?.0004:.2])),solv:{},ind:{}}}));
 const equilibrate=()=>eq(samples),task={reservoirEvidence:{},reservoirRevision:0,reservoirRecordedRevision:null,reservoirPrediction:null};equilibrate();
 const transfer=(from,to,n)=>{const c=sampleComposition(samples[from].chem);drainSample(samples[from].chem,n);mixSample(samples[to].chem,c,n);task.reservoirRevision+=2;equilibrate();};
 const record=stage=>task.reservoirEvidence[stage]=solidReservoirObservation(samples,stage,task.reservoirEvidence);
 return{samples,task,transfer,record,equilibrate};
}
test('finite solid reservoir buffers first dilution then exhausts, conserving all actual AgCl inventory',()=>{
 const{samples,task,transfer,record}=reservoirFixture();assert.equal(solidReservoirObservation(samples,'first'),null);task.reservoirPrediction=makeSolidReservoirPrediction(samples,task,'same');assert.ok(task.reservoirPrediction);assert.equal(makeSolidReservoirPrediction(samples,task,'lower'),null);const baseline=record('baseline');transfer(2,0,5);transfer(2,1,5);const first=record('first');assert.ok(first);assert.ok(first[0].precipitate>0&&first[0].precipitate<baseline[0].precipitate);assert.ok(Math.abs(first[0].silverMicroM-baseline[0].silverMicroM)<1e-8);assert.ok(Math.abs(first[0].qRatio-1)<1e-8);transfer(2,0,10);transfer(2,0,5);transfer(2,1,10);transfer(2,1,5);const final=record('tested');assert.ok(final);assert.equal(final[0].precipitate,0);assert.equal(final[0].dissolvedSilver,.0004);assert.ok(Math.abs(final[0].silverMicroM-10)<1e-10);assert.ok(Math.abs(final[0].qRatio-5/9)<1e-10);assert.ok(final[1].precipitate>.19);assert.ok(Math.abs(final[1].qRatio-1)<1e-8);for(const k of ['silverTotal','chlorideTotal','sodium','nitrate'])assert.ok(Math.abs(final.reduce((n,r)=>n+r[k],0)-baseline.reduce((n,r)=>n+r[k],0))<1e-12);assert.deepEqual(final.map(r=>r.volume),[40,40,10]);task.reservoirRecordedRevision=task.reservoirRevision;assert.equal(solidReservoirReady(samples,task),true);transfer(2,2,1);assert.equal(solidReservoirReady(samples,task),false);assert.equal(baseline[0].volume,20);assert.equal(first[0].volume,25);assert.equal(task.reservoirPrediction.concentrationA,'same');
});
test('reservoir rejects wrong doses, stage skipping, contamination, temperature changes and current invalid setup',()=>{
 const f=reservoirFixture(),{samples,task,transfer,record,equilibrate}=f;assert.equal(makeSolidReservoirPrediction(samples,task,'half'),null);task.reservoirPrediction=makeSolidReservoirPrediction(samples,task,'lower');record('baseline');transfer(2,0,4);transfer(2,1,5);assert.equal(record('first'),null);transfer(2,0,1);record('first');transfer(2,0,15);transfer(2,1,15);const first=task.reservoirEvidence.first;delete task.reservoirEvidence.first;assert.equal(record('tested'),null);task.reservoirEvidence.first=first;record('tested');task.reservoirRecordedRevision=task.reservoirRevision;assert.equal(solidReservoirReady(samples,task),true);samples[0].temp+=1;assert.equal(solidReservoirReady(samples,task),false);samples[0].temp-=1;samples[0].chem.tot.Cu=.0001;equilibrate();assert.equal(solidReservoirReady(samples,task),false);delete samples[0].chem.tot.Cu;equilibrate();samples[0].held=true;assert.equal(solidReservoirReady(samples,task),false);samples[0].held=false;samples[0].heatSource={};assert.equal(solidReservoirReady(samples,task),false);assert.equal(makeSolidReservoirPrediction(samples,task,'same'),null);
});
