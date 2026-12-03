import assert from 'node:assert/strict';
import '../studio-pavilion.js';
import '../studio-yard-objects.js';
import '../studio-ground-catalog.js';
import '../studio-tool-sections.js';
const {StudioPavilion:P,StudioYardObjects:Y,StudioGroundCatalog:G,StudioToolSections:S}=globalThis;
for(const f of [.5,1,2]){for(const detail of [false,true]){const o={id:'test',type:'hard',kind:'parkrestroom',w:16*f,h:12*f,height:9*f,angle:0};assert(Y.valid(o));const a=Y.parts(o,detail);assert(a.length>10&&a.length<2000);for(const v of a){assert([v.x,v.y,v.z,v.w,v.h,v.d].every(Number.isFinite));assert(v.w>0&&v.h>0&&v.d>0);}}}
for(const roof of ['gable','hip'])for(const frame of ['green','gray']){const o={kind:'pavilion',w:70,h:51,height:23,pavilion:{roof,frame,roofFinish:'blue',roofMaterial:'smooth',floor:'none'}};o.pavilion=P.normalize(o);assert(P.valid(o));const l=P.layout(o);assert(l.faces.length>0);assert(l.faces.every(f=>f.points.flat().every(Number.isFinite)));assert(l.parts.every(p=>[...p.a,...p.b,p.h,p.d].every(Number.isFinite)));}
for(const k of ['playturfgreen','playturfblue']){assert(G.info(k));assert.equal(G.group(k),'area');}
assert(S.availableGroups(S.preset('all'),Y.catalog).some(([name,ks])=>name==='Municipal & commercial'&&ks.includes('parkrestroom')));
console.log('13 park structures and materials cases passed');

for(const roof of ['gable','hip','shed','flat'])for(const [w,h] of [[70,51],[16,24],[18,18]]){const o={kind:'pavilion',w,h,height:15,pavilion:{roof,frame:'steel',roofFinish:'blue',roofMaterial:'fabric',floor:'none',columns:2}};o.pavilion=P.normalize(o);assert(P.valid(o));const l=P.layout(o);assert(l.faces.length>=128&&l.faces.every(f=>f.points.flat().every(Number.isFinite)));assert(l.posts===4);assert(l.faces.every(f=>f.points.every(v=>v[1]<=o.height+.001&&v[1]>0)));}
for(const detail of [false,true]){for(const section of ['shell','lining']){const v=Y.moundVertices(section,detail);assert(v.length>0&&v.length%9===0&&v.every(x=>Number.isFinite(x)&&Math.abs(x)<=.500001));for(let i=0;i<v.length;i+=9){const a=v.slice(i,i+3),b=v.slice(i+3,i+6),c=v.slice(i+6,i+9);const u=b.map((x,j)=>x-a[j]),w=c.map((x,j)=>x-a[j]);assert(Math.hypot(u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0])>1e-9);}}
const o={type:'hard',kind:'playmoundtunnel',w:10,h:10,height:3.2,angle:0};assert(Y.valid(o));assert.equal(Y.parts(o,detail).length,2);}
assert(S.availableGroups(S.preset('all'),Y.catalog).some(([n,k])=>n==='Playground equipment'&&k.includes('playmoundtunnel')));console.log('17 fabric/mound focused cases passed');
