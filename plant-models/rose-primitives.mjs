// MIT. Original rose leaf, bud and flower geometry; no copied mesh/image assets.
import {add,mul,sub,unit,mix,rad,tint,TAU} from './ornamental-primitives.mjs';
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function roseTools(m){
 const {L,rnd}=m;
 function frame(axis){axis=unit(axis);const u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0]));return {axis,u,v:cross(axis,u)};}
 function leaflet(p,d,length,width,col){
  const {axis,u,v}=frame(d),n=[3,4,5][L];let prev=p,A=p,B=p;
  for(let k=1;k<=n;k++){const t=k/n,mid=add(add(p,mul(axis,length*t)),mul(v,length*.10*Math.sin(Math.PI*t))),w=k===n?0:width*Math.sin(Math.PI*t)**.65*(k%2?.78:1),C=add(mid,mul(u,w)),D=sub(mid,mul(u,w));
   m.tri(prev,A,C,col);m.tri(prev,C,mid,col);m.tri(prev,mid,D,tint(col,.84));m.tri(prev,D,B,tint(col,.84));prev=mid;A=C;B=D;
  }
 }
 function compound(p,a,length,col){
  const direction=unit(rad(a,1,rnd(.1,.7))),tip=add(p,mul(direction,length)),side=rad(a+Math.PI/2,1),leafLength=length*.40*(L===0?1.12:1);
  m.tube(p,tip,.0012,.0003,tint(col,.70),3);
  for(let j=0;j<2;j++){const base=mix(p,tip,.23+.34*j);
   for(const sign of [-1,1]){const dir=unit(add(mul(direction,.48),mul(side,sign))),petiole=add(base,mul(dir,.006));m.tube(base,petiole,.0008,.0003,tint(col,.7),3);leaflet(petiole,dir,leafLength,leafLength*.29,tint(col,rnd(.87,1.15)));}
  }
  leaflet(tip,direction,leafLength*1.13,leafLength*.32,tint(col,1.05));
 }
 function bud(p,axis,color){
  axis=unit(axis);m.berry(p,.010,[.29,.41,.19],4);m.berry(add(p,mul(axis,.010)),.010,color,4);
  const {u,v}=frame(axis);for(let k=0;k<5;k++){const a=k*TAU/5,side=add(mul(u,Math.cos(a)),mul(v,Math.sin(a)));m.tri(add(p,mul(side,.007)),add(p,mul(axis,.025)),add(p,mul(side,.003)),[.24,.38,.18]);}
 }
 function blossom(p,axis,radius,color,layers){
  const f=frame(axis),segments=[2,3,4][L];
  for(let layer=0;layer<layers.length;layer++){const count=layers[layer],r=radius*(1-.19*layer),c=tint(color,1-.045*layer);
   for(let k=0;k<count;k++){const a=k*TAU/count+layer*.63,direction=add(mul(f.u,Math.cos(a)),mul(f.v,Math.sin(a))),side=add(mul(f.u,-Math.sin(a)),mul(f.v,Math.cos(a)));let old=add(p,mul(f.axis,layer*radius*.12)),A=old,B=old;
    for(let j=1;j<=segments;j++){const t=j/segments,mid=add(add(p,mul(direction,r*t)),mul(f.axis,r*(.25*Math.sin(Math.PI*t)+layer*.14-.06*t))),w=r*.64*Math.sin(Math.PI*t*.88)**.6,C=add(mid,mul(side,w)),D=sub(mid,mul(side,w));
     m.tri(old,A,C,c);m.tri(old,C,mid,c);m.tri(old,mid,D,tint(c,.90));m.tri(old,D,B,tint(c,.90));old=mid;A=C;B=D;
    }
   }
  }
  if(layers.length<3){const count=[7,10,14][L];for(let j=0;j<count;j++){const a=j*TAU/count,root=add(p,add(mul(f.u,Math.cos(a)*radius*.15),mul(f.v,Math.sin(a)*radius*.15))),tip=add(root,mul(f.axis,radius*.27));m.tube(root,tip,.0007,.0004,[.81,.65,.22],3);m.berry(tip,.0027,[.95,.74,.21],3);}}
 }
 return {compound,bud,blossom};
}
