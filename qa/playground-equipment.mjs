import assert from 'node:assert/strict';
import '../studio-yard-objects.js';
import '../studio-tool-sections.js';
const Y=globalThis.StudioYardObjects,S=globalThis.StudioToolSections;
for(const kind of ['playswingbelt','playswingmixed','playroundabout','playhexlarge','playhexjunior','playdoublerocker','playmetallophone','playdrum']){
 const c=Y.catalog[kind];assert(c);assert(S.availableGroups(S.preset('all'),Y.catalog).some(([name,keys])=>name==='Playground equipment'&&keys.includes(kind)));
 for(const detail of [true,false])for(const f of [.5,1,2]){const o={type:'hard',kind,id:'test',w:c.w*f,h:c.h*f,height:c.height*f,angle:0};assert(Y.valid(o));const p=Y.parts(o,detail);assert(p.length>10&&p.length<450);assert.deepEqual(p,Y.parts(o,detail));for(const v of p){for(const k of ['x','y','z','w','h','d','turn'])assert(Number.isFinite(v[k]));assert(v.w>0&&v.h>0&&v.d>0);assert(v.pitch===undefined||Number.isFinite(v.pitch));}}
}
console.log('48 playground concept geometry cases passed');
