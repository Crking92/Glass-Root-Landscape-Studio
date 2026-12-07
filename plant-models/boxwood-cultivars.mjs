// MIT. Original managed boxwood architecture; cultivar parameters do not alter older assets.
import {plantMesh,add,mul,unit,rad,tint,TAU} from './ornamental-primitives.mjs';
export function buildBoxwoodCultivar(seed,stage,detail,development,cultivar){
 const m=plantMesh(seed,detail),{L,rnd}=m,d=Math.max(0,Math.min(1,development)),baby=cultivar==='gregem',wood=[.37,.30,.21],base=baby?[.27,.43,.19]:[.22,.38,.17];
 const green=stage==='dry'?tint(base,.94):base,stems=3+Math.round((baby?9:8)*d),shoots=3+Math.round((baby?9:8)*d)+L*2,nodes=4+Math.round((baby?5:4)*d)+L;
 function roundedLeaf(p,a,len,width,color,rise){
  const axis=unit(rad(a,1,rise)),side=rad(a+Math.PI/2,width),center=add(add(p,mul(axis,len*.5)),[0,len*.045,0]),outline=[];
  for(let k=0;k<8;k++){const q=Math.PI+k*TAU/8,t=Math.abs(Math.sin(q))<1e-6&&Math.cos(q)>.9?.94:.5+.5*Math.cos(q);outline.push(add(add(p,mul(axis,len*t)),mul(side,Math.sin(q))));}
  for(let k=0;k<8;k++)m.tri(center,outline[k],outline[(k+1)%8],tint(color,k<4?1:.87));
 }
 function capsule(p){
  for(let k=0;k<3;k++){const q=k*TAU/3,tip=add(p,rad(q,.004,.011));m.berry(add(p,rad(q,.003,.002)),.005,[.38,.29,.16],3);m.tube(p,tip,.0015,.0001,[.38,.29,.16],3);}
 }
 for(let i=0;i<stems;i++){
  const a=i*2.399963+rnd(-.16,.16),h=.25+.45*(i+.5)/stems,stem=m.curve(rad(a,.025,.002),rad(a,.10,h),.012,.0025,wood,rad(a,.025,.025));
  for(let j=0;j<shoots;j++){
   const q=a+j*2.399963+rnd(-.12,.12),y=.07+.86*(j+.5)/shoots,r=(baby?.39:.405)*Math.sqrt(Math.max(.15,1-((y-.48)/.43)**2))*rnd(.93,1.04),root=stem.at(.13+.78*(j+.5)/shoots),tip=rad(q,r,y);
   const twig=m.curve(root,tip,.0035,.00055,wood,rad(q,.025,.015));
   for(let k=0;k<nodes;k++){
    const t=.18+.80*(k+.5)/nodes,p=twig.at(t),az=q+(k%2)*Math.PI/2,len=rnd(baby?.035:.044,baby?.047:.060)*(L===0?1.16:1),fresh=stage==='young'&&k>=nodes-2,color=fresh?(baby?[.44,.59,.24]:[.53,.65,.24]):tint(green,rnd(.88,1.12));
    for(const sign of [-1,1])roundedLeaf(p,az+sign*Math.PI/2,len,len*(baby?.39:.33),color,rnd(-.12,.62));
    if((stage==='young'||stage==='mature')&&k===nodes-2&&j%5===0)for(let b=0;b<3;b++)m.berry(add(p,rad(q+b*TAU/3,.004,.004)),.0035,[.72,.73,.43],3);
    if(stage==='fall'&&k===nodes-1&&j%5===0)capsule(p);
   }
  }
 }
 return m.finish();
}
