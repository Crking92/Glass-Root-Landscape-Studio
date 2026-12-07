import assert from 'node:assert/strict';
import '../studio-house-shape.js';
const H=globalThis.StudioHouseShape;
const vents=[{x:-.3,z:.14,diameter:.8,height:.5},{x:.35,z:.1,diameter:1,height:.7}];
assert(H.validRoofVents(vents));assert(!H.validRoofVents([{...vents[0],x:.6}]));assert(!H.validRoofVents([{...vents[0],diameter:0}]));assert(!H.validRoofVents([{...vents[0],height:NaN}]));
let cases=0;
for(const roof of ['gable','hip','flat','shed','crossgable','compoundhip'])for(const ridge of ['x','z']){const o={id:'test',x:0,y:0,w:78,h:35,height:16,architecture:{roof,ridge,pitch:4,roofVents:vents}};const v=H.roofVents(o);assert.equal(v.length,2);for(const q of v){assert(Number.isFinite(q.bottom)&&Number.isFinite(q.top)&&q.top>q.bottom&&q.top<=o.height+4);assert(q.diameter>0);}cases++;}
const g={w:78,h:35,height:16,architecture:{roof:'gable',ridge:'x',pitch:4,roofVents:[{x:0,z:0,diameter:1,height:.5},{x:0,z:.35,diameter:1,height:.5}]}};
assert(H.roofVents(g)[0].top>H.roofVents(g)[1].top);assert.deepEqual(H.roofVents({...g,architecture:{}}),[]);
console.log('PASS roof vents: '+cases+' roof/ridge cases, validation, attachment and legacy compatibility');
