// Shared brick geometry: coverage, clipping, separation, rotation and saved settings.
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';

const scope=vm.createContext({});
for(const name of ['studio-fieldstone.js','studio-paving.js'])vm.runInContext(readFileSync(new URL('../'+name,import.meta.url),'utf8'),scope);
const P=scope.StudioPaving;
const kinds=['runningbond','runningstackbond','herringbone','basketweave','singlebasketweave','boxbasketweave'];
const outlines=[
 [[0,0],[6,0],[6,5],[0,5]],
 // Reentrant notch: edge clipping must neither bridge the notch nor drop its sides.
 [[-4,-3],[2,-3],[2,2],[0,2],[0,-1],[-2,-1],[-2,2],[-4,2]],
 // Curved path represented by the editor's ordinary sampled polygon format.
 [[0,0],[2,.2],[4,1],[5.5,2.5],[6.5,4.5],[7,7],[5,7.5],[4.5,5.3],[3.8,3.8],[2.8,2.8],[1.5,2.2],[0,2]],
];
function cross(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
function strictlyInside(p,poly){return poly.every((a,i)=>cross(a,poly[(i+1)%poly.length],p)>1e-8);}
let cases=0;
for(const kind of kinds)for(const angle of [0,45,90,-35])for(const points of outlines)for(const gap of [0,.02]){
 const paving={...P.defaults(kind),piece:1,angle,gap},o={id:'qa-'+cases,type:'bed',points,paving};
 assert(P.valid(paving));
 const cells=P.pieces(o,points);
 assert(cells.length>0&&cells.length<1000,kind+' has bounded pieces');
 const total=cells.reduce((sum,c)=>sum+Math.abs(P.area(c.poly)),0),footprint=Math.abs(P.area(points));
 assert(total<=footprint+1e-6,kind+' cannot exceed footprint');
 if(gap===0)assert(Math.abs(total-footprint)<1e-5,kind+' must tile its full outline at '+angle+' degrees');
 else assert(total/footprint>.86,kind+' has reasonable joint coverage');
 for(const {poly} of cells){
  assert(poly.every(v=>v.every(Number.isFinite)&&P.inside(v,points)),kind+' stays inside the boundary');
  assert(P.area(poly)>1e-8,kind+' has counterclockwise nonzero faces');
 }
 // A fine offset sampling grid checks overlapping interiors, independent of area sums.
 for(let y=-2.873;y<7.5;y+=.29)for(let x=-3.891;x<7;x+=.31){
  let hits=0;for(const c of cells)if(strictlyInside([x,y],c.poly))hits++;
  assert(hits<=1,kind+' cannot overlap at '+x+','+y);
 }
 const roundtrip=JSON.parse(JSON.stringify(o));
 assert(P.valid(roundtrip.paving));assert.deepEqual(JSON.parse(JSON.stringify(cells)),JSON.parse(JSON.stringify(P.pieces(roundtrip,points))));
 assert.equal(P.estimate(paving,30).pieces,60);assert.equal(P.estimate(paving,30).order,66);
 cases++;
}
// Inspect uncut modules: every variant uses only full 2:1 brick rectangles.
for(const kind of kinds){
 const a={...P.defaults(kind),piece:1,angle:0,gap:0},points=[[0,0],[6,0],[6,6],[0,6]],cells=P.pieces({id:'full-'+kind,paving:a},points);
 for(const c of cells){if(Math.abs(P.area(c.poly)-.5)>1e-7)continue;assert.equal(c.poly.length,4);const sides=c.poly.map((p,i)=>Math.hypot(p[0]-c.poly[(i+1)%4][0],p[1]-c.poly[(i+1)%4][1])).sort((a,b)=>a-b);assert(Math.abs(sides[3]/sides[0]-2)<1e-7);}
}
const legacy={kind:'basketweave',material:'gray',piece:2/3,gap:.0125,irregularity:0};
assert(P.valid(legacy));assert.equal(P.changeKind('boxbasketweave',legacy).material,'gray');
for(const k of ['runningbond','herringbone','basketweave'])assert.equal(P.defaults(k).material,'clay');
assert.equal(P.defaults('herringbone').angle,45);
assert.equal(P.estimate(P.defaults('runningbond'),100).order,495);
for(const k of ['fitted','loose','stepping','mixed','stackbond','largeslab','scoredconcrete','stampedconcrete'])assert(P.valid(P.defaults(k)));
assert(!P.valid({...P.defaults('boxbasketweave'),angle:NaN}));
assert(!P.valid({...P.defaults('singlebasketweave'),piece:0}));
assert(!P.valid({...P.defaults('runningstackbond'),material:'missing'}));
// Large acreage still uses the existing bounded display simplification, with nominal estimates.
for(const kind of kinds){const a=P.defaults(kind),points=[[0,0],[1000,0],[1000,700],[0,700]],o={id:'large-'+kind,paving:a};assert(P.pieces(o,points).length<5000,kind+' large surface budget');assert(P.estimate(a,700000).pieces>3000000);}
console.log('Brick paving: '+cases+' geometry cases passed; all six patterns, three outlines, rotations, joints, full-brick proportions, saved settings and large-area budgets.');
