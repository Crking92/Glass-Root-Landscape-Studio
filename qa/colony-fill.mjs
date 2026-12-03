// MIT — focused colony fill contract regression, no browser required.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url),load=p=>readFile(new URL(p,root),'utf8');
const [growth,src,html,client]=await Promise.all(['studio-growth.js','studio-three.js','index.html','studio-client.js'].map(load));
const ctx={};Function('globalThis','window',growth)(ctx,undefined);
const G=ctx.StudioGrowth;
const {colonyLayer,withColonyLayer,plantAssetKey,plantListKey,meshData}=Function(src.slice(src.indexOf('const TAU='),src.indexOf('// Aerial image shares'))+'\nreturn {colonyLayer,withColonyLayer,plantAssetKey,plantListKey,meshData};')();
function area(raw){let a=0,p=raw.positions;for(let i=0;i<p.length;i+=9)a+=Math.abs((p[i+3]-p[i])*(p[i+8]-p[i+2])-(p[i+6]-p[i])*(p[i+5]-p[i+2]))/2;return a;}
const ap={leafless:false,bloom:false,colors:['#eeeeee']};
let cases=0;
for(const [id,p] of Object.entries(G.colonyProfiles)){
 const s={id,latin:p.scientific,kind:(id.includes('bouteloua')||id.includes('chasmanthium'))?'grass':id==='p4'?'ground':'forb'},style=id.includes('chasmanthium')?'strap-grass':s.kind==='grass'?'upright-grass':s.kind==='ground'?'ground':'daisy',o={id:'x',type:'plant',species:id,x:4,y:5,w:2,h:2,height:.5,growth:{basis:'target',years:1,heightYears:1}},saved=JSON.stringify(o);
 assert.equal(G.colonyFill(o,s,'saved'),0);assert.equal(G.colonyFill(o,s,'0'),0);
 assert.equal(G.colonyFill({...o,growth:{basis:'existing'}},s,'mature'),0);
 assert.equal(G.colonyFill(o,{...s,latin:'Other'},'mature'),0);
 assert.equal(G.development(o,s,'3'),G.development(o,s,'5'));assert(G.colonyFill(o,s,'5')>G.colonyFill(o,s,'3'));
 assert.deepEqual(G.plant(o,s,'3'),G.plant(o,s,'5'));
 for(let seed=1;seed<=12;seed++){let prev=0,prevCount=0;for(const [stage] of G.stages){const fill=G.colonyFill(o,s,stage),layer=colonyLayer(s,seed,fill,6),n=layer.positions.length/9;assert(n<=96&&n>=prevCount);assert(area(layer)+1e-8>=prev);prev=area(layer);prevCount=n;
 for(const v of [layer.positions,layer.normals,layer.colors])assert(v.every(Number.isFinite));
 for(let i=0;i<layer.positions.length;i+=3){assert(Math.hypot(layer.positions[i],layer.positions[i+2])<=.490001);assert(layer.positions[i+1]>=0&&layer.positions[i+1]<=1);}
 cases++;}}
 const raw=meshData(s,style,42,'mass',ap,6),e={s,ap,q:'mass',style,id:'x',o:{...o,colonyFill:.92}},out=withColonyLayer(raw,e,42,6);
 for(const key of ['positions','normals','colors'])assert.deepEqual(out[key].slice(0,raw[key].length),raw[key]);
 assert.equal(withColonyLayer(raw,{...e,o:{...o,colonyFill:0}},42,6),raw);
 assert.equal(withColonyLayer(raw,{...e,ap:{...ap,leafless:true}},42,6),raw);
 assert.notEqual(plantAssetKey(e,6),plantAssetKey({...e,o:{...o,colonyFill:.72}},6));
 assert.notEqual(plantAssetKey(e,6),plantAssetKey(e,0));
 assert.notEqual(plantListKey([e.o]),plantListKey([{...e.o,colonyFill:.72}]));
 assert.equal(JSON.stringify(o),saved);
 const model={objects:[o]},viewCode=html.slice(html.indexOf('function colonyViewSnapshot('),html.indexOf('function viewLayerSnapshot('));
 const view=Function('copy','growthSnapshot','plantById','window','growthStage','model',viewCode+'\nreturn colonyViewSnapshot();')(v=>JSON.parse(JSON.stringify(v)),m=>G.snapshot(m,()=>s,'5'),()=>s,{StudioGrowth:G},'5',model);
 assert.equal(view.objects[0].colonyFill,G.colonyFill(o,s,'5'));assert.equal(JSON.stringify(o),saved);
}
const cp=Function(client.slice(client.indexOf('export function clientProject('),client.indexOf('export function clientBackground(')).replace('export function','function')+'\nreturn clientProject;')();
const m={width:10,depth:10,objects:[{type:'plant',id:'a',species:'p4',colonyFill:.92},{type:'plant',id:'b',species:'p4',colonyFill:2},{type:'bed',id:'c',colonyFill:.9}]};
const v=cp(m);assert.equal(v.objects[0].colonyFill,.92);assert(!('colonyFill' in v.objects[1]));assert(!('colonyFill' in v.objects[2]));
console.log('PASS colony fill: '+cases+' seeded age-stage mesh checks, size independence, footprint cap, exact base buffers, signatures and frozen presentation snapshots.');

const oats={id:'tz-chasmanthium-latifolium',latin:'Chasmanthium latifolium',kind:'grass'},stand={type:'plant',id:'oats',species:oats.id,x:5,y:5,w:3,h:3,height:3,colonyFill:1},bed={id:'bed',type:'bed',material:'mulch',points:[[0,0],[10,0],[10,10],[0,10]]};
const gap=Function(src.slice(src.indexOf('const TAU='),src.indexOf('// Aerial image shares'))+'\nreturn colonyGapPlan;')();assert.equal(gap({width:10,depth:10,objects:[bed,stand]},{[oats.id]:oats},o=>o.points).cells.length,0);
for(let seed=1;seed<=12;seed++){const summer=colonyLayer(oats,seed,1,6),winter=colonyLayer(oats,seed,1,0);assert.deepEqual(summer.positions,winter.positions);assert.notDeepEqual(summer.colors,winter.colors);assert.equal(summer.positions.length/9,96);assert(Math.max(...Array.from(summer.positions).filter((_,i)=>i%3===1))>.65);}
console.log('PASS upright stand: summer/winter color, 96 triangle cap, no off-footprint recruitment.');

// No broad green sheets: bound horizontal triangle span and preserve foliage budgets.
const leafMesh=Function(src.slice(src.indexOf('const TAU='),src.indexOf('// Aerial image shares'))+'\nreturn colonyGapLeafMesh;')();
for(const [id,p] of Object.entries(G.colonyProfiles)){
 if(id.includes('chasmanthium'))continue;
 const sp={id,latin:p.scientific},max=id==='p4'?.10501:id.includes('calyptocarpus')?.11501:.077;
 for(let seed=1;seed<=12;seed++)for(const month of [0,6])for(const fill of [0,.25,.4,.68,.72,.9,.96,1]){
  const raw=colonyLayer(sp,seed,fill,month),pts=raw.positions;
  assert(pts.length/9<=96);for(let i=0;i<pts.length;i+=9)for(let u=0;u<3;u++)for(let v=u+1;v<3;v++)assert(Math.hypot(pts[i+3*u]-pts[i+3*v],pts[i+3*u+2]-pts[i+3*v+2])<=max);
  const gap=leafMesh({x:seed*.5+.25,y:2.25,size:.5,species:id},sp,month);assert.equal(gap.positions.length/9,4);
  for(let i=0;i<gap.positions.length;i+=3){assert(Math.abs(gap.positions[i])<=.25&&Math.abs(gap.positions[i+2])<=.25);assert(Number.isFinite(gap.positions[i+1]));}
 }
}
console.log('PASS individual foliage overlays: 576 seasonal, fill, seed cases; no broad sheet triangles; 96/4 triangle caps retained.');
