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

// Source-linked preview subsets do not populate or modify the commercial recipe.
const sampleIds=["tz-plectocephalus-americanus","tz-rudbeckia-hirta","tz-bouteloua-gracilis","tz-bouteloua-dactyloides","tz-simsia-calva","tz-engelmannia-peristenia","tz-coreopsis-basalis","tz-leptochloa-dubia","tz-amblyolepis-setigera","tz-gaillardia-pulchella","tz-coreopsis-lanceolata","tz-monarda-citriodora","p0","tz-ratibida-columnifera","tz-echinacea-purpurea","tz-dalea-purpurea","tz-eragrostis-trichodes","p2","tz-setaria-scheelei","tz-ipomopsis-rubra","tz-lupinus-texensis","tz-eriochloa-sericea","tz-bouteloua-rigidiseta","tz-tridens-albescens"];
const sampleLookup=id=>sampleIds.includes(id)?{id,kind:['p0','p2','tz-bouteloua-gracilis','tz-bouteloua-dactyloides','tz-leptochloa-dubia','tz-eragrostis-trichodes','tz-setaria-scheelei','tz-eriochloa-sericea','tz-bouteloua-rigidiseta','tz-tridens-albescens'].includes(id)?'grass':'forb',h:2,color:'#ccaa44',eco:{months:[3,4]}}:null;
const pocket={id:'pocket-qa',type:'bed',material:'grass',meadow:{...M.defaults,grass:.7,savedStage:'3'},seedMix:S.preset('pocket')};
const saved=JSON.stringify(pocket),fallback=S.visualRows(pocket,sampleLookup);
assert.equal(fallback.length,24);
assert(Math.abs(fallback.filter(v=>v.s.kind==='grass').reduce((a,v)=>a+v.weight,0)-.7)<1e-9);
assert.equal(S.visualRows({...pocket,seedMix:{...pocket.seedMix,rows:[{species:'p0',visual:0}]}},sampleLookup).length,0);
assert.equal(S.visualRows(pocket,()=>null).length,0);
assert.equal(S.quantities(pocket.seedMix,13872).rows.length,0);
let prev=0;
for(const stage of M.stages){const v=M.snapshot(pocket,stage),samples=M.points(v,pts,1000,sampleLookup);assert(samples.length>=prev);assert(samples.every(p=>sampleIds.includes(p.species)));assert.equal(JSON.stringify(samples),JSON.stringify(M.points(v,pts,1000,sampleLookup)));prev=samples.length;}
assert.equal(JSON.stringify(pocket),saved);
console.log('PASS source-linked preview subsets and establishment stages');

assert.equal(S.presets.trail.previewCount,23);
assert.equal(S.presets.caliche.previewCount,10);
assert.equal(S.presets.thunder.previewCount,2);
assert.equal(S.presets.sunTurf.previewCount,2);
assert.equal(S.presets.blackland.previewCount,35);
assert.equal(M.headForm({species:'tz-lupinus-texensis',grass:false}),'spike');
assert.equal(M.headForm({species:'p2',grass:true}),'gram');
assert.equal(M.headForm({species:'tz-ratibida-columnifera',grass:false}),'cone');
