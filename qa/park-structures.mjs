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
