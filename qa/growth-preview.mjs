import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const box={};vm.runInNewContext(readFileSync(new URL('../studio-growth.js',import.meta.url),'utf8'),box);
const G=box.StudioGrowth,clone=o=>JSON.parse(JSON.stringify(o));
const start=html.indexOf('const species=');
const palette=vm.runInNewContext(html.slice(start,html.indexOf(';\n',start)+1)+';species');
let cases=0;
for(const s of palette){
 const o={id:s.id,type:'plant',species:s.id,x:13,y:17,w:s.w,h:s.w,height:s.h,angle:23};
 const before=JSON.stringify(o);assert.strictEqual(G.plant(o,s,'saved'),o);
 let last=null;
 for(const [stage] of G.stages.slice(1)){
  const p=G.plant(o,s,stage),v=G.sizes(o,s);
  assert([p.w,p.h,p.height].every(n=>Number.isFinite(n)&&n>0));
  assert(p.w>=v.initialSpread&&p.w<=v.targetSpread+1e-10);
  assert(p.height>=v.initialHeight&&p.height<=v.targetHeight+1e-10);
  assert.equal(p.x,o.x);assert.equal(p.y,o.y);assert.equal(p.angle,o.angle);assert.equal(p.species,o.species);
  if(last){assert(p.w>=last.w);assert(p.height>=last.height);}last=p;
  if(stage==='mature'){assert.equal(p.w,o.w);assert.equal(p.height,o.height);}
  cases++;
 }
 assert.equal(JSON.stringify(o),before);
 for(const basis of ['installation','existing']){
  const p={...o,growth:{basis}},prev=JSON.stringify(p);
  const first=G.plant(p,s,'0');assert.equal(first.w,o.w);assert.equal(first.height,o.height);
  for(const [stage] of G.stages){const n=G.plant(p,s,stage);assert(n.w>=o.w-1e-10);assert(n.height>=o.height-1e-10);if(basis==='existing')assert.strictEqual(n,p);cases++;}
  assert.equal(JSON.stringify(p),prev);
 }
}
const tree={id:'oak',type:'plant',species:'oak',x:1,y:2,w:40,h:40,height:45};
assert(G.plant(tree,{kind:'tree'},'10').height<45,'Ten years is not automatically mature');
const custom={...tree,growth:{basis:'target',initialSpread:6,initialHeight:8,years:40}};
assert.equal(G.plant(custom,{kind:'tree'},'0').height,8);
assert(G.plant(custom,{kind:'tree'},'10').height<G.plant({...custom,growth:{...custom.growth,years:20}},{kind:'tree'},'10').height);
assert(G.valid(custom));
for(const growth of [null,[],{},'x',{basis:'other'},{basis:'target',years:NaN},{basis:'target',years:0},{basis:'target',initialHeight:-1},{basis:'target',targetSpread:Infinity},{basis:'target',secret:1}])assert(!G.valid({...tree,growth}));
assert(!G.valid({type:'house',growth:{basis:'target'}}));
const installed={...tree,w:6,h:6,height:8,growth:{basis:'installation',targetSpread:50,targetHeight:60,years:30}};
assert.equal(G.plant(installed,{kind:'tree'},'mature').height,60);
const model={version:1,width:100,depth:100,objects:[custom,{id:'path',type:'path',x:1,y:1,w:10,h:3}]},saved=JSON.stringify(model);
assert.strictEqual(G.snapshot(model,{},'saved'),model);
const projected=G.snapshot(model,()=>({kind:'tree'}),'3');assert.equal(projected.objects.length,model.objects.length);assert.strictEqual(projected.objects[1],model.objects[1]);assert.equal(JSON.stringify(model),saved);
assert.deepEqual(clone(projected),clone(G.snapshot(model,{oak:{kind:'tree'}},'3')));
// Exercise the actual editor stage handler: no project mutation, save, history or camera reset.
const elements=Object.fromEntries(['growthStage','studioGrowthStage','growthNote','studioGrowthNote'].map(id=>[id,{}]));
const calls=[];
const context={window:{StudioGrowth:G},$:id=>elements[id],growthStage:'saved',drag:null,showSelection:()=>calls.push('selection'),render:()=>calls.push('render'),syncStudioModel:()=>calls.push('studio')};
vm.createContext(context);
vm.runInContext(html.slice(html.indexOf('function setGrowthStage('),html.indexOf('function initGrowthControls(')),context);
context.setGrowthStage('3');assert.equal(context.growthStage,'3');assert.equal(elements.growthStage.value,'3');assert.equal(elements.studioGrowthStage.value,'3');assert.equal(elements.growthNote.hidden,false);assert.deepEqual(calls,['selection','render','studio']);
context.setGrowthStage('saved');assert.equal(elements.growthNote.hidden,true);
assert.equal(JSON.stringify(model),saved);
console.log('PASS growth preview: '+cases+' palette/stage cases, custom rates, fixed existing plants, validation and non-mutating editor controls');
