import assert from 'node:assert/strict';
import '../studio-yard-objects.js';
import '../studio-tool-sections.js';
const Y=globalThis.StudioYardObjects,S=globalThis.StudioToolSections;
for(const kind of ['playswingbelt','playswingmixed','playroundabout','playroundaboutcanopy','playhexlarge','playhexjunior','playdoublerocker','playmetallophone','playdrum']){
 const c=Y.catalog[kind];assert(c);assert(S.availableGroups(S.preset('all'),Y.catalog).some(([name,keys])=>name==='Playground equipment'&&keys.includes(kind)));
 for(const detail of [true,false])for(const f of [.5,1,2]){const o={type:'hard',kind,id:'test',w:c.w*f,h:c.h*f,height:c.height*f,angle:0};assert(Y.valid(o));const p=Y.parts(o,detail);assert(p.length>10&&p.length<450);assert.deepEqual(p,Y.parts(o,detail));for(const v of p){for(const k of ['x','y','z','w','h','d','turn'])assert(Number.isFinite(v[k]));assert(v.w>0&&v.h>0&&v.d>0);assert(v.pitch===undefined||Number.isFinite(v.pitch));}}
}
console.log('54 playground concept geometry cases passed');

for(const kind of Y.themeKinds){const c=Y.catalog[kind],o={type:'hard',kind,id:'theme',w:c.w,h:c.h,height:c.height,angle:0};const base=Y.parts(o);for(const playTheme of Object.keys(Y.playThemes)){const q={...o,playTheme};assert(Y.valid(q));const p=Y.parts(q);assert(p.length>0&&p.every(v=>[v.x,v.y,v.z,v.w,v.h,v.d].every(Number.isFinite)&&v.w>0&&v.h>0&&v.d>0));if(playTheme==='original')assert.deepEqual(p,base);else assert.notDeepEqual(p.map(v=>v.color),base.map(v=>v.color));}assert(!Y.valid({...o,playTheme:'bogus'}));}
assert(!Y.valid({type:'hard',kind:'bench',playTheme:'coastal'}));console.log('44 theme cases and invalid theme rejection passed');

for(const kind of ['playtrackride','playagejunior','playagesenior'])for(const detail of [false,true])for(const f of [.5,1,2]){const c=Y.catalog[kind],o={type:'hard',kind,id:'test',w:c.w*f,h:c.h*f,height:c.height*f,angle:0};assert(Y.valid(o));assert(S.availableGroups(S.preset('all'),Y.catalog).some(([n,k])=>n==='Playground equipment'&&k.includes(kind)));const p=Y.parts(o,detail);assert(p.length>5&&p.length<100);assert(p.every(v=>[v.x,v.y,v.z,v.w,v.h,v.d,v.turn].every(Number.isFinite)&&v.w>0&&v.h>0&&v.d>0&&(v.pitch===undefined||Number.isFinite(v.pitch))));}console.log('18 track and age sign cases passed');

for(const kind of Y.swingKinds)for(const detail of [true,false])for(const f of [.5,1,2])for(const seats of [['belt','belt','toddler','harness'],['toddler','toddler','toddler','toddler'],['harness','harness','belt','belt']]){const c=Y.catalog[kind],o={type:'hard',kind,w:c.w*f,h:c.h*f,height:c.height*f,swingSeats:seats};assert(Y.valid(o));const p=Y.parts(o,detail);assert(p.length>20&&p.length<150);assert(p.every(v=>[v.x,v.y,v.z,v.w,v.h,v.d,v.turn].every(Number.isFinite)&&v.w>0&&v.h>0&&v.d>0));assert(!Y.valid({...o,swingSeats:['bogus']}));}
assert(!Y.valid({type:'hard',kind:'bench',swingSeats:['belt','belt','belt','belt']}));console.log('36 custom swing seat cases passed');
