import { liquidLayers, waterVolume, solubilityTrial } from './phase_state.mjs';
const near = (a, b, tolerance = .03) => Number.isFinite(a) && Math.abs(a - b) <= tolerance;
// Native K1-17 reference: matched, mildly acidified CuSO4 samples. A receives
// 10 mL 0.5 M NaOH, then 12 mL 0.5 M HCl; B remains a no-added-base control.
export function copperCycleObservation(samples, stage, evidence = {}) {
  if (samples.length !== 2 || !['baseline', 'positive', 'dissolved'].includes(stage)) return null;
  const [a,b] = samples;
  for (const v of samples) {
    if (!v || v.stowed || v.held || v.fly || !v.chem.eq || (v.solid || 0) > 1e-8 || (v.particles || []).some(p => p.m > 1e-8)) return null;
    for (const map of [v.chem.ind, v.chem.solv]) if (Object.values(map || {}).some(n => n > 1e-8)) return null;
    if (Object.entries(v.chem.tot).some(([key,n]) => !['Cu','SO4','Na','Cl'].includes(key) && n > 1e-8)) return null;
    if (!near(v.chem.tot.Cu,2) || !near(v.chem.tot.SO4,2)) return null;
  }
  const expected = stage === 'baseline' ? [20,0,.2] : stage === 'positive' ? [30,5,.2] : [42,5,6.2];
  const check = (v, [V,Na,Cl]) => near(v.chem.V,V,.3) && near(v.chem.tot.Na || 0,Na,.08) && near(v.chem.tot.Cl || 0,Cl,.08);
  if (!check(a,expected) || !check(b,[expected[0],0,.2]) || (b.chem.eq.ppt?.CuOH2 || 0) > .0015) return null;
  const ppt = a.chem.eq.ppt?.CuOH2 || 0;
  if (stage === 'baseline' ? ppt > .0015 : stage === 'positive' ? !evidence.baseline || ppt < 1.9 : !evidence.positive || ppt > 1e-7) return null;
  return samples.map(v => ({ vessel:v.letter,volume:v.chem.V,copper:v.chem.tot.Cu,precipitate:v.chem.eq.ppt?.CuOH2 || 0,pH:v.chem.eq.pH,temperature:v.temp }));
}
export function makeSolubilityDesign(samples, task, independent, controls, recordedAt) {
  if (task.design || task.saltStarted || independent !== 'solvent' || controls !== 'volumeDoseTemperature' || !solubilityTrial(samples,task.doses,true)) return null;
  return { independent, controls:['solventVolume','saltDose','temperature'], recordedAt };
}
export function solubilityTrialRecord(samples, task, notebook) {
  if (!task.reached || !task.hypothesis || !task.design || !task.comparison || !solubilityTrial(samples,task.doses)) return null;
  return JSON.parse(JSON.stringify({course:'K3',skill:'K3-11',hypothesis:task.hypothesis,design:task.design,blanks:task.blank,measurements:task.comparison,conclusion:task.picks.outcome,notebook}));
}

// Acidified, matched sodium chloride/nitrate matrices, tested with four 0.05 mL drops of
// 0.10 M AgNO3. C is the positive control; D is the nitrate blank.
export function chlorideObservation(samples, stage, key, evidence = {}) {
 if(samples.length!==4 || !['baseline','tested'].includes(stage) || !key || !['chloride','nitrate'].every(id=>Object.values(key).includes(id)))return null;
 const tested=stage==='tested';if(tested&&!evidence.baseline)return null;
 const rows=[];
 for(const v of samples){
  if(!v||v.held||v.stowed||v.fly||!v.chem.eq||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8))return null;
  const c=v.chem,kind=v.letter==='C'?'chloride':v.letter==='D'?'nitrate':key[v.letter];
  if(!['chloride','nitrate'].includes(kind)||Object.values(c.ind||{}).some(n=>n>1e-8)||Object.values(c.solv||{}).some(n=>n>1e-8))return null;
  const expected={Na:2,Cl:kind==='chloride'?2:0,NO3:(kind==='nitrate'?2:0)+.2+(tested?.02:0),Ag:tested?.02:0};
  if(!near(c.V,tested?20.2:20,.02)||Object.entries(expected).some(([k,n])=>!near(c.tot[k]||0,n,k==='Ag'?.001:.015))||Object.entries(c.tot).some(([k,n])=>!(k in expected)&&n>1e-8))return null;
  const ppt=c.eq.ppt?.AgCl||0;if(tested?(kind==='chloride'?ppt<.019:ppt>1e-8):ppt>1e-8)return null;
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,precipitate:ppt,appearance:ppt>.0015?'precipitate':'clear'});
 }
 return rows;
}

// Room-temperature binary reference only. Additive volumes, no contraction or
// mutual-solubility calculation; never infer behaviour for other solvent mixes.
export function miscibilityObservation(samples, stage, evidence={}, options={}) {
 if(samples.length!==4||!['baseline','mixed'].includes(stage)||stage==='mixed'&&!evidence.baseline)return null;
 const mixed=stage==='mixed', expected=mixed?[30,30,10,10]:[20,20,20,20];
 const rows=[];
 for(const [i,v]of samples.entries()){
  if(!v||v.letter!=='ABCD'[i]||v.held||v.stowed||v.fly||v.tilt>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8))return null;
  const c=v.chem,solvent=i===0||i===2?'ethanol':'hexane',amount=i<2?(mixed?10:0):expected[i];
  if(!near(c.V,expected[i],.15)||!near(c.solv?.[solvent]||0,amount,.1)||Object.entries(c.solv||{}).some(([k,n])=>k!==solvent&&n>1e-8)||[c.tot,c.ind].some(map=>Object.values(map||{}).some(n=>n>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=25)||Math.abs(v.temp-samples[0].temp)>.5)return null;
  const phases=liquidLayers(c);if(!phases.supported)return null;
  if(mixed&&i<2){if(!options.ignoreShake&&!evidence.shaken?.[v.letter])return null;if(!options.unsettled&&((v.stir||0)>.1||(phases.layers.length>1&&(v.layerSettle??0)<.95)))return null;}
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,water:waterVolume(c),solvent:amount?solvent:'water',organic:amount,phaseCount:phases.layers.length,layers:phases.layers.map(l=>({id:l.id,volume:l.volume}))});
 }
 return rows;
}

// Native open-beaker carbonate/acid reference: 2 mmol carbonate in A versus
// sodium-matched NaCl blank B. Each receives 10 mL of 0.50 M HCl.
// co2Released is the actual non-decaying sum returned by the existing engine;
// it is not the illustrative bubble intensity or a measured gas volume.
export function carbonateObservation(samples,stage,evidence={}){
 if(samples.length!==2||!['baseline','acid'].includes(stage)||stage==='acid'&&!evidence.baseline)return null;
 const reacted=stage==='acid',rows=[];
 for(const [i,v]of samples.entries()){
  if(!v||v.letter!=='AB'[i]||v.held||v.stowed||v.fly||v.tilt>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8)||!v.chem.eq)return null;
  const c=v.chem,released=v.co2Released||0,carbon=c.tot.Ct||0;
  if(!near(c.V,reacted?30:20,.15)||!near(c.tot.Na||0,4,.03)||!near(c.tot.Cl||0,(i?4:0)+(reacted?5:0),.04)||!near(carbon+released,i?0:2,.02))return null;
  if(Object.entries(c.tot).some(([k,n])=>!['Na','Cl','Ct'].includes(k)&&n>1e-8)||[c.ind,c.solv].some(map=>Object.values(map||{}).some(n=>n>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=35)||!reacted&&(v.temp>25||Math.abs(v.temp-samples[0].temp)>.5))return null;
  if(!reacted?released>1e-8:i?released>1e-8:released<.8||released>1.1)return null;
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,carbonRemaining:carbon,co2Released:released,totalCarbon:carbon+released,pH:c.eq.pH,appearance:released>.001?'gas':'noGas'});
 }
 return rows;
}

export function neutralisationObservation(samples,stage,evidence={}){
 if(samples.length!==2||!['baseline','compared'].includes(stage)||stage==='compared'&&!evidence.baseline)return null;
 const compared=stage==='compared',rows=[];
 for(const [i,v]of samples.entries()){
  if(!v||v.letter!=='AB'[i]||v.held||v.stowed||v.fly||v.tilt>=1||v.heatSource||v.heatSupport||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8)||!v.chem.eq)return null;
  const c=v.chem;if(!near(c.V,compared?23:20,.1)||!near(c.tot.Cl||0,2,.02)||!near(c.tot.Na||0,compared&&!i?1.5:0,.02)||Object.entries(c.tot).some(([k,n])=>!['Cl','Na'].includes(k)&&n>1e-8)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(n=>n>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=30))return null;
  if(!compared&&(v.temp>25||Math.abs(v.temp-samples[0].temp)>.3))return null;
  const delta=compared?v.temp-evidence.baseline[i].temperature:0;
  if(compared&&(!i?(c.eq.pH<1.5||c.eq.pH>1.85||delta<.25||delta>2||!near(v.neutPrev,1.5,.03)):(c.eq.pH<.9||c.eq.pH>1.3||Math.abs(delta)>.3)))return null;
  rows.push({vessel:v.letter,volume:c.V,pH:c.eq.pH,temperature:v.temp,deltaTemperature:delta,sodium:c.tot.Na||0,chloride:c.tot.Cl,neutralised:v.neutPrev||0});
 }
 return rows;
}
export function makeMixingPrediction(samples,task,prediction,reason,recordedAt){
 const text=String(reason||'').trim();if(task.mixingPrediction||task.mixingStarted||!task.mixingEvidence?.baseline||!miscibilityObservation(samples,'baseline')||!['oneTwo','bothOne','bothTwo','twoOne'].includes(prediction)||text.length<10||text.length>500)return null;
 return {prediction,reason:text,recordedAt};
}
export function mixingPredictionSupported(task){if(!task.mixingPrediction||!task.mixingEvidence?.mixed||task.mixingEvidence.mixed.length<2)return null;const counts=task.mixingEvidence.mixed.slice(0,2).map(r=>r.phaseCount);const expected={oneTwo:[1,2],bothOne:[1,1],bothTwo:[2,2],twoOne:[2,1]}[task.mixingPrediction.prediction];return counts.every((n,i)=>n===expected[i]);}

// Known chloride/AgNO3 reference, not a general precipitation or filtering model.
// A/B: matched 20 mL NaCl with dilute HNO3 background; C: 20 mL 0.10 M AgNO3.
export function agclSeriesObservation(samples,stage,evidence={}){
 const stages=['baseline','first','equivalent','excess'],n=stages.indexOf(stage);
 if(samples.length!==3||n<0||n>0&&!evidence[stages[n-1]])return null;
 const rows=[];
 for(const [i,v]of samples.entries()){
  if(!v||v.letter!=='ABC'[i]||v.held||v.stowed||v.fly||v.tilt>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8)||!v.chem.eq)return null;
  const c=v.chem,expected=i===2?{Na:0,Cl:0,Ag:2-.5*n,NO3:2-.5*n}:{Na:1,Cl:1,Ag:i===0?.5*n:0,NO3:.2+(i===0?.5*n:0)};
  if(!near(c.V,i===2?20-5*n:20+5*n,.15)||Object.entries(expected).some(([k,x])=>!near(c.tot[k]||0,x,.02))||Object.entries(c.tot).some(([k,x])=>!(k in expected)&&x>1e-8)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(x=>x>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=26)||Math.abs(v.temp-samples[0].temp)>.5||Object.entries(c.eq.ppt||{}).some(([id,x])=>id!=='AgCl'&&x>1e-8))return null;
  const ppt=c.eq.ppt?.AgCl||0,ag=Math.max(0,(c.tot.Ag||0)-ppt),cl=Math.max(0,(c.tot.Cl||0)-ppt);
  if(i===0&&n>0?(n===1?ppt<.47||ppt>.53:n===2?ppt<.97:ppt<.995||ag<.45||cl>.002):ppt>1e-8)return null;
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,silverTotal:c.tot.Ag||0,chlorideTotal:c.tot.Cl||0,precipitate:ppt,dissolvedSilver:ag,dissolvedChloride:cl});
 }
 return rows;
}

// K3-19 bounded weak-acid dilution reference. Volumes are additive; pH comes
// from the existing acetate equilibrium, not food composition or a real probe.
export function foodAcidObservation(samples,stage,evidence={}) {
 if(samples.length!==2||!['baseline','diluted'].includes(stage))return null;
 const diluted=stage==='diluted';
 if(diluted&&(!evidence.baseline||evidence.baseline.length!==2||evidence.baseline.some((r,i)=>r.vessel!=='AB'[i]||!near(r.volume,20,.02)||!near(r.acidMmol,i?0:2,.002))))return null;
 const rows=[];
 for(const [i,v]of samples.entries()){
  const c=v?.chem;
  if(!c||v.letter!=='AB'[i]||v.held||v.stowed||v.fly||Math.abs(v.tilt||0)>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8))return null;
  if(!near(c.V,diluted?40:20,.05)||!near(c.tot?.Ac||0,i?0:2,.002)||Object.entries(c.tot||{}).some(([k,n])=>k!=='Ac'&&Math.abs(n)>1e-8)||[c.ind,c.solv].some(map=>Object.values(map||{}).some(n=>Math.abs(n)>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=25)||!near(v.temp,samples[0].temp,.2)||!Number.isFinite(c.eq?.pH)||!(i?Math.abs(c.eq.pH-7)<.02:c.eq.pH>2.7&&c.eq.pH<3.2))return null;
  if(diluted&&(i?Math.abs(c.eq.pH-evidence.baseline[i].pH)>.02:c.eq.pH-evidence.baseline[i].pH<.13||c.eq.pH-evidence.baseline[i].pH>.17))return null;
  rows.push({vessel:v.letter,volume:c.V,acidMmol:c.tot.Ac||0,concentration:(c.tot.Ac||0)/c.V,pH:c.eq.pH,temperature:v.temp});
 }
 return rows;
}
export function makeFoodAcidPlan(samples,task,draft,recordedAt){
 const question=String(draft.question||'').trim(),procedure=String(draft.procedure||'').trim();
 if(task.foodPlan||task.foodStarted||!foodAcidObservation(samples,'baseline')||question.length<12||question.length>300||procedure.length<24||procedure.length>800||draft.independent!=='waterAdded'||draft.controls!=='volumeTemperature'||draft.equipment!=='pipettePh')return null;
 return {question,procedure,independent:draft.independent,controls:['initialVolume','acidAmount','addedWater','temperature','waterBlank'],equipment:['beakers','10mLPipette','modelPH'],recordedAt};
}
export function foodAcidTrialSnapshot(samples,task,notebook){
 if(!task.foodPlan||task.foodTrialSaved||task.foodDilutedRevision!==task.foodRevision||!task.foodEvidence?.diluted)return null;
 const rows=foodAcidObservation(samples,'diluted',task.foodEvidence);
 if(!rows||rows.some((r,i)=>Object.keys(r).some(k=>typeof r[k]==='number'?!near(r[k],task.foodEvidence.diluted[i][k],k==='temperature'?.05:1e-7):r[k]!==task.foodEvidence.diluted[i][k])))return null;
 return JSON.parse(JSON.stringify({number:task.foodTrials.length+1,course:'K3',skill:'K3-19',plan:task.foodPlan,baseline:task.foodEvidence.baseline,diluted:rows,notebook}));
}
export function foodAcidReady(samples,task){
 const probe={...task,foodTrialSaved:false},current=foodAcidTrialSnapshot(samples,probe,'');
 return !!current&&task.foodTrialSaved&&task.foodTrials.length>=2&&task.foodTrials.every((trial,i)=>trial.number===i+1&&trial.skill==='K3-19')&&JSON.stringify(current.diluted)===JSON.stringify(task.foodTrials.at(-1).diluted);
}

// K1-16: a finite, pre-prepared stock and an exact-volume teaching reference.
export function dilutionObservation(samples,stage,evidence={}){
 const n=['baseline','aliquot','diluted'].indexOf(stage);
 if(samples.length!==2||n<0||n>0&&!evidence[['baseline','aliquot'][n-1]])return null;
 const rows=[];
 for(const [i,v]of samples.entries()){
  const c=v?.chem,volume=i?(n?10:20):(n===2?20:n===1?10:0),amount=i?(n?1:2):(n?1:0);
  if(!c||v.letter!==['A','C'][i]||v.held||v.stowed||v.fly||Math.abs(v.tilt||0)>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8))return null;
  if(!near(c.V,volume,.03)||!near(c.tot?.Na||0,amount,.002)||!near(c.tot?.Cl||0,amount,.002)||Object.entries(c.tot||{}).some(([k,x])=>!['Na','Cl'].includes(k)&&Math.abs(x)>1e-8)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(x=>Math.abs(x)>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=25)||!near(v.temp,samples[0].temp,.2))return null;
  rows.push({vessel:v.letter,volume:c.V,sodium:c.tot.Na||0,chloride:c.tot.Cl||0,amountMol:(c.tot.Na||0)/1000,volumeL:c.V/1000,concentration:c.V>.01?(c.tot.Na||0)/c.V:null,temperature:v.temp});
 }
 if(!near(rows[0].sodium+rows[1].sodium,2,.002)||!near(rows[0].chloride+rows[1].chloride,2,.002))return null;
 return rows;
}
export function dilutionReady(samples,task){
 const rows=dilutionObservation(samples,'diluted',task.dilutionEvidence),saved=task.dilutionEvidence?.diluted;
 return !!rows&&!!saved&&task.dilutionRecordedRevision===task.dilutionRevision&&rows.every((r,i)=>Object.entries(r).every(([k,x])=>typeof x==='number'?near(x,saved[i][k],k==='temperature'?.05:1e-7):x===saved[i][k]));
}

export const SERIAL_DILUTION_STAGES=Object.freeze(['baseline','firstAliquot','firstDilution','secondAliquot','secondDilution']);
// Five recorded states distinguish a real intermediate aliquot from using
// the original stock concentration a second time. Order is A, B, C.
export function serialDilutionObservation(samples,stage,evidence={}){
 const n=SERIAL_DILUTION_STAGES.indexOf(stage);
 if(samples.length!==3||n<0||n>0&&!evidence[SERIAL_DILUTION_STAGES[n-1]])return null;
 const volumes=[[0,0,20],[10,0,10],[20,0,10],[10,10,10],[10,20,10]][n],amounts=[[0,0,2],[1,0,1],[1,0,1],[.5,.5,1],[.5,.5,1]][n],rows=[];
 for(const [i,v]of samples.entries()){
  const c=v?.chem;
  if(!c||v.letter!=='ABC'[i]||v.held||v.stowed||v.fly||Math.abs(v.tilt||0)>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8))return null;
  if(!near(c.V,volumes[i],.03)||!near(c.tot?.Na||0,amounts[i],.002)||!near(c.tot?.Cl||0,amounts[i],.002)||Object.entries(c.tot||{}).some(([k,x])=>!['Na','Cl'].includes(k)&&Math.abs(x)>1e-8)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(x=>Math.abs(x)>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=25)||!near(v.temp,samples[0].temp,.2))return null;
  rows.push({vessel:v.letter,volume:c.V,sodium:c.tot.Na||0,chloride:c.tot.Cl||0,amountMol:(c.tot.Na||0)/1000,volumeL:c.V/1000,concentration:c.V>.01?(c.tot.Na||0)/c.V:null,temperature:v.temp});
 }
 for(const ion of ['sodium','chloride'])if(!near(rows.reduce((sum,r)=>sum+r[ion],0),2,.002))return null;
 if(n===3){const previous=evidence.firstDilution,donor=previous[0],receiver=rows[1],transferred=donor.sodium/donor.volume*receiver.volume;if(!near(receiver.sodium,transferred,.002)||!near(donor.sodium-rows[0].sodium,receiver.sodium,.002))return null;}
 if(n===4){const previous=evidence.secondAliquot;if(!near(rows[1].sodium,previous[1].sodium,.002)||!near(rows[1].chloride,previous[1].chloride,.002))return null;}
 return rows;
}
export function serialDilutionReady(samples,task){
 const rows=serialDilutionObservation(samples,'secondDilution',task.serialEvidence),saved=task.serialEvidence?.secondDilution;
 return !!rows&&!!saved&&task.serialRecordedRevision===task.serialRevision&&rows.every((r,i)=>Object.entries(r).every(([k,x])=>typeof x==='number'?near(x,saved[i][k],k==='temperature'?.05:1e-7):x===saved[i][k]));
}

// K1-17 virtual prepared-reagent reference. Sodium-matched, not equal ionic strength.
function sulfateRows(samples,stage,evidence={},limited=false){
 if(samples.length!==3||!['baseline','tested'].includes(stage)||stage==='tested'&&!evidence.baseline)return null;
 const tested=stage==='tested',rows=[];
 for(const [i,v]of samples.entries()){
  const c=v?.chem,expected=i===2?{Ba:tested?1:2,Cl:tested?2:4}:limited?{Na:2,SO4:i===0?.25:1,NO3:i===0?1.5:0,Ba:tested?.5:0,Cl:tested?1:0}:i===0?{Na:4,SO4:2,Ba:tested?.5:0,Cl:tested?1:0}:{Na:4,NO3:4,Ba:tested?.5:0,Cl:tested?1:0};
  if(!c||v.letter!=='ABC'[i]||v.held||v.stowed||v.fly||Math.abs(v.tilt||0)>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8)||!c.eq)return null;
  if(!near(c.V,i===2?(tested?10:20):(tested?25:20),.05)||Object.entries(expected).some(([k,x])=>!near(c.tot[k]||0,x,.003))||Object.entries(c.tot).some(([k,x])=>!(k in expected)&&Math.abs(x)>1e-8)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(x=>Math.abs(x)>1e-8)))return null;
  if(!(v.temp>=20&&v.temp<=25)||!near(v.temp,samples[0].temp,.2)||Object.entries(c.eq.ppt||{}).some(([id,x])=>id!=='BaSO4'&&x>1e-8))return null;
  const ppt=c.eq.ppt?.BaSO4||0,target=tested&&i<2?(limited?(i===0?.25:.5):(i===0?.5:0)):0;if(target?!near(ppt,target,.001):ppt>1e-8)return null;
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,sodium:c.tot.Na||0,nitrate:c.tot.NO3||0,bariumTotal:c.tot.Ba||0,sulfateTotal:c.tot.SO4||0,chloride:c.tot.Cl||0,precipitate:ppt,dissolvedBarium:Math.max(0,(c.tot.Ba||0)-ppt),dissolvedSulfate:Math.max(0,(c.tot.SO4||0)-ppt)});
 }
 for(const [key,total]of [['bariumTotal',2],['sulfateTotal',limited?1.25:2],['chloride',4]])if(!near(rows.reduce((sum,r)=>sum+r[key],0),total,.003))return null;
 return rows;
}
export function sulfateReady(samples,task){
 const rows=sulfateObservation(samples,'tested',task.sulfateEvidence),saved=task.sulfateEvidence?.tested;
 return !!rows&&!!saved&&task.sulfateRecordedRevision===task.sulfateRevision&&rows.every((r,i)=>Object.entries(r).every(([k,x])=>typeof x==='number'?near(x,saved[i][k],k==='temperature'?.05:1e-7):x===saved[i][k]));
}

export function sulfateObservation(samples,stage,evidence={}){return sulfateRows(samples,stage,evidence);}
export function sulfateLimitObservation(samples,stage,evidence={}){return sulfateRows(samples,stage,evidence,true);}
export function makeSulfateLimitPrediction(samples,task,choice){
 if(task.sulfateLimitPrediction||task.sulfateLimitRevision!==0||!['A','B','same'].includes(choice)||!sulfateLimitObservation(samples,'baseline'))return null;
 return {largerPrecipitate:choice,revision:task.sulfateLimitRevision};
}
export function sulfateLimitReady(samples,task){
 const rows=sulfateLimitObservation(samples,'tested',task.sulfateLimitEvidence),saved=task.sulfateLimitEvidence?.tested;
 return !!task.sulfateLimitPrediction&&!!rows&&!!saved&&task.sulfateLimitRecordedRevision===task.sulfateLimitRevision&&rows.every((r,i)=>Object.entries(r).every(([k,x])=>typeof x==='number'?near(x,saved[i][k],k==='temperature'?.05:1e-7):x===saved[i][k]));
}

// K1-05 bounded ideal AgCl concentration reference; no activity/complexation/kinetic model.
export function commonIonObservation(samples,stage,evidence={}){
 if(samples.length!==4||!['baseline','tested'].includes(stage)||stage==='tested'&&!evidence.baseline)return null;
 const tested=stage==='tested',rows=[];
 for(const[i,v]of samples.entries()){
  const c=v?.chem,expected=i<2?{Ag:.2,Cl:.2+(tested&&i===0?.005:0),Na:.2+(tested&&i===0?.005:0),NO3:.2}:i===2?{Na:tested?.015:.02,Cl:tested?.015:.02}:{};
  if(!c||v.letter!=='ABCD'[i]||v.held||v.stowed||v.fly||Math.abs(v.tilt||0)>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8)||!c.eq)return null;
  if(!near(c.V,tested?(i<2?25:15):20,.03)||Object.entries(expected).some(([k,x])=>!near(c.tot[k]||0,x,1e-7))||Object.entries(c.tot).some(([k,x])=>!(k in expected)&&Math.abs(x)>1e-9)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(x=>Math.abs(x)>1e-9)))return null;
  if(!(v.temp>=20&&v.temp<=25)||!near(v.temp,samples[0].temp,.05)||tested&&!near(v.temp,evidence.baseline[i].temperature,.05)||Object.entries(c.eq.ppt||{}).some(([id,x])=>id!=='AgCl'&&x>1e-9))return null;
  const precipitate=c.eq.ppt?.AgCl||0,ag=c.tot.Ag||0,cl=c.tot.Cl||0,dissolvedSilver=ag-precipitate,dissolvedChloride=cl-precipitate;
  if(i<2&&(precipitate<.19||dissolvedSilver<=0||dissolvedChloride<=0||Math.abs((dissolvedSilver/c.V)*(dissolvedChloride/c.V)/1.8e-10-1)>.02))return null;
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,silverTotal:ag,chlorideTotal:cl,sodium:c.tot.Na||0,nitrate:c.tot.NO3||0,precipitate,dissolvedSilver,dissolvedChloride,silverMicroM:dissolvedSilver/c.V*1e6});
 }
 if(tested&&!(rows[0].silverMicroM<rows[1].silverMicroM/5&&rows[0].precipitate>rows[1].precipitate))return null;
 return rows;
}
export function makeCommonIonPrediction(samples,task,choice){
 if(task.commonPrediction||task.commonRevision!==0||!['A','B','same'].includes(choice)||!commonIonObservation(samples,'baseline'))return null;
 return{lowerSilver:choice,revision:0};
}
export function commonIonReady(samples,task){
 const rows=commonIonObservation(samples,'tested',task.commonEvidence),saved=task.commonEvidence?.tested;
 return !!task.commonPrediction&&!!rows&&!!saved&&task.commonRecordedRevision===task.commonRevision&&rows.every((r,i)=>Object.entries(r).every(([k,x])=>typeof x==='number'?near(x,saved[i][k],k==='temperature'?.02:1e-8):x===saved[i][k]));
}

export function equilDilutionObservation(samples,stage,evidence={}){
 if(samples.length!==3||!['baseline','tested'].includes(stage)||stage==='tested'&&!evidence.baseline)return null;
 const tested=stage==='tested',rows=[];
 for(const[i,v]of samples.entries()){
  const c=v?.chem,expected=i<2?{Ag:i===0?.2:.0001,Cl:i===0?.2:.0001,Na:i===0?.2:.0001,NO3:i===0?.2:.0001}:{};
  if(!c||v.letter!=='ABC'[i]||v.held||v.stowed||v.fly||Math.abs(v.tilt||0)>=1||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8)||!c.eq)return null;
  if(!near(c.V,i<2?(tested?40:20):(tested?10:50),.03)||Object.entries(expected).some(([k,x])=>!near(c.tot[k]||0,x,1e-9))||Object.entries(c.tot).some(([k,x])=>!(k in expected)&&Math.abs(x)>1e-9)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(x=>Math.abs(x)>1e-9)))return null;
  if(!(v.temp>=20&&v.temp<=25)||!near(v.temp,samples[0].temp,.05)||tested&&!near(v.temp,evidence.baseline[i].temperature,.05)||Object.entries(c.eq.ppt||{}).some(([id,x])=>id!=='AgCl'&&x>1e-9))return null;
  const precipitate=c.eq.ppt?.AgCl||0,ag=c.tot.Ag||0,cl=c.tot.Cl||0,dissolvedSilver=ag-precipitate,dissolvedChloride=cl-precipitate;
  if(i===0&&(precipitate<.19||dissolvedSilver<=0||Math.abs((dissolvedSilver/c.V)*(dissolvedChloride/c.V)/1.8e-10-1)>.02)||i>0&&precipitate>1e-10)return null;
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,silverTotal:ag,chlorideTotal:cl,sodium:c.tot.Na||0,nitrate:c.tot.NO3||0,precipitate,dissolvedSilver,dissolvedChloride,silverMicroM:dissolvedSilver/c.V*1e6});
 }
 if(tested&&!(near(rows[0].silverMicroM,evidence.baseline[0].silverMicroM,1e-5)&&near(rows[1].silverMicroM,evidence.baseline[1].silverMicroM/2,1e-5)&&near(rows[0].dissolvedSilver,evidence.baseline[0].dissolvedSilver*2,1e-8)&&near(rows[1].dissolvedSilver,evidence.baseline[1].dissolvedSilver,1e-10)))return null;
 return rows;
}
export function makeEquilDilutionPrediction(samples,task,choice){
 if(task.equilPrediction||task.equilRevision!==0||!['same','half','double'].includes(choice)||!equilDilutionObservation(samples,'baseline'))return null;
 return{concentrationA:choice,revision:0};
}
export function equilDilutionReady(samples,task){
 const rows=equilDilutionObservation(samples,'tested',task.equilEvidence),saved=task.equilEvidence?.tested;
 return !!task.equilPrediction&&!!rows&&!!saved&&task.equilRecordedRevision===task.equilRevision&&rows.every((r,i)=>Object.entries(r).every(([k,x])=>typeof x==='number'?near(x,saved[i][k],k==='temperature'?.02:1e-8):x===saved[i][k]));
}

// Fixed-temperature, finite-reservoir AgCl reference. The solid inventory is
// deliberately small in A; dilution eventually consumes it. No Ksp tuning.
export function solidReservoirObservation(samples,stage,evidence={}){
 const stages=['baseline','first','tested'],n=stages.indexOf(stage);
 if(samples.length!==3||n<0||n>0&&!evidence[stages[n-1]])return null;
 const rows=[];
 for(const[i,v]of samples.entries()){
  const c=v?.chem,amount=i===0?.0004:.2,expected=i<2?{Ag:amount,Cl:amount,Na:amount,NO3:amount}:{};
  if(!c||v.letter!=='ABC'[i]||v.held||v.stowed||v.fly||Math.abs(v.tilt||0)>=1||v.heatSource||v.heatSupport||(v.solid||0)>1e-8||(v.particles||[]).some(p=>p.m>1e-8)||!c.eq)return null;
  if(!near(c.V,i<2?[20,25,40][n]:[50,40,10][n],.03)||Object.entries(expected).some(([k,x])=>!near(c.tot[k]||0,x,1e-9))||Object.entries(c.tot).some(([k,x])=>!(k in expected)&&Math.abs(x)>1e-9)||[c.ind,c.solv].some(m=>Object.values(m||{}).some(x=>Math.abs(x)>1e-9)))return null;
  if(!(v.temp>=20&&v.temp<=25)||!near(v.temp,samples[0].temp,.05)||n>0&&!near(v.temp,evidence.baseline[i].temperature,.02)||Object.entries(c.eq.ppt||{}).some(([id,x])=>id!=='AgCl'&&x>1e-9))return null;
  const precipitate=c.eq.ppt?.AgCl||0,ag=c.tot.Ag||0,cl=c.tot.Cl||0,dissolvedSilver=ag-precipitate,dissolvedChloride=cl-precipitate,qRatio=(dissolvedSilver/c.V)*(dissolvedChloride/c.V)/1.8e-10;
  if(i<2&&(i===0&&n===2?precipitate>1e-10||!near(dissolvedSilver,ag,1e-10)||!(qRatio<.6&&qRatio>.5):precipitate<=1e-8||!near(qRatio,1,.002)))return null;
  rows.push({vessel:v.letter,volume:c.V,temperature:v.temp,silverTotal:ag,chlorideTotal:cl,sodium:c.tot.Na||0,nitrate:c.tot.NO3||0,precipitate,dissolvedSilver,dissolvedChloride,silverMicroM:dissolvedSilver/c.V*1e6,qRatio});
 }
 if(n===2&&!(rows[0].silverMicroM<evidence.first[0].silverMicroM&&near(rows[1].silverMicroM,evidence.baseline[1].silverMicroM,1e-5)))return null;
 return rows;
}
export function makeSolidReservoirPrediction(samples,task,choice){
 if(task.reservoirPrediction||task.reservoirRevision!==0||!['same','lower','higher'].includes(choice)||!solidReservoirObservation(samples,'baseline'))return null;
 return{concentrationA:choice,revision:0};
}
export function solidReservoirReady(samples,task){
 const rows=solidReservoirObservation(samples,'tested',task.reservoirEvidence),saved=task.reservoirEvidence?.tested;
 return !!task.reservoirPrediction&&!!rows&&!!saved&&task.reservoirRecordedRevision===task.reservoirRevision&&rows.every((r,i)=>Object.entries(r).every(([k,x])=>typeof x==='number'?near(x,saved[i][k],k==='temperature'?.02:1e-9):x===saved[i][k]));
}
