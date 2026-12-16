import {MOLECULE_MODELS} from './course_lab_models.mjs';
import {molecularEvidence,moleculeReady,ammoniumComparisonReady,bondOrder} from './molecule_graph.mjs';
import {sulfateReady,SERIAL_DILUTION_STAGES,serialDilutionReady,dilutionReady,foodAcidTrialSnapshot,foodAcidReady,mixingPredictionSupported} from './investigation_models.mjs';
const clone=value=>JSON.parse(JSON.stringify(value));
export function investigationReport(task, context) {
 if(!['k117-sulfate','k116-serial','k116-dilution','k319-foodacid','k306-ethyne','k306-ethene','k306-co2','k306-ammonium','k306-ammonia','k306-ethane','k306-water','k306-methane','k117-agcl-series','k117-copper','k117-chloride','k117-neutralisation','k311','k311-mixing'].includes(task.id))throw new Error('Unsupported investigation');
 const report={schemaVersion:1,labId:task.id,title:context.title,course:task.id.startsWith('k3')?'K3':'K1',skillIds:task.id.startsWith('k116-')?['K1-16']:task.id==='k319-foodacid'?['K3-19']:task.id.startsWith('k306-')?['K3-06']:task.id.startsWith('k311')?['K3-11']:['k117-sulfate','k117-agcl-series','k117-neutralisation'].includes(task.id)?['K1-17']:['K1-17','K1-18'],path:context.path,language:context.language,startedAt:context.startedAt,exportedAt:context.exportedAt,status:task.reached?'complete':'in_progress',dataOrigin:'simulation',units:{volume:'mL',temperature:'°C',dose:'g',dissolved:'g',residue:'g',copper:'mmol',precipitate:'mmol',pH:'dimensionless',water:'mL',organic:'mL',phaseCount:'dimensionless',deltaTemperature:'°C',sodium:'mmol',chloride:'mmol',neutralised:'mmol',baseMmol:'mmol',silverTotal:'mmol',chlorideTotal:'mmol',dissolvedSilver:'mmol',dissolvedChloride:'mmol',silverAdded:'mmol',donorSilver:'mmol',donorVolume:'mL',waterAdded:'mL'},answers:task.picks||{},answerText:context.answerText||null,notebook:context.notebook};
 if(['k306-methane','k306-water','k306-ethane','k306-ammonia','k306-ammonium','k306-co2','k306-ethene','k306-ethyne'].includes(task.id)){
  const target=task.id.slice('k306-'.length);
  report.molecule={atoms:task.molecule.atoms,bonds:task.molecule.bonds};report.evidence=molecularEvidence(task.molecule,target);report.units={angle:'degree',atoms:'count',bonds:'count',pairs:'count',electrons:'count',lonePairs:'count'};report.modelLimits={explicitAtoms:true,bondOrders:[1],referenceOnly:target,forceSolver:false,generalVseprSolver:false,measuredGeometry:false};
  if(target==='ethyne'){report.modelLimits.bondOrders=[1,2,3];report.modelLimits.referenceGeometry='linear';report.modelLimits.internalBondRotation=false;report.units.bondingRegions='count';}
  if(target==='ethene'){report.modelLimits.bondOrders=[1,2];report.modelLimits.referenceGeometry='planar';report.modelLimits.internalBondRotation=false;report.units.bondingRegions='count';}
  if(target==='co2'){report.modelLimits.bondOrders=[1,2];report.modelLimits.lonePairModel='validated_neutral_co2_only';report.units.bondingRegions='count';}
  if(target==='ammonium'){
   const snapshot=task.neutralNitrogen;
   report.molecule.atoms=task.molecule.atoms.map(a=>({...a,charge:a.charge??0}));report.units.charge='elementary_charge';
   report.neutralComparison=snapshot?{molecule:{atoms:snapshot.atoms.map(a=>({...a,charge:a.charge??0})),bonds:snapshot.bonds},evidence:molecularEvidence(snapshot,'ammonia')}:null;
   report.evidence.graphReady=report.evidence.ready;report.evidence.comparisonReady=!!snapshot&&moleculeReady(snapshot,'ammonia');report.evidence.ready=ammoniumComparisonReady(task.molecule,snapshot);
   report.modelLimits.lonePairModel='validated_nh3_nh4_only';report.modelLimits.generalChargeSolver=false;report.modelLimits.protonTransferSimulation=false;
  }
  if(target==='ammonia')report.modelLimits.lonePairModel='validated_neutral_ammonia_only';
  if(target==='ethane'){report.modelLimits.referenceConformation='staggered';report.modelLimits.conformationalEnergy=false;}
  if(target==='water'){report.modelLimits.lonePairModel='validated_neutral_water_only';report.comparisonReference=report.evidence.reference?{target:'methane',angle:MOLECULE_MODELS.ch4.angle,angleUnit:'degree',geometry:MOLECULE_MODELS.ch4.geometry,idealised:true}:null;}
 }
 else if(task.id==='k117-sulfate'){
  const samples=context.samples||[],safety=!!context.safety?.goggles&&!!context.safety?.gloves,currentProof=sulfateReady(samples,task);
  report.observations=task.sulfateEvidence||{};report.evidence={revision:task.sulfateRevision,recordedRevision:task.sulfateRecordedRevision,currentProof,safety,ready:safety&&currentProof};report.status=task.reached&&report.evidence.ready?'complete':'in_progress';
  report.currentSamples=samples.map(v=>{const c=v.chem,p=c.eq?.ppt?.BaSO4||0;return{vessel:v.letter,volume:c.V,temperature:v.temp,sodium:c.tot.Na||0,nitrate:c.tot.NO3||0,bariumTotal:c.tot.Ba||0,sulfateTotal:c.tot.SO4||0,chloride:c.tot.Cl||0,precipitate:p,dissolvedBarium:Math.max(0,(c.tot.Ba||0)-p),dissolvedSulfate:Math.max(0,(c.tot.SO4||0)-p),totals:{...c.tot},solvents:{...c.solv},indicators:{...c.ind}};});
  const total=(stage,rows)=>({stage,bariumTotal:rows.reduce((n,r)=>n+r.bariumTotal,0),sulfateTotal:rows.reduce((n,r)=>n+r.sulfateTotal,0),chloride:rows.reduce((n,r)=>n+r.chloride,0)});
  report.inventoryTotals=Object.entries(report.observations).map(([stage,rows])=>total(stage,rows));report.currentTotals=total('current',report.currentSamples);
  const e=report.observations;report.additions=e.baseline&&e.tested?e.tested.slice(0,2).map((r,i)=>({vessel:r.vessel,volume:r.volume-e.baseline[i].volume,bariumAdded:r.bariumTotal-e.baseline[i].bariumTotal,chlorideAdded:r.chloride-e.baseline[i].chloride})):[];
  report.donorLoss=e.baseline&&e.tested?{volume:e.baseline[2].volume-e.tested[2].volume,bariumTotal:e.baseline[2].bariumTotal-e.tested[2].bariumTotal,chloride:e.baseline[2].chloride-e.tested[2].chloride}:null;
  report.units={volume:'mL',temperature:'°C',sodium:'mmol',nitrate:'mmol',bariumTotal:'mmol',sulfateTotal:'mmol',chloride:'mmol',precipitate:'mmol',dissolvedBarium:'mmol',dissolvedSulfate:'mmol',bariumAdded:'mmol',chlorideAdded:'mmol'};
  report.modelLimits={referenceOnly:'prepared_sulfate_test_control',inventoryUnit:'mmol',preparedReagents:true,measuredSolidMass:false,filteredSupernatantComposition:false,settlingTiming:'illustrative',physicalBariumProtocol:false,universalSulfateTest:false,equalIonicStrength:false};
 }
 else if(['k116-dilution','k116-serial'].includes(task.id)){
  const serial=task.id==='k116-serial',samples=context.samples||[],safety=!!context.safety?.goggles&&!!context.safety?.gloves,e=(serial?task.serialEvidence:task.dilutionEvidence)||{},currentProof=(serial?serialDilutionReady:dilutionReady)(samples,task),parsed=parseFloat(String(task.num||'').replace(',','.'));
  report.observations=e;report.evidence={revision:serial?task.serialRevision:task.dilutionRevision,recordedRevision:serial?task.serialRecordedRevision:task.dilutionRecordedRevision,currentProof,safety,ready:safety&&currentProof};report.status=task.reached&&report.evidence.ready?'complete':'in_progress';
  report.currentSamples=samples.map(v=>({vessel:v.letter,volume:v.chem.V,sodium:v.chem.tot.Na||0,chloride:v.chem.tot.Cl||0,amountMol:(v.chem.tot.Na||0)/1000,volumeL:v.chem.V/1000,concentration:v.chem.V>.01?(v.chem.tot.Na||0)/v.chem.V:null,temperature:v.temp,totals:{...v.chem.tot},solvents:{...v.chem.solv},indicators:{...v.chem.ind}}));
  const totals=(stage,rows)=>({stage,sodium:rows.reduce((sum,r)=>sum+r.sodium,0),chloride:rows.reduce((sum,r)=>sum+r.chloride,0)});
  report.inventoryTotals=Object.entries(e).map(([stage,rows])=>totals(stage,rows));report.currentTotals=totals('current',report.currentSamples);
  report.recordedCalculation=e.baseline&&e.aliquot&&e.diluted?{stockConcentration:e.baseline[1].concentration,donorVolumeLost:e.baseline[1].volume-e.aliquot[1].volume,transferredMoles:e.aliquot[0].amountMol-e.baseline[0].amountMol,amountMol:e.diluted[0].amountMol,volumeL:e.diluted[0].volumeL,concentration:e.diluted[0].amountMol/e.diluted[0].volumeL}:null;
  if(serial)report.recordedCalculation=SERIAL_DILUTION_STAGES.every(stage=>e[stage])?{stockConcentration:e.baseline[2].concentration,intermediateConcentration:e.firstDilution[0].concentration,firstDonorVolumeLost:e.baseline[2].volume-e.firstAliquot[2].volume,secondDonorVolumeLost:e.firstDilution[0].volume-e.secondAliquot[0].volume,transferredMoles:e.secondAliquot[1].amountMol-e.firstDilution[1].amountMol,amountMol:e.secondDilution[1].amountMol,volumeL:e.secondDilution[1].volumeL,concentration:e.secondDilution[1].amountMol/e.secondDilution[1].volumeL}:null;
  report.numericAnswer={entered:String(task.num||''),value:Number.isFinite(parsed)?parsed:null,unit:'mol/L'};
  report.units={volume:'mL',sodium:'mmol',chloride:'mmol',amountMol:'mol',volumeL:'L',concentration:'mol/L',temperature:'°C'};
  report.modelLimits={referenceOnly:serial?'prepared_stock_serial_dilution':'prepared_stock_single_dilution',preparedStock:true,exactModelVolumes:true,volumeModel:'additive',temperatureC:[20,25],physicalCalibration:false,gravimetricPreparation:false,uncertaintyEstimate:false};
 }
 else if(task.id==='k319-foodacid'){
  const samples=context.samples||[],current=foodAcidTrialSnapshot(samples,{...task,foodTrialSaved:false},''),safety=!!context.safety?.goggles&&!!context.safety?.gloves;
  report.evidence={revision:task.foodRevision,recordedRevision:task.foodDilutedRevision,currentProof:!!current,retainedTrialsCount:task.foodTrials.length,safety,ready:safety&&foodAcidReady(samples,task)};
  report.status=task.reached&&report.evidence.ready?'complete':'in_progress';
  report.currentTrial={plan:task.foodPlan||null,draft:task.foodDraft||null,planLocked:!!task.foodPlan,observations:task.foodEvidence||{},retained:task.foodTrialSaved};
  report.currentSamples=samples.map(v=>({vessel:v.letter,volume:v.chem.V,acidMmol:v.chem.tot.Ac||0,concentration:v.chem.V>.01?(v.chem.tot.Ac||0)/v.chem.V:null,pH:v.chem.eq?.pH??null,temperature:v.temp,totals:{...v.chem.tot},solvents:{...v.chem.solv},indicators:{...v.chem.ind}}));
  report.retainedTrials=task.foodTrials.map((trial,i)=>({...trial,notebookText:context.retainedNotes?.[i]||''}));
  report.units={volume:'mL',acidMmol:'mmol',concentration:'mol/L',pH:'dimensionless',temperature:'°C'};
  report.modelLimits={referenceOnly:'ethanoic_acid_dilution',temperatureC:[20,25],volumeModel:'additive',physicalInstrumentReadings:false,foodComposition:false,uncertaintyEstimate:false,freeTextTeacherReview:true};
 }
 else if(task.id==='k117-agcl-series'){
  report.observations=task.agclSeriesEvidence||{};
  report.protocol={nominalDoseMl:5,nominalDonorMolar:.10,stages:['baseline','first','equivalent','excess']};
  report.modelLimits={inventoryUnit:'mmol',measuredSolidMass:false,filteredSolution:false,complexation:false,kinetics:false,photochemistry:false};
  report.doseProgression=[];
  const stages=report.protocol.stages;
  for(let i=1;i<stages.length;i++){
   const before=report.observations[stages[i-1]],after=report.observations[stages[i]];
   if(before&&after){const get=(rows,L)=>rows.find(r=>r.vessel===L);const a=get(after,'A'),b=get(after,'B'),c=get(after,'C'),pa=get(before,'A'),pb=get(before,'B');if(a&&b&&c&&pa&&pb)report.doseProgression.push({stage:stages[i],volume:a.volume-pa.volume,waterAdded:b.volume-pb.volume,silverAdded:a.silverTotal-pa.silverTotal,donorVolume:c.volume,donorSilver:c.silverTotal});}
  }
 }
 else if(task.id==='k117-neutralisation'){report.observations=task.neutralEvidence||{};report.protocol={startingAcidMolar:.10,nominalAdditionMl:3,baseMolar:.50};report.modelLimits={physicalInstrumentReadings:false,reactionEnthalpyValidated:false};report.additions=report.observations.compared&&report.observations.baseline?report.observations.compared.map((r,i)=>({vessel:r.vessel,reagent:i===0?'NaOH':'water',volume:r.volume-report.observations.baseline[i].volume,baseMmol:r.sodium-report.observations.baseline[i].sodium})):[];}
 else if(task.id==='k311-mixing'){report.observations={};for(const stage of ['baseline','mixed'])if(task.mixingEvidence?.[stage])report.observations[stage]=task.mixingEvidence[stage];report.preAdditionPrediction=task.mixingPrediction||null;report.predictionSupported=mixingPredictionSupported(task);report.shaking=task.mixingEvidence?.shaken||{};report.modelLimits={temperatureC:[20,25],binaryReference:true,volumeModel:'additive',volumeContraction:false,mutualSolubility:false,mixingEnthalpy:false};}
 else if(task.id==='k117-chloride'){report.observations=task.chlorideEvidence||{};report.candidateLimits={candidateSalts:['NaCl','NaNO3'],inference:'Only these two candidates; not a universal anion test'};report.sampleRoles={A:'blinded_unknown',B:'blinded_unknown',C:'known_chloride_positive',D:'nitrate_matrix_blank'};}
 else if(task.id==='k117-copper')report.observations=task.copperEvidence||{};
 else{report.retainedTrials=task.trials||[];report.currentTrial={hypothesis:task.hypothesis,design:task.design,blanks:task.blank,measurements:task.comparison,conclusion:task.reached?task.picks.outcome:null};}
 return clone(report);
}
const md=value=>String(value??'').replace(/[\\`*_<>|\[\]]/g,'\\$&').replace(/\r?\n/g,' ');
export function reportMarkdown(report, labels={}) {
 const L={course:'Course',skills:'Skills',path:'Catalogue path',status:'Status',source:'Simulation data',observations:'Observations',trial:'Trial',hypothesis:'Hypothesis',reason:'Reason',controls:'Experiment plan',answers:'Answers',notebook:'Notebook',structural:'Structural formula',dots:'Electron-dot formula',space:'Rotatable 3D',...labels};
 const lines=['# '+md(report.title),'',L.course+': '+md(report.course),L.skills+': '+report.skillIds.join(', '),L.path+': '+report.path.map(md).join(' → '),L.status+': '+(L['status_'+report.status]||report.status),L.source+' · '+report.exportedAt,''];
 if(report.candidateLimits)lines.push((L.candidateLimits||'Candidate limits')+': '+md(L.chlorideLimits||report.candidateLimits.inference),'');
 if(report.modelLimits)lines.push((L.modelLimits||'Model limits')+': '+md(report.labId==='k117-sulfate'?(L.sulfateLimits||'Virtual prepared reagents; equilibrium inventories in mmol, not weighed sediment or filtered-supernatant composition. Illustrative settling, not a physical barium protocol or universal sulfate test; equal ionic strength is not claimed.'):['k116-dilution','k116-serial'].includes(report.labId)?(L.dilutionLimits||'Prepared NaCl stock and exact additive model volumes, not physical volumetric-flask calibration, gravimetric preparation or a measurement-uncertainty estimate.'):report.labId==='k319-foodacid'?(L.foodLimits||'Labelled ethanoic-acid/water reference; acetate-equilibrium pH and additive volumes, not food composition or physical readings. Deterministic repeats do not establish measurement uncertainty. Question/procedure text requires teacher review.'):report.labId==='k306-ethyne'?(L.ethyneLimits||'Explicit neutral C/H with one C≡C and two C–H bonds; supplied linear 180° reference only. Whole-molecule rotation, no internal torsion, measured geometry or general Lewis/VSEPR/force/orbital model.'):report.labId==='k306-ethene'?(L.etheneLimits||'Explicit neutral C/H with one C=C and four C–H bonds; planar 120° reference only. Whole-molecule rotation, no internal bond rotation, measured geometry or general Lewis/VSEPR/force/orbital model.'):report.labId==='k306-co2'?(L.co2Limits||'Explicit neutral C/O with single and C=O double bonds; validated O=C=O has a supplied linear 180° reference and two lone pairs per oxygen. Not measured geometry or a general Lewis/VSEPR/force model.'):report.labId==='k306-ammonium'?(L.ammoniumLimits||'Explicit neutral NH3 and N(+1) NH4+ reference comparison only. Supplied 107°/109.5° angles; no measured geometry, general charge/Lewis/VSEPR/force or proton-transfer simulation.'):report.labId==='k306-ammonia'?(L.ammoniaLimits||'Explicit N/H single bonds; validated neutral ammonia with one lone pair and a supplied 107° pyramidal reference, not measured geometry or a general Lewis/VSEPR/force solver.'):report.labId==='k306-ethane'?(L.ethaneLimits||'Explicit C/H single bonds and one idealised staggered ethane reference; no measured bond lengths, general geometry/force solver or conformational-energy calculation.'):report.labId==='k306-water'?(L.waterLimits||'Explicit O/H single bonds; validated neutral water with two lone pairs. Water and methane angles are supplied idealised references, not measured angles or a general geometry/force calculation.'):report.labId==='k306-methane'?(L.methaneLimits||'Explicit C/H single bonds; idealised methane reference only, not a force solver, measured geometry or general VSEPR solver.'):report.labId==='k117-agcl-series'?(L.agclLimits||'Equilibrium inventories in mmol, not measured solid mass or filtered solution. No complexation, kinetic or photochemical model.'):report.labId==='k117-neutralisation'?(L.neutralLimits||'Simulation pH/temperature, not physical instrument readings or validated reaction enthalpy.'):(L.mixingLimits||'Binary near-room-temperature reference; additive volumes, no contraction, mutual-solubility calculation or mixing enthalpy.')),'');
 if(report.shaking)lines.push((L.shaking||'Shaking recorded')+': '+['A','B'].map(key=>key+': '+(report.shaking[key]?(L.yes||'yes'):(L.no||'no'))).join('; '),'');
 if(report.preAdditionPrediction)lines.push(L.hypothesis+': '+md(L['prediction_'+report.preAdditionPrediction.prediction]||report.preAdditionPrediction.prediction),L.reason+': '+md(report.preAdditionPrediction.reason),'');
 const table=(rows,columns)=>{if(!rows?.length)return;lines.push('| '+columns.map(([key,unit])=>(L[key]||key)+(unit?' / '+unit:'')).join(' | ')+' |','| '+columns.map(()=> '---').join(' | ')+' |');for(const row of rows)lines.push('| '+columns.map(([key])=>md(typeof row[key]==='number'?Number(row[key].toPrecision(6)):key==='stage'?(L['stage_'+row[key]]||row[key]):key==='appearance'?(L['appearance_'+row[key]]||row[key]):key==='reagent'?(L['reagent_'+row[key]]||row[key]):row[key])).join(' | ')+' |');lines.push('');};
 if(report.labId==='k117-sulfate'){
  const e=report.evidence,columns=[['vessel'],['volume','mL'],['bariumTotal','mmol'],['sulfateTotal','mmol'],['precipitate','mmol'],['dissolvedBarium','mmol'],['dissolvedSulfate','mmol'],['sodium','mmol'],['nitrate','mmol'],['chloride','mmol'],['temperature','°C']];
  lines.push((L.currentProof||'Current evidence valid')+': '+(e.currentProof?(L.yes||'yes'):(L.no||'no')),(L.revision||'Sample revision')+': '+e.revision,(L.recordedRevision||'Recorded revision')+': '+(e.recordedRevision??'—'),(L.ready||'Assessment ready')+': '+(e.ready?(L.yes||'yes'):(L.no||'no')),'');
  for(const [stage,rows]of Object.entries(report.observations)){lines.push('## '+(L['stage_'+stage]||stage),'');table(rows,columns);}
  lines.push('## '+(L.currentSamples||'Current samples'),'');table(report.currentSamples,columns);lines.push('## '+(L.inventoryTotals||'Conserved ion inventories'),'');table([...report.inventoryTotals,report.currentTotals],[['stage'],['bariumTotal','mmol'],['sulfateTotal','mmol'],['chloride','mmol']]);
  lines.push('## '+(L.additions||'Recorded additions'),'');table(report.additions,[['vessel'],['volume','mL'],['bariumAdded','mmol'],['chlorideAdded','mmol']]);if(report.donorLoss){lines.push('## '+(L.donorLoss||'Donor decrease'),'');table([report.donorLoss],[['volume','mL'],['bariumTotal','mmol'],['chloride','mmol']]);}
 }
 else if(['k116-dilution','k116-serial'].includes(report.labId)){

  const e=report.evidence,columns=[['vessel'],['volume','mL'],['sodium','mmol'],['chloride','mmol'],['amountMol','mol'],['volumeL','L'],['concentration','mol/L'],['temperature','°C']];
  lines.push((L.currentProof||'Current evidence valid')+': '+(e.currentProof?(L.yes||'yes'):(L.no||'no')),(L.revision||'Sample revision')+': '+e.revision,(L.recordedRevision||'Recorded revision')+': '+(e.recordedRevision??'—'),(L.ready||'Assessment ready')+': '+(e.ready?(L.yes||'yes'):(L.no||'no')),'');
  for(const [stage,rows]of Object.entries(report.observations)){lines.push('## '+(L['stage_'+stage]||stage),'');table(rows,columns);}
  lines.push('## '+(L.currentSamples||'Current samples'),'');table(report.currentSamples,columns);lines.push('## '+(L.inventoryTotals||'Conserved ion inventories'),'');table([...report.inventoryTotals,report.currentTotals],[['stage'],['sodium','mmol'],['chloride','mmol']]);
  const c=report.recordedCalculation;if(c?.intermediateConcentration!=null)lines.push((L.intermediateSource||'Intermediate source')+': '+c.intermediateConcentration+' mol/L; '+(L.firstDonorLoss||'First donor loss')+': '+c.firstDonorVolumeLost+' mL; '+(L.secondDonorLoss||'Second donor loss')+': '+c.secondDonorVolumeLost+' mL','');if(c)lines.push((L.calculation||'Recorded calculation')+': '+c.amountMol+' mol / '+c.volumeL+' L = '+c.concentration+' mol/L','');lines.push((L.numericAnswer||'Entered concentration')+': '+md(report.numericAnswer.entered||'—')+' mol/L','');
 }
 else if(report.labId==='k319-foodacid'){
  const e=report.evidence;
  lines.push((L.currentProof||'Current evidence valid')+': '+(e.currentProof?(L.yes||'yes'):(L.no||'no')),(L.revision||'Revision')+': '+e.revision,(L.recordedRevision||'Recorded revision')+': '+(e.recordedRevision??'—'),(L.ready||'Two-trial assessment ready')+': '+(e.ready?(L.yes||'yes'):(L.no||'no')),'');
  const plan=p=>{if(!p)return;lines.push((L.question||'Research question')+': '+md(p.question),(L.procedure||'Procedure')+': '+md(p.procedure),(L.independent||'Independent variable')+': '+md(L['design_'+p.independent]||p.independent),'');for(const key of ['controls','equipment']){const values=Array.isArray(p[key])?p[key]:p[key]?[p[key]]:[];lines.push((L[key]||key)+': '+values.map(v=>md(L['design_'+v]||v)).join('; '),'');}};
  const columns=[['vessel'],['volume','mL'],['acidMmol','mmol'],['concentration','mol/L'],['pH'],['temperature','°C']];
  lines.push('## '+(L.currentTrial||'Current trial'),'');plan(report.currentTrial.plan||report.currentTrial.draft);lines.push((L.planLocked||'Plan locked')+': '+(report.currentTrial.planLocked?(L.yes||'yes'):(L.no||'no')),'');
  for(const [stage,rows]of Object.entries(report.currentTrial.observations)){lines.push('### '+(L['stage_'+stage]||stage),'');table(rows,columns);}
  lines.push('### '+(L.currentSamples||'Current samples'),'');table(report.currentSamples,columns);
  for(const trial of report.retainedTrials){lines.push('## '+L.trial+' '+trial.number,'');plan(trial.plan);for(const stage of ['baseline','diluted']){lines.push('### '+(L['stage_'+stage]||stage),'');table(trial[stage],columns);}lines.push(L.notebook,'',...trial.notebookText.split('\n').map(line=>'> '+md(line)),'');}
 }
 else if(report.molecule){
  const e=report.evidence;
  lines.push('## '+(L.graph||'Explicit molecular graph'),'');
  for(const key of ['formula','components','pairs','electrons'])lines.push((L[key]||key)+': '+md(e.summary[key]));
  if(['k306-water','k306-ammonia','k306-ammonium'].includes(report.labId))lines.push((L.lonePairs||(report.labId!=='k306-water'?'Nitrogen lone pairs':'Oxygen lone pairs'))+': '+(e.summary.lonePairs??'—'));
  lines.push((L.revision||'Graph revision')+': '+e.revision,'');
  const graphTables=(graph,charged)=>{table(graph.atoms.map(a=>({atomId:a.id,element:a.element,charge:a.charge??0})),charged?[['atomId'],['element'],['charge']]:[['atomId'],['element']]);table(graph.bonds.map(edge=>({from:edge[0],to:edge[1],order:bondOrder(edge)})),[['from'],['to'],['order']]);};
  graphTables(report.molecule,report.labId==='k306-ammonium');
  if(report.labId==='k306-co2'){
   const sites=e.co2Sites;lines.push((L.carbonId||'Carbon atom ID')+': '+(sites?.carbonId??'—'),(L.oxygenIds||'Neighbouring oxygen IDs')+': '+(sites?.neighbours.join(', ')??'—'),(L.bondingRegions||'Carbon bonding regions')+': '+(sites?.bondingRegions??'—'),(L.carbonLonePairs||'Carbon lone pairs')+': '+(e.summary.lonePairs??'—'),'');
   lines.push('## '+(L.oxygenSites||'Oxygen lone-pair sites'),'');if(sites)table(sites.oxygenLonePairs.map(site=>({atomId:site.atomId,lonePairs:site.pairs})),[['atomId'],['lonePairs']]);
  }
  if(report.labId==='k306-ammonium')lines.push((L.totalCharge||'Total formal charge')+': '+e.summary.totalCharge,(L.graphReady||'Current NH4+ graph inspected and rotated')+': '+(e.graphReady?(L.yes||'yes'):(L.no||'no')),(L.comparisonReady||'Saved NH3 comparison inspected and rotated')+': '+(e.comparisonReady?(L.yes||'yes'):(L.no||'no')),'');
  if(['k306-ethane','k306-ethene','k306-ethyne'].includes(report.labId)){lines.push('## '+(L.centres||'Carbon neighbourhoods'),'');table(e.carbonCentres.map(c=>({atomId:c.id,neighbours:c.neighbours.join(', '),hydrogens:c.hydrogens.join(', '),carbons:c.carbons.join(', '),bondingRegions:c.bondingRegions,inspected:e.centreRevisions[c.id]===e.revision?(L.yes||'yes'):(L.no||'no')})),[['atomId'],['neighbours'],['hydrogens'],['carbons'],...(['k306-ethene','k306-ethyne'].includes(report.labId)?[['bondingRegions']]:[]),['inspected']]);}
  lines.push('## '+(L.representations||'Current graph representation evidence'),'');
  for(const view of ['structural','dots','space'])lines.push('- '+(L[view]||view)+': '+(e.viewRevisions[view]===e.revision?(L.yes||'yes'):(L.no||'no')));
  lines.push((L.rotated||'3D rotated')+': '+(e.rotated?(L.yes||'yes'):(L.no||'no')),'');
  if(e.reference)lines.push((L.geometry||'Idealised geometry')+': '+md(L['geometry_'+e.reference.geometry]||e.reference.geometry),(L.angle||'Reference bond angle')+': '+e.reference.angle+'°','');
  if(e.reference?.source)lines.push((L.referenceSource||'Reference source')+': '+e.reference.source,'');
  if(report.labId==='k306-ammonium'){
   lines.push('## '+(L.neutralComparison||'Saved neutral NH3 comparison'),'');
   const comparison=report.neutralComparison;if(!comparison)lines.push(L.no||'no','');else{
    const n=comparison.evidence;for(const key of ['formula','components','pairs','electrons'])lines.push((L[key]||key)+': '+md(n.summary[key]));lines.push((L.totalCharge||'Total formal charge')+': '+n.summary.totalCharge,(L.lonePairs||'Nitrogen lone pairs')+': '+(n.summary.lonePairs??'—'),(L.revision||'Graph revision')+': '+n.revision,'');graphTables(comparison.molecule,true);
    for(const view of ['structural','dots','space'])lines.push('- '+(L[view]||view)+': '+(n.viewRevisions[view]===n.revision?(L.yes||'yes'):(L.no||'no')));
    lines.push((L.rotated||'3D rotated')+': '+(n.rotated?(L.yes||'yes'):(L.no||'no')),'');if(n.reference)lines.push((L.geometry||'Idealised geometry')+': '+md(L['geometry_'+n.reference.geometry]||n.reference.geometry),(L.angle||'Reference bond angle')+': '+n.reference.angle+'°','');
   }
  }
  if(report.comparisonReference)lines.push((L.comparison||'Methane comparison angle')+': '+report.comparisonReference.angle+'°','');
 }
 else if(report.observations)for(const [stage,rows]of Object.entries(report.observations)){lines.push('## '+L.observations+' · '+(L['stage_'+stage]||stage),'');table(report.labId==='k311-mixing'?rows.map(r=>({...r,layerOrder:r.layers.map(l=>(L['layer_'+l.id]||l.id)+' '+Number(l.volume.toPrecision(6))+' mL').join(' → ')})):rows,report.labId==='k311-mixing'?[['vessel'],['volume','mL'],['water','mL'],['organic','mL'],['temperature','°C'],['phaseCount'],['layerOrder']]:report.labId==='k117-agcl-series'?[['vessel'],['volume','mL'],['temperature','°C'],['silverTotal','mmol'],['chlorideTotal','mmol'],['precipitate','mmol'],['dissolvedSilver','mmol'],['dissolvedChloride','mmol']]:report.labId==='k117-neutralisation'?[['vessel'],['volume','mL'],['pH'],['temperature','°C'],['deltaTemperature','°C'],['sodium','mmol'],['chloride','mmol'],['neutralised','mmol']]:report.labId==='k117-chloride'?[['vessel'],['volume','mL'],['temperature','°C'],['precipitate','mmol'],['appearance']]:[['vessel'],['volume','mL'],['copper','mmol'],['precipitate','mmol'],['pH'],['temperature','°C']]);}
 else for(const [index,trial]of [...report.retainedTrials,report.currentTrial].entries()){
  lines.push('## '+L.trial+' '+(index+1),'');if(trial.hypothesis)lines.push(L.hypothesis+': '+md(L['prediction_'+trial.hypothesis.prediction]||trial.hypothesis.prediction),L.reason+': '+md(trial.hypothesis.reason),'');if(trial.design)lines.push(L.controls+': '+md(L.designDescription||trial.design.independent+'; '+trial.design.controls.join(', ')),'');
  if(trial.conclusion)lines.push(L.answers+': '+md(L['prediction_'+trial.conclusion]||trial.conclusion),'');
  table(trial.measurements,[['vessel'],['volume','mL'],['temperature','°C'],['dose','g'],['dissolved','g'],['residue','g']]);
 }
 if(report.doseProgression?.length){lines.push('## '+(L.doseProgression||'Recorded dose progression'),'');table(report.doseProgression,[['stage'],['volume','mL'],['waterAdded','mL'],['silverAdded','mmol'],['donorVolume','mL'],['donorSilver','mmol']]);}
 if(report.additions?.length&&report.labId!=='k117-sulfate'){lines.push('## '+(L.additions||'Recorded additions'),'');table(report.additions,[['vessel'],['reagent'],['volume','mL'],['baseMmol','mmol']]);}
 lines.push('## '+L.answers,'');if(report.answerText)for(const row of report.answerText)lines.push('- '+md(row.question)+': '+md(row.answer));else for(const [key,value]of Object.entries(report.answers))lines.push('- '+md(key)+': '+md(value));lines.push('', '## '+L.notebook,'',...String(report.notebook||'').split('\n').map(line=>'> '+md(line)));return lines.join('\n');
}
