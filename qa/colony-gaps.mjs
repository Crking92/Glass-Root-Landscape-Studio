// MIT — conservative bed-constrained recruitment regression.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const src=await readFile(new URL('../studio-three.js',import.meta.url),'utf8');
const plan=Function(src.slice(src.indexOf('const TAU='),src.indexOf('// Aerial image shares'))+'\nreturn colonyGapPlan;')();
const plants={p4:{latin:'Phyla nodiflora',kind:'ground'},'tz-calyptocarpus-vialis':{latin:'Calyptocarpus vialis',kind:'forb'},'tz-bouteloua-dactyloides':{latin:'Bouteloua dactyloides',kind:'grass'},shrub:{latin:'Other',kind:'shrub'}};
const bed={id:'bed',type:'bed',material:'mulch',points:[[1,1],[9,1],[9,9],[1,9]]};
const seed={id:'a',type:'plant',species:'p4',x:3.25,y:4.25,w:2,h:2,colonyFill:1};
const path={id:'walk',type:'path',x:4.5,y:1,w:.10,h:8};
const shrub={id:'shrub',type:'plant',species:'shrub',x:2.25,y:4.25,w:1,h:1};
const model={width:10,depth:10,objects:[bed,seed,path,shrub]},saved=JSON.stringify(model),run=(objects,limit=4000)=>plan({...model,objects},plants,o=>o.points,limit);
const full=run(model.objects),early=run([bed,{...seed,colonyFill:.4},path,shrub]);
assert(full.cells.length>early.cells.length&&early.cells.length>0);
for(const c of full.cells){const h=c.size/2;assert(c.x-h>1&&c.x+h<9&&c.y-h>1&&c.y+h<9);assert(c.x+h<4.5);assert(Math.hypot(Math.max(0,Math.abs(c.x-shrub.x)-h),Math.max(0,Math.abs(c.y-shrub.y)-h))>=shrub.w/2);}
assert.equal(JSON.stringify(model),saved);assert.deepEqual(run(model.objects),full);
assert.deepEqual(plan({...model,objects:[bed,seed],colonyConstraints:model.objects},plants,o=>o.points),full);
for(const objects of [[seed],[bed,{...seed,colonyFill:0}],[bed,{...seed,growth:{basis:'existing'}}],[{...bed,paving:{}},seed],[{...bed,material:'concrete'},seed],[{...bed,feature:'pond'},seed],[{...bed,seedMix:{}},seed],[{...bed,meadow:{}},seed],[bed,{...seed,species:'unknown'}]])assert.equal(run(objects).cells.length,0);
const wall={id:'wall',type:'hard',kind:'limestoneborder',x:4.55,y:5,w:8,h:.1,angle:90};const stopped=run([bed,seed,wall]);assert(stopped.cells.length>0&&stopped.cells.every(c=>c.x+c.size/2<4.5));
const house={id:'house',type:'house',x:4,y:3,w:1,h:2};const around=run([bed,seed,house]);assert(around.cells.every(c=>c.x+c.size/2<4||c.x-c.size/2>5||c.y+c.size/2<3||c.y-c.size/2>5));
const concave={...bed,points:[[1,1],[9,1],[9,3],[4,3],[4,7],[9,7],[9,9],[1,9]]};const conc=run([concave,seed]);assert(conc.cells.length>0&&conc.cells.every(c=>c.x+c.size/2<4||c.y+c.size/2<3||c.y-c.size/2>7));
const second={...seed,id:'b',species:'tz-calyptocarpus-vialis',x:5.25};const mixed=run([bed,seed,second]);assert.equal(new Set(mixed.cells.map(c=>c.x+','+c.y)).size,mixed.cells.length);
const capped=run([bed,seed],3);assert.equal(capped.cells.length,3);assert(capped.limited);
for(const species of Object.keys(plants).slice(0,3)){const o={...seed,species};const counts=[0,.4,.68,.92,1].map(colonyFill=>run([bed,{...o,colonyFill}]).cells.length);assert(counts.every((n,i)=>!i||n>=counts[i-1]));assert(counts.at(-1)>0);}
console.log('PASS colony gaps: '+early.cells.length+' early / '+full.cells.length+' mature cells; thin path, rotated wall, house, concave bed, competing plant, hidden barriers, mixed claims, caps and nonmutation.');

const facets=Function(src.slice(src.indexOf('const TAU='),src.indexOf('// Aerial image shares'))+'\nreturn colonyGapFacets;')();
const broadBed={...bed,points:[[1,1],[19,1],[19,9],[1,9]]},far={...seed,id:'z',x:15.25},spreadModel={width:20,depth:10,objects:[broadBed,seed,far]};
const fair=plan(spreadModel,plants,o=>o.points,12);
assert.equal(fair.cells.length,12);assert.equal(fair.cells.filter(c=>c.x<10).length,6);assert.equal(fair.cells.filter(c=>c.x>10).length,6);
assert.deepEqual(plan({...spreadModel,objects:[far,broadBed,seed]},plants,o=>o.points,12),fair);
const cell=(x,y,species='p4')=>({x,y,size:.5,species});
for(let mask=1;mask<16;mask++){
 const cells=[cell(.25,.25),cell(.75,.25),cell(.75,.75),cell(.25,.75)].filter((_,i)=>mask&(1<<i));
 const fs=facets(cells);assert.deepEqual(fs,facets(cells));
 for(const f of fs){
  assert.equal(f.corners.length,4);
  for(const [x,y,h] of [...f.corners,f.center])assert(Math.abs(x-f.x)<=.250001&&Math.abs(y-f.y)<=.250001&&Number.isFinite(h)&&h>=0);
  for(const g of fs){
   if(g.x-f.x===.5&&g.y===f.y){assert.deepEqual(f.corners[1],g.corners[0]);assert.deepEqual(f.corners[2],g.corners[3]);}
   if(g.y-f.y===.5&&g.x===f.x){assert.deepEqual(f.corners[3],g.corners[0]);assert.deepEqual(f.corners[2],g.corners[1]);}
  }
 }
}
const mixedEdges=facets([cell(.25,.25),cell(.75,.25,'tz-calyptocarpus-vialis')]);
assert(mixedEdges[0].corners[1][0]<.5&&mixedEdges[1].corners[0][0]>.5);
for(const f of facets(full.cells))for(const [x,y] of [...f.corners,f.center])assert(x<4.5);
console.log('PASS colony patch topology: 15 neighborhood patterns, shared edges, mixed-species separation, bounds and fair capped allocation.');
