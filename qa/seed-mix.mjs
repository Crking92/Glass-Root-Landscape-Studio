import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const g={};for(const file of ['studio-seed-mix.js','studio-meadow.js'])vm.runInNewContext(readFileSync(new URL('../'+file,import.meta.url),'utf8'),g);
const S=g.StudioSeedMix,M=g.StudioMeadow,lookup=id=>({a:{id:'a',kind:'grass',h:4,color:'#9e9b63',eco:{months:[8,9]}},b:{id:'b',kind:'forb',h:1,color:'#d96b7f',eco:{months:[2,3,4]}}}[id]);
const rows=[{species:'a',weight:60,visual:3,purity:90,germination:70,dormant:10},{species:'b',weight:40,visual:1,purity:80,germination:80,dormant:0}];
let cases=0;
for(const area of [312,13872,43560,435600])for(const rate of [0,9,17.424,30])for(const basis of ['bulk','pls','product']){
 const a={...S.defaults,basis,rate,area,rows};assert(S.valid({type:'bed',seedMix:a},lookup));const q=S.quantities(a,999),expected=area/43560*rate;assert(Math.abs(q.total-expected)<1e-9);
 if(basis==='bulk')assert(Math.abs(q.pls-expected*(.6*.72+.4*.64))<1e-9);
 if(basis==='pls')assert(Math.abs(q.bulk-expected*(.6/.72+.4/.64))<1e-9);
 if(basis==='product')assert(q.rows.every(v=>v.amount===null));cases++;
}
const a={...S.defaults,basis:'pls',rate:10,rows:[{...rows[0],weight:null},rows[1]]};assert.equal(S.quantities(a,43560).bulk,null);
assert(!S.valid({type:'bed',seedMix:{...a,rows:[rows[0],rows[0]]}},lookup));
assert(!S.valid({type:'bed',seedMix:{...a,rows:[{...rows[0],dormant:50}]}},lookup));
const pts=[[0,0],[80,0],[80,60],[0,60]],o={id:'test',type:'bed',material:'grass',meadow:{savedStage:'3'},seedMix:{...S.defaults,rows}},before=JSON.stringify(o),p=M.points(o,pts,1000,lookup);assert.equal(p.length,1000);assert(p.every(v=>v.species&&M.inside(v.x,v.y,pts)));assert(p.some(v=>v.species==='a')&&p.some(v=>v.species==='b'));assert.equal(JSON.stringify(p),JSON.stringify(M.points(o,pts,1000,lookup)));assert.equal(JSON.stringify(o),before);assert(p.filter(v=>v.species==='b').every(v=>M.bloom(v,0)===null&&M.bloom(v,3)==='#d96b7f'));
console.log('PASS seed mix: '+cases+' quantity cases and '+p.length+' deterministic visual samples');

// NAS preset rate checks: each coverage value is exactly one pound at its own garden rate.
assert.equal(Object.keys(S.presets).length,34);
for(const [id,p] of Object.entries(S.presets)){
 const v=S.preset(id);assert(S.valid({type:'bed',seedMix:v},lookup));assert.equal(v.rate,null);assert.equal(v.rows.length,0);assert.equal(v.basis,'product');
 assert(Math.abs(S.quantities({...v,rate:p.rates.garden},p.gardenSqft).total-1)<1e-9);
 assert(Math.abs(S.quantities({...v,rate:p.rates.open},43560).total-p.rates.open)<1e-9);
 assert(M.valid({type:'bed',meadow:{...M.defaults,...S.visualProfile(id)}}));
}
console.log('PASS NAS preset rate checks: 34 products, 68 rate conversions');

assert.equal(new Set(Object.values(S.presets).map(p=>p.item)).size,34);
assert.equal(new Set(Object.values(S.presets).map(p=>p.group)).size,9);
assert(Object.values(S.presets).every(p=>p.nativity==='unverified'));
for(const id of ['shadeGrass','drainfield','dam'])assert(S.presets[id].caution.includes('non-native'));

// All presets have a source-linked visual subset; palette IDs are checked against the actual editor data.
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const catalog=new Map([...html.matchAll(/\{"id":"([^"]+)","name":"([^"]+)","aliases":"([^"]*)","latin":"([^"]+)","kind":"([^"]+)"/g)].map(m=>[m[1],{id:m[1],kind:m[5],h:2,color:'#ccaa44',eco:{months:[3,4]}}]));
const actualLookup=id=>catalog.get(id);
let previewCases=0;
for(const [key,ref] of Object.entries(S.presets)){
 const o={id:'preset-'+key,type:'bed',material:'grass',meadow:{...M.defaults,...S.visualProfile(key),savedStage:'3'},seedMix:S.preset(key)};
 const before=JSON.stringify(o),visual=S.visualRows(o,actualLookup);
 assert(ref.previewCount>0&&visual.length===ref.previewCount,key+' unresolved palette IDs');
 assert(Math.abs(visual.reduce((a,v)=>a+v.weight,0)-1)<1e-9,key+' weights');
 assert.equal(S.quantities(o.seedMix,13872).rows.length,0);
 assert.equal(S.visualRows({...o,seedMix:{...o.seedMix,rows:[{species:'p0',visual:0}]}},actualLookup).length,0);
 assert.equal(S.visualRows(o,()=>null).length,0);
 let prev=0;
 for(const stage of M.stages){const v=M.snapshot(o,stage),samples=M.points(v,pts,200,actualLookup);assert(samples.length>=prev);assert(samples.every(p=>visual.some(v=>v.s.id===p.species)));assert.equal(JSON.stringify(samples),JSON.stringify(M.points(v,pts,200,actualLookup)));prev=samples.length;previewCases++;}
 assert.equal(JSON.stringify(o),before);
}
assert.equal(M.headForm({species:'tz-lupinus-texensis',grass:false}),'spike');
assert.equal(M.headForm({species:'p2',grass:true}),'gram');
assert.equal(M.headForm({species:'tz-ratibida-columnifera',grass:false}),'cone');
console.log('PASS all 34 seed preview subsets and '+previewCases+' establishment cases');

for(const id of ['seed-hilaria-belangeri','seed-sporobolus-cryptandrus','seed-elymus-virginicus'])assert(actualLookup(id),id);
assert.equal(S.presets.thunder.previewCount,3);
assert.equal(S.presets.sunTurf.previewCount,2);
assert.equal(M.plantHabit('seed-hilaria-belangeri'),'sod');
assert.equal(M.headForm({species:'seed-elymus-virginicus',grass:true}),'spikegrass');
assert.equal(M.headForm({species:'seed-sporobolus-cryptandrus',grass:true}),'panicle');

for(const [key,count] of Object.entries({pocket:40,trail:40,starter:14,nativeTexas:10,caliche:21,midway:22}))assert.equal(S.presets[key].previewCount,count,key);
for(const key of ['pocket','trail','starter','nativeTexas'])assert.equal(S.presets[key].previewCount,S.presets[key].ingredientCoverage.taxa);
assert.equal(S.presets.pocket.ingredientCoverage.listed,41);

// Annual growth is visual only; the same stable sample identities remain in each stage.
assert(M.development('tz-lupinus-texensis','1').height>M.development('p0','1').height);
assert.equal(M.development('tz-lupinus-texensis','10').height,1);
assert.equal(M.development('p0','0').height,0);
const annual={annual:true,months:[2,3,4]};assert.equal(M.seasonalScale(annual,3),1);assert.equal(M.seasonalScale(annual,0),.42);assert.equal(M.seasonalScale(annual,8),.12);assert.equal(M.seasonalScale(annual,-1),1);
const rat={species:'tz-ratibida-columnifera',dualRatibida:true,seed:2,months:[4,5],bloomColor:'#d9c25e'};
assert.deepEqual(Array.from(M.petalColors(rat,rat.bloomColor)),['#a33e30','#e5bf39']);
assert.deepEqual(Array.from(M.petalColors({...rat,seed:3},rat.bloomColor)),['#e5bf39','#e5bf39']);
assert.equal(M.bloom(rat,0),null);
assert.equal(M.headForm({species:'seed-chloris-cucullata',grass:true}),'windmill');assert.equal(M.headForm({species:'tz-bouteloua-gracilis',grass:true}),'eyebrow');
console.log('PASS annual development, seasonal cover, flower color forms and distinct grass heads');

// Shared accent selection uses exact palette matches, safe fallbacks and cumulative triangle limits.
const pilotId='tz-bouteloua-gracilis',pilotSpecies={id:pilotId,latin:'Bouteloua gracilis',kind:'grass'},pilotLookup=id=>id===pilotId?pilotSpecies:null;
const fakeRegistry={findPlantModel:id=>({id,scientific:'Bouteloua gracilis'}),buildPlantModel:()=>({positions:new Float32Array(9000),normals:new Float32Array(9000),colors:new Float32Array(9000)})};
for(const mobile of [false,true]){const plan=M.sharedPlanner(fakeRegistry,pilotLookup,5,mobile);let n=0;for(let j=0;j<1000;j++)if(plan.take({species:pilotId,seed:j*5,months:[5]},'1'))n++;const stats=plan.stats();assert.equal(n,mobile?24:72);assert.equal(stats.instances,n);assert.equal(stats.triangles,n*1000);assert(stats.triangles<=stats.maxTriangles&&stats.batches<=stats.maxBatches);}
const point={species:pilotId,seed:5,months:[5]};
assert(!M.sharedPlanner(null,pilotLookup,5).take(point,'1'));
assert(!M.sharedPlanner({...fakeRegistry,findPlantModel:()=>({id:pilotId,scientific:'wrong'})},pilotLookup,5).take(point,'1'));
assert(!M.sharedPlanner({...fakeRegistry,buildPlantModel:()=>{throw Error('asset failed')}},pilotLookup,5).take(point,'1'));
assert(!M.sharedPlanner({...fakeRegistry,buildPlantModel:()=>({positions:new Float32Array(90009),normals:new Float32Array(90009),colors:new Float32Array(90009)})},pilotLookup,5).take(point,'1'));
assert(!M.sharedPlanner(fakeRegistry,pilotLookup,5).take({...point,seed:3},'1'));
console.log('PASS shared meadow accent opt-in, exact species matching, fallback and triangle/instance caps');

const fair=M.sharedPlanner(fakeRegistry,pilotLookup,5,true),groups=[0,1,2,3,4].map(area=>({age:'3',points:Array.from({length:50},(_,j)=>({species:pilotId,seed:j*5,months:[5],area}))}));const chosen=M.selectShared(fair,groups);assert.equal(chosen.size,24);assert.equal(new Set([...chosen].map(p=>p.area)).size,5);assert.equal(fair.stats().ageAware,0);
let ageArg;const growthPlan=M.sharedPlanner({...fakeRegistry,findPlantModel:id=>({id,scientific:'Bouteloua gracilis',growthArchitecture:true}),buildPlantModel:(id,options)=>{ageArg=options.development;return fakeRegistry.buildPlantModel();}},pilotLookup,5);assert(growthPlan.take(point,'1'));assert.equal(ageArg,.25);assert.equal(growthPlan.stats().ageAware,1);
console.log('PASS shared meadow round-robin allocation and age capability checks');
