// Actual registered species meshes, not simulated geometry. Node 22 module detection supports the registry's ES modules.
import assert from 'node:assert/strict';
import {findPlantModel,buildPlantModel} from '../plant-models/registry.js';
import '../studio-meadow.js';
const M=globalThis.StudioMeadow;
const ids=['p0','p2','tz-bouteloua-gracilis','tz-bouteloua-dactyloides','tz-dalea-purpurea','tz-coreopsis-lanceolata','tz-elymus-canadensis'];
const lookup=id=>{const a=findPlantModel(id);return a?{id,latin:a.scientific}:null;};
let cases=0;
for(const id of ids){const asset=findPlantModel(id);assert(asset,id);for(const development of [.25,.75,1])for(const stage of ['leafy','mature','fall','dry']){const raw=buildPlantModel(id,{detail:'low',stage,development,units:'normalized',colorSpace:'linear',seed:42});assert(raw.triangleCount>0&&raw.triangleCount<=(id==='p0'?12000:10000),id+' triangle cost');assert([raw.positions,raw.normals,raw.colors].every(a=>a.every(Number.isFinite)));assert.equal(raw.development,asset.growthArchitecture?development:1);cases++;}}
const registry={findPlantModel,buildPlantModel};
for(const mobile of [true,false]){const planner=M.sharedPlanner(registry,lookup,5,mobile),groups=Array.from({length:5},()=>({age:'3',points:Array.from({length:70},(_,j)=>({species:ids[j%ids.length],seed:j*5,months:[5]}))}));const selected=M.selectShared(planner,groups),stats=planner.stats();assert(selected.size>0);assert(stats.triangles<=stats.maxTriangles&&stats.instances<=stats.maxInstances&&stats.batches<=stats.maxBatches);console.log('PASS actual shared meadow '+(mobile?'mobile':'desktop')+' budget '+JSON.stringify(stats));}
console.log('PASS '+cases+' actual registered meadow asset cases');
