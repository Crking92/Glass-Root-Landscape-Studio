// MIT — focused renderer regression: inland sea oats mass LOD, no DOM/GPU required.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const src=await readFile(new URL('../studio-three.js',import.meta.url),'utf8');
const {meshData,plantAssetKey,massPlant,proxyPlant}=Function(src.slice(src.indexOf('const TAU='),src.indexOf('// Aerial image shares'))+'\nreturn {meshData,plantAssetKey,massPlant,proxyPlant};')();
const s={id:'tz-chasmanthium-latifolium',latin:'Chasmanthium latifolium',kind:'grass'},other={...s,id:'other',latin:'Other grass'},ap={bloom:false,leafless:false,colors:['#eeeeee']};
function coverage(raw,axis){
 const p=raw.positions,N=64,hit=new Set();
 for(let i=0;i<p.length;i+=9){const points=Array.from({length:3},(_,j)=>[(p[i+j*3]+.5)*N,(axis==='top'?p[i+j*3+2]+.5:p[i+j*3+1])*N]),[A,B,C]=points,den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);if(Math.abs(den)<1e-9)continue;
 for(let y=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1])));y<Math.min(N,Math.ceil(Math.max(A[1],B[1],C[1])));y++)for(let x=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0])));x<Math.min(N,Math.ceil(Math.max(A[0],B[0],C[0])));x++){const u=((B[1]-C[1])*(x+.5-C[0])+(C[0]-B[0])*(y+.5-C[1]))/den,v=((C[1]-A[1])*(x+.5-C[0])+(A[0]-C[0])*(y+.5-C[1]))/den;if(u>=0&&v>=0&&u+v<=1)hit.add(y*N+x);}
 }return hit.size;
}
let topBefore=0,topAfter=0,sideBefore=0,sideAfter=0;
for(let seed=1;seed<=12;seed++){
 const old=massPlant(s,ap,seed),next=meshData(s,'upright-grass',seed,'mass',ap,6),winter=meshData(s,'upright-grass',seed,'mass',ap,0);
 for(const raw of [next,winter]){assert.equal(raw.positions.length/9,54);assert(raw.positions.every(Number.isFinite));assert(raw.normals.every(Number.isFinite));assert(raw.colors.every(Number.isFinite));}
 assert.equal(next.positions.length,old.positions.length);assert.deepEqual(next.positions,winter.positions);assert.notDeepEqual(next.colors,winter.colors);
 assert.deepEqual(meshData(s,'upright-grass',seed,'proxy',ap,6),proxyPlant(s,ap,seed));
 assert.deepEqual(meshData(other,'upright-grass',seed,'mass',ap,6),massPlant(other,ap,seed));
 topBefore+=coverage(old,'top');topAfter+=coverage(next,'top');sideBefore+=coverage(old,'side');sideAfter+=coverage(next,'side');
}
const e={s,q:'mass',style:'upright-grass',ap,id:'x'};
assert.notEqual(plantAssetKey(e,6),plantAssetKey({...e,s:other},6));
assert.notEqual(plantAssetKey(e,6),plantAssetKey(e,0));
assert(topAfter>topBefore*4);assert(sideAfter>sideBefore);
console.log({seeds:12,triangles:54,topBefore,topAfter,sideBefore,sideAfter});
