// MIT — geometry coverage regression for mass-detail grasses and mealy blue sage.
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const src=await readFile(new URL('../studio-three.js',import.meta.url),'utf8');
const {meshData,plantAssetKey,broadleafLOD,massPlant,proxyPlant}=Function(src.slice(src.indexOf('const TAU='),src.indexOf('// Aerial image shares'))+'\nreturn {meshData,plantAssetKey,broadleafLOD,massPlant,proxyPlant};')();
const plants=[{latin:'Muhlenbergia lindheimeri',kind:'grass',style:'muhly'},{latin:'Schizachyrium scoparium',kind:'grass',style:'upright-grass'},{latin:'Salvia farinacea',kind:'forb',style:'spike'}];
function cover(raw,axis){
 const p=raw.positions,hit=new Set(),N=64;
 for(let i=0;i<p.length;i+=9){const [A,B,C]=Array.from({length:3},(_,j)=>[(p[i+j*3+(axis==='side2'?2:0)]+.5)*N,(axis==='top'?p[i+j*3+2]+.5:p[i+j*3+1])*N]),den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);if(Math.abs(den)<1e-9)continue;
 for(let y=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1])));y<Math.min(N,Math.ceil(Math.max(A[1],B[1],C[1])));y++)for(let x=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0])));x<Math.min(N,Math.ceil(Math.max(A[0],B[0],C[0])));x++){const u=((B[1]-C[1])*(x+.5-C[0])+(C[0]-B[0])*(y+.5-C[1]))/den,v=((C[1]-A[1])*(x+.5-C[0])+(A[0]-C[0])*(y+.5-C[1]))/den;if(u>=0&&v>=0&&u+v<=1)hit.add(y*N+x);}
 }return hit.size;
}

for(const p of plants)for(const [month,bloom] of [[6,false],[9,true],[0,false]]){
 const ap={bloom,leafless:false,colors:['#808ac5']},before=[0,0,0],after=[0,0,0];
 for(let seed=1;seed<=12;seed++){
  const old=p.kind==='grass'?massPlant(p,ap,seed):broadleafLOD(p,p.style,seed,'mass',ap),next=meshData(p,p.style,seed,'mass',ap,month);
  assert.equal(next.positions.length,old.positions.length);assert.equal(next.positions.length/9,p.kind==='grass'?54:bloom?390:170);
  for(const a of [next.positions,next.normals,next.colors])assert(a.every(Number.isFinite));
  ['top','side','side2'].forEach((ax,i)=>{before[i]+=cover(old,ax);after[i]+=cover(next,ax);});
  const proxy=p.kind==='grass'?proxyPlant(p,ap,seed):broadleafLOD(p,p.style,seed,'proxy',ap);assert.deepEqual(meshData(p,p.style,seed,'proxy',ap,month),proxy);
 }
 assert(after.every((n,i)=>n>before[i]));console.log(p.latin,month,bloom,{before,after});
}
const ap={bloom:true,leafless:false,colors:['#808ac5']},keys=plants.map(p=>plantAssetKey({s:p,q:'mass',style:p.style,ap,id:'x'},6));assert.equal(new Set(keys).size,3);
for(const p of plants){const e={s:p,q:'mass',style:p.style,ap,id:'x'};assert.notEqual(plantAssetKey(e,6),plantAssetKey(e,0));assert.notEqual(plantAssetKey(e,6),plantAssetKey({...e,ap:{...ap,bloom:false}},6));}
