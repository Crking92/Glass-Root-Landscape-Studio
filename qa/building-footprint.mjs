import assert from 'node:assert/strict';
import '../studio-building-footprint.js';
const H=globalThis.StudioBuildingFootprint;
const p=[[0,0],[30,0],[30,10],[10,10],[10,20],[0,20]];
for(const q of [p,[...p].reverse()]){const a=H.normalize(q);assert.ok(a);const o={...a,height:12,architecture:{footprint:a.footprint}};assert.equal(H.area(H.plan(o)),400);assert.equal(H.triangles(H.local(o)).reduce((s,t)=>s+H.area(t),0),400);assert.equal(H.mesh(o).walls.length,6);assert.equal(H.contains(H.plan(o),[25,15]),false);assert.equal(H.contains(H.plan(o),[5,15]),true);}
assert.equal(H.normalize([[0,0],[5,5],[0,5],[5,0]]),null);
assert.equal(H.normalize([[0,0],[5,0],[3,0],[5,5],[0,5]]),null);
console.log('Custom footprint geometry passed');

// V20: independent pitch bands, continuous eave and exact concave coverage.
for(const axis of ['x','z'])for(const w of [12,35,90]){const a=H.normalize(p),o={...a,w,height:14,architecture:{footprint:a.footprint,customRoof:{axis,bands:[{style:'gable',pitch:5,end:.4},{style:'flat',pitch:0,end:.7},{style:'gable',pitch:8,end:1}]}}},m=H.mesh(o),r=H.roofProfile(o);assert.ok(Math.abs(m.roof.reduce((s,f)=>s+H.area(f.map(v=>[v[0],v[2]])),0)-H.area(H.local(o)))<1e-6);assert.ok(Math.abs(Math.max(...m.roof.flat().map(v=>v[1]))-14)<1e-6);for(const f of m.walls)for(const v of f.slice(2))assert.ok(Math.abs(v[1]-r.height([v[0],v[2]]))<1e-7);assert.ok(m.seams.length);}
console.log('Custom roof band geometry passed');

// V21: clipped crossing ridges, including oblique and perpendicular sections.
for(const angle of [0,35,45,90,135,175]){const a=H.normalize(p),o={...a,height:14,architecture:{footprint:a.footprint,customRoof:{axis:'z',bands:[{style:'gable',pitch:5,end:1}],cross:[{angle,center:.5,width:.7,pitch:8}]}}},m=H.mesh(o),r=H.crossProfile(o);assert.ok(Math.abs(m.roof.reduce((s,f)=>s+H.area(f.map(v=>[v[0],v[2]])),0)-H.area(H.local(o)))<1e-6);assert.ok(Math.abs(Math.max(...m.roof.flat().map(v=>v[1]))-14)<1e-6);assert.ok(m.seams.length);for(const f of m.roof)for(const v of f)assert.ok(Math.abs(v[1]-r.height([v[0],v[2]]))<1e-6);}
assert.equal(H.validCross([{angle:90,center:.1,width:.8,pitch:5}]),false);
console.log('Crossing roof geometry passed');

// V22: uniform eave hip roof on convex and concave outlines.
for(const q of [p,[...p].reverse(),[[0,0],[40,0],[40,20],[0,20]],[[0,0],[20,0],[30,12],[20,20],[0,20]]])for(const pitch of [0,3,6,12]){const a=H.normalize(q),o={...a,height:20,architecture:{footprint:a.footprint,customRoof:{axis:'z',bands:[{style:'flat',pitch:0,end:1}],hipPitch:pitch}}},r=H.hipProfile(o),m=H.mesh(o);assert.ok(!r.limited);assert.ok(Math.abs(m.roof.reduce((s,f)=>s+H.area(f.map(v=>[v[0],v[2]])),0)-H.area(H.local(o)))<1e-6);assert.ok(Math.abs(Math.max(...m.roof.flat().map(v=>v[1]))-o.height)<1e-6);for(const f of m.walls)for(const v of f.slice(2))assert.ok(Math.abs(v[1]-r.eave)<1e-6);}
console.log('Custom hip roof geometry passed');

// V23: per-edge wall details independent of winding and roof subdivisions.
for(const q of [p,[...p].reverse()]){const a=H.normalize(q),customWalls=q.map((_,edge)=>({edge,finish:'brick',openings:[{kind:'window',center:.5,width:3,height:4,sill:2},{kind:'window',center:.5,width:3,height:4,sill:2}]})),o={...a,height:16,architecture:{footprint:a.footprint,customWalls,customRoof:{axis:'z',bands:[{style:'flat',pitch:0,end:1}],hipPitch:5}}},m=H.mesh(o),d=H.wallDetails(o,m);assert.ok(H.validWalls(customWalls,a.footprint));assert.ok(m.walls.every(f=>H.wallFaceEdge(o,f,d)>=0));for(const w of d){assert.equal(w.openings.length,1);assert.equal(w.skipped.length,1);assert.ok(w.panels.every(p=>p.face.every(v=>v.every(Number.isFinite))));}}
console.log('Custom wall details passed');

// V24: decorative openings and lower wall accent.
{const a=H.normalize([[0,0],[40,0],[40,20],[0,20]]),customWalls=[{edge:0,finish:'siding',accent:{finish:'limestone',height:3},openings:[{kind:'window',center:.5,width:4,height:4,sill:3,surround:'stone',shutters:'wood'}]}],o={...a,height:16,architecture:{footprint:a.footprint,customWalls}},d=H.wallDetails(o)[0];assert.ok(H.validWalls(customWalls,a.footprint));assert.equal(d.panels.filter(p=>p.kind==='accent').length,1);assert.equal(d.panels.filter(p=>p.kind==='surroundStone').length,4);assert.equal(d.panels.filter(p=>p.kind==='shutterWood').length,2);assert.equal(d.openings[0].decorOmitted,0);}
console.log('Decorative wall detail passed');

// V25: wall-attached volumetric entrance and supports.
{const a=H.normalize([[0,0],[40,0],[40,20],[0,20]]),o={...a,height:16,architecture:{footprint:a.footprint,customWalls:[{edge:0,finish:'match',openings:[{kind:'door',center:.5,width:3,height:7,sill:0}],structures:[{kind:'canopy',center:.5,width:8,depth:5,height:8,finish:'metal',posts:2,postFinish:'limestone'}]}]}},s=H.wallStructures(o)[0];assert.ok(!s.reason);assert.equal(s.parts.length,3);assert.ok(s.parts.every(p=>p.faces.length===6));assert.equal(s.depth,5);}
console.log('Custom entrance volume passed');

// V26: exact rectangle apron area, fitted concave projection and no changes to wall geometry.
{const a=H.normalize([[0,0],[40,0],[40,20],[0,20]]),o={...a,height:12,architecture:{footprint:a.footprint,customEaves:{depth:2,pitch:0}}},e=H.customEaves(o);assert.equal(e.depth,2);assert.ok(Math.abs(e.area-256)<1e-6);assert.ok(Math.abs(e.roof.reduce((s,f)=>s+H.area(f.map(v=>[v[0],v[2]])),0)-e.area)<1e-6);assert.equal(H.mesh(o).walls.length,4);}
console.log('Custom roof apron passed');

// V27: fascia and closed soffit follow the same joined apron.
{const a=H.normalize([[0,0],[40,0],[40,20],[0,20]]),o={...a,height:12,architecture:{footprint:a.footprint,customEaves:{depth:2,pitch:3,fasciaDepth:.5,fasciaFinish:'dark',soffit:'wood'}}},e=H.customEaves(o);assert.equal(e.fascia.length,e.edges.length);assert.equal(e.soffit.length,e.roof.length);assert.equal(e.trimDepth,.5);assert.equal(e.soffitFinish,'wood');assert.ok(e.soffit.every((f,i)=>f.every((v,j)=>Math.abs(e.roof[i][2-j][1]-v[1]-.5)<1e-8)));}
console.log('Custom fascia and soffit passed');

// V28: roof plan catchment and custom gutter/downspout attachment.
{const a=H.normalize([[0,0],[40,0],[40,20],[0,20]]),o={...a,height:12,architecture:{footprint:a.footprint,customDrainage:{enabled:true,width:.42,finish:'white',style:'box',spouts:[{edge:0,center:.5}],rain:1,efficiency:1}}},d=H.customDrainage(o);assert.equal(d.runs.length,4);assert.ok(!d.spouts[0].reason);assert.equal(d.spouts[0].path.length,4);assert.ok(Math.abs(d.catchment.gallons-800*144/231)<1e-7);}
console.log('Custom drainage passed');

// V29: roof accessory fit and slope-break rejection.
{const a=H.normalize([[0,0],[40,0],[40,20],[0,20]]),o={...a,height:16,architecture:{footprint:a.footprint,customRoof:{axis:'z',bands:[{style:'gable',pitch:5,end:1}]},roofAccessories:[{kind:'skylight',x:.5,z:.5,width:2,depth:2,height:.15,finish:'charcoal',angle:0},{kind:'chimney',x:.25,z:.25,width:2,depth:2,height:3,finish:'limestone',angle:35}]}},v=H.roofAccessories(o);assert.equal(v[0].reason,'skylight crosses roof slope break');assert.ok(!v[1].reason);assert.equal(v[1].parts.length,2);}
console.log('Roof accessories passed');
