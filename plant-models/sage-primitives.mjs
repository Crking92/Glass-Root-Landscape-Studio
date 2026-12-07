// MIT. Original low-level shapes for the existing ornamental sage prototypes.
import {plantMesh,add,mul,sub,mix,unit,rad,tint,TAU} from './ornamental-primitives.mjs';
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function sageMesh(seed,detail){
 const m=plantMesh(seed,detail),{L}=m;
 function stalk(a,b,r0,r1,color,bend=[0,0,0]){
  const n=[4,5,6][L],pts=[];for(let k=0;k<=n;k++){const t=k/n;pts.push(add(mix(a,b,t),mul(bend,Math.sin(Math.PI*t))));}
  for(let k=0;k<n;k++)m.tube(pts[k],pts[k+1],r0+(r1-r0)*k/n,r0+(r1-r0)*(k+1)/n,color,4);
  return {tip:pts[n],at(t){const u=Math.max(0,Math.min(1,t))*n,i=Math.min(n-1,Math.floor(u));return mix(pts[i],pts[i+1],u-i);}};
 }
 function leaf(p,a,len,width,color,lobed=false,rise=.35){
  const axis=unit(rad(a,1,rise)),side=rad(a+Math.PI/2,width),mid=add(add(p,mul(axis,len*.48)),[0,len*.035,0]),outline=[p];
  const knots=lobed?[[.18,.42],[.30,.88],[.42,.60],[.56,1],[.68,.63],[.79,.68],[1,0]]:[[.22,.65],[.52,1],[.78,.58],[1,0]];
  for(const [t,w] of knots)outline.push(add(add(p,mul(axis,len*t)),mul(side,w)));
  for(const [t,w] of knots.slice(0,-1).reverse())outline.push(sub(add(p,mul(axis,len*t)),mul(side,w)));
  for(let k=0;k<outline.length;k++)m.tri(mid,outline[k],outline[(k+1)%outline.length],tint(color,k<outline.length/2?1:.88));
 }
 function bloom(p,axis,size,calyx,color,open=true,longHood=false){
  axis=unit(axis);const u=unit(cross(axis,[0,1,0])),v=unit(cross(u,axis)),end=add(p,mul(axis,size*.62));
  m.tube(p,end,size*.18,size*.25,calyx,[4,5,6][L]);
  for(let k=0;k<5;k++){const q=k*TAU/5,dir=add(mul(u,Math.cos(q)),mul(v,Math.sin(q))),A=add(end,mul(dir,size*.25)),B=add(end,mul(add(mul(u,Math.cos(q+.55)),mul(v,Math.sin(q+.55))),size*.25)),tip=add(add(end,mul(axis,size*.2)),mul(dir,size*.16));m.tri(A,B,tip,tint(calyx,k%2?1:.88));}
  if(open){
   const lip=add(p,mul(axis,size*1.28)),top=add(add(lip,mul(axis,size*(longHood?.52:.18))),mul(v,size*.22)),lower=add(add(lip,mul(axis,size*(longHood?.16:.42))),mul(v,-size*.22)),left=add(lip,mul(u,size*.22)),right=sub(lip,mul(u,size*.22));
   m.tube(end,lip,size*.11,size*.16,color,[4,5,6][L]);m.tri(left,top,right,color);m.tri(left,right,lower,tint(color,.91));m.tri(left,lower,add(lower,mul(u,size*.14)),color);m.tri(right,sub(lower,mul(u,size*.14)),lower,color);
  }
 }
 return {...m,stalk,sageLeaf:leaf,bloom};
}
