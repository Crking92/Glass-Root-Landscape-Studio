// MIT. Original low-level geometry for the existing ornamental palette.
import {mesh} from './mesh-toolkit.mjs';
export const TAU=2*Math.PI;
export const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1));
export const mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
export const unit=a=>mul(a,1/(Math.hypot(...a)||1));
export const tint=(c,k)=>c.map(v=>Math.max(0,Math.min(1,v*k)));
export function plantMesh(seed,detail){
 const m=mesh(seed),L=detail==='high'?2:detail==='medium'?1:0,rnd=(a,b)=>a+(b-a)*m.random();
 function curve(a,b,r0,r1,color,bend=[0,0,0]){
  const n=[4,5,6][L],points=[];
  for(let k=0;k<=n;k++){const t=k/n;points.push(add(mix(a,b,t),mul(bend,Math.sin(Math.PI*t))));}
  for(let k=0;k<n;k++)m.tube(points[k],points[k+1],r0+(r1-r0)*k/n,r0+(r1-r0)*(k+1)/n,color,[3,4,5][L]);
  const at=t=>{const u=Math.max(0,Math.min(1,t))*n,i=Math.min(n-1,Math.floor(u));return mix(points[i],points[i+1],u-i);};
  return {at,tip:points[n]};
 }
 function leaf(p,a,length,width,color,rise=.2,shape='oval'){
  const dir=unit(rad(a,1,rise)),side=rad(a+Math.PI/2,width),tip=add(p,mul(dir,length));
  const middle=add(add(p,mul(dir,length*(shape==='obovate'?.62:.5))),[0,length*.055,0]),left=add(middle,side),right=sub(middle,side);
  m.tri(p,left,middle,color);m.tri(middle,left,tip,color);m.tri(p,middle,right,tint(color,.82));m.tri(middle,tip,right,tint(color,.82));
 }
 function fringe(p,a,size,color){
  for(let j=0;j<4;j++){const q=a+j*TAU/4;let prev=p,A=p,B=p;
   for(let k=1;k<=4;k++){const t=k/4,mid=add(p,rad(q,size*t,-size*.28*t*t+Math.sin(t*TAU)*size*.07)),side=rad(q+Math.PI/2,size*.06*Math.sin(Math.PI*t)),C=add(mid,side),D=sub(mid,side);
    m.tri(prev,A,C,color);m.tri(prev,C,mid,color);m.tri(prev,mid,D,tint(color,.85));m.tri(prev,D,B,tint(color,.85));prev=mid;A=C;B=D;
   }
  }
 }
 function flower(p,a,size,color,petals=6){
  for(let j=0;j<petals;j++){const q=a+j*TAU/petals,base=add(p,rad(q,size*.23,size*.15)),mid=add(p,rad(q,size*.67,size*.26)),tip=add(p,rad(q,size,size*.13)),side=rad(q+Math.PI/2,size*.32);
   m.tri(p,base,add(mid,mul(side,.65)),tint(color,.93));m.tri(base,add(mid,side),tip,color);m.tri(base,tip,sub(mid,side),tint(color,.85));
  }
  m.berry(add(p,[0,size*.16,0]),size*.13,[.91,.72,.24],3);
 }
 return {...m,L,rnd,curve,leaf,fringe,flower};
}
