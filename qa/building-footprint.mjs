import assert from 'node:assert/strict';
import '../studio-building-footprint.js';
const H=globalThis.StudioBuildingFootprint;
const p=[[0,0],[30,0],[30,10],[10,10],[10,20],[0,20]];
for(const q of [p,[...p].reverse()]){const a=H.normalize(q);assert.ok(a);const o={...a,height:12,architecture:{footprint:a.footprint}};assert.equal(H.area(H.plan(o)),400);assert.equal(H.triangles(H.local(o)).reduce((s,t)=>s+H.area(t),0),400);assert.equal(H.mesh(o).walls.length,6);assert.equal(H.contains(H.plan(o),[25,15]),false);assert.equal(H.contains(H.plan(o),[5,15]),true);}
assert.equal(H.normalize([[0,0],[5,5],[0,5],[5,0]]),null);
assert.equal(H.normalize([[0,0],[5,0],[3,0],[5,5],[0,5]]),null);
console.log('Custom footprint geometry passed');
