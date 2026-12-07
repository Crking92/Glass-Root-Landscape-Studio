// Original shared building geometry; feet, local center, Y up. No image assets.
(function(g){'use strict';
function profile(o){const a=o.architecture||{},pick=(v,allowed,d)=>allowed.includes(v)?v:d,roof=pick(a.roof,['gable','crossgable','hip','compoundhip','shed','flat'],'gable'),pitch=Number.isFinite(a.pitch)?Math.max(0,Math.min(12,a.pitch)):5,x=roof==='crossgable'?!(a.front==='east'||a.front==='west'):a.ridge==='x'||a.ridge!=='z'&&o.w>=o.h,span=roof==='compoundhip'?Math.min(o.w,o.h):x?o.h:o.w,floor=Number.isFinite(a.floorHeight)?Math.min(Math.max(0,a.floorHeight),o.height*.65):0,rise=roof==='flat'?0:Math.min((o.height-floor)*.48,span*(roof==='shed'?1:.5)*pitch/12);return {roof,pitch,x,rise,floor,eave:o.height-rise,rearDoor:a.rearDoor===true,finish:pick(a.finish,['limestone','brick','siding','verticalsiding','stucco'],'limestone'),roofFinish:pick(a.roofFinish,['charcoal','metal','greenmetal','brown','terracotta'],'charcoal'),front:pick(a.front,['south','north','east','west'],'south'),windows:a.windows!==false,garage:a.garage===true,porch:a.porch===true};}
function envelope(o,p=profile(o)){if(p.roof==='compoundhip')return compoundEnvelope(o,p);const a=(p.x?o.w:o.h)/2,b=(p.x?o.h:o.w)/2,h=p.eave,H=o.height,r=Math.max(0,a-b),q=pts=>pts.map(([x,y,z])=>p.x?[x,y,z]:[z,y,x]),A=[-a,h,-b],B=[a,h,-b],C=[a,h,b],D=[-a,h,b],E=[-a,H,0],F=[a,H,0];let roof=[],walls=[];if(p.rise<.001)roof=[[A,B,C,D]];else if(p.roof==='crossgable'){
 const u=Math.min(a*.32,b*.70),v=b-u,M=[0,h,b],L=[-u,h,b],R=[u,h,b],K=[0,h+p.rise*u/b,b],V=[0,h+p.rise*u/b,v];
 roof=[[A,B,F,E],[D,L,V,E],[R,C,F,V],[E,V,F],[L,K,V],[K,R,V]];
 walls=[[A,D,E],[B,F,C],[L,R,K]];
 if((p.x&&p.front==='north')||(!p.x&&p.front==='west')){const flip=pts=>pts.map(([x,y,z])=>[x,y,-z]);roof=roof.map(flip);walls=walls.map(flip);}
 }else if(p.roof==='gable'){roof=[[A,B,F,E],[D,E,F,C]];walls=[[A,D,E],[B,F,C]];}else if(p.roof==='hip'){const U=[-r,H,0],V=[r,H,0];roof=r>0?[[A,B,V,U],[D,U,V,C],[A,U,D],[B,C,V]]:[[A,B,U],[B,C,U],[C,D,U],[D,A,U]];}else{const U=[-a,H,b],V=[a,H,b];roof=[[A,B,V,U]];walls=[[A,D,U],[B,V,C],[D,C,V,U]];}const front=o.architecture?.frontGables==='double'&&p.roof==='gable'&&p.rise>.1&&((p.x&&['north','south'].includes(p.front))||(!p.x&&['east','west'].includes(p.front)));if(front){const sign=['north','west'].includes(p.front)?-1:1,mirror=['north','east'].includes(p.front)?-1:1;for(const [lo,hi,ratio] of [[-.48,.085,.56],[.16,.48,.43]]){const l=lo*2*a*mirror,r=hi*2*a*mirror,c=(l+r)/2,R=p.rise*ratio,frontZ=sign*b,joinZ=sign*b*(1-ratio),L=[l,h,frontZ],U=[r,h,frontZ],P=[c,h+R,frontZ],J=[c,h+R,joinZ];roof.push([L,P,J],[P,U,J]);walls.push([L,U,P]);}}const result={roof:roof.map(q),walls:walls.map(q)};return ['hip','gable'].includes(p.roof)?joinedHipEnvelope(o,p,result):result;}


// Piecewise planar hip roof plus optional adjustable gables. Overlay the upper
// envelope of each gable without overlapping roof faces or hidden intersections.
function compoundEnvelope(o,p){
 if(p.rise<1e-8)return {roof:[[[-o.w/2,p.eave,-o.h/2],[o.w/2,p.eave,-o.h/2],[o.w/2,p.eave,o.h/2],[-o.w/2,p.eave,o.h/2]]],walls:[]};
 const X=o.w/2,Z=o.h/2,h=p.eave,H=o.height,eps=1e-8,base=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]],s=p.rise/Math.min(X,Z),val=(f,v)=>f[0]*v[0]+f[1]*v[1]+f[2],sub=(a,b)=>a.map((v,i)=>v-b[i]),area=a=>Math.abs(a.reduce((n,v,i)=>n+v[0]*a[(i+1)%a.length][1]-v[1]*a[(i+1)%a.length][0],0))/2;
 function clip(poly,f){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],A=val(f,a),B=val(f,b);if(A>=-eps)out.push(a);if((A>eps&&B< -eps)||(A< -eps&&B>eps)){const t=A/(A-B);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}}return out.filter((v,i)=>!i||Math.hypot(v[0]-out[i-1][0],v[1]-out[i-1][1])>eps);}
 const good=a=>a.length>=3&&area(a)>1e-7;
 const hip=[[s,0,h+s*X],[-s,0,h+s*X],[0,s,h+s*Z],[0,-s,h+s*Z]];
 let cells=hip.map(f=>({f,poly:hip.reduce((a,g)=>g===f?a:clip(a,sub(g,f)),base)})).filter(c=>good(c.poly));
 const a=o.architecture||{};
 for(const [side,key] of [['north','gableNorth'],['east','gableEast'],['south','gableSouth'],['west','gableWest']]){
  const ratio=Number.isFinite(a[key])?Math.max(0,Math.min(.8,a[key])):0;if(ratio<.01||p.rise<eps)continue;
  const ns=side==='north'||side==='south',span=ns?X:Z,across=ns?Z:X,w=span*ratio,sign=side==='north'||side==='west'?-1:1,sl=Math.min(s,p.rise*.83/w),top=h+sl*w;
  // Opposite edge cap confines this wing to its own half of the roof.
  const requested=Number.isFinite(a[key+'Offset'])?a[key+'Offset']:0,limit=Math.max(0,span-w),center=Math.max(-limit,Math.min(limit,requested*2*span));
  const wing=ns?[[sl,0,top-sl*center],[-sl,0,top+sl*center],[0,sign*s,h+p.rise*.28]]:[[0,sl,top-sl*center],[0,-sl,top+sl*center],[sign*s,0,h+p.rise*.28]];
  const next=[];
  for(const c of cells){let remaining=c.poly;for(const f of wing){if(!good(remaining))break;const d=sub(f,c.f);if(d.every(v=>Math.abs(v)<eps))continue;const outside=clip(remaining,d.map(v=>-v));if(good(outside))next.push({f:c.f,poly:outside});remaining=clip(remaining,d);}
   if(good(remaining)){for(const f of wing){const poly=wing.reduce((v,g)=>g===f?v:clip(v,sub(g,f)),remaining);if(good(poly))next.push({f,poly});}}
  }cells=next;
 }
 const roof=cells.map(c=>c.poly.map(v=>[v[0],Math.min(H,val(c.f,v)),v[1]])),walls=[];
 for(const poly of roof)for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length],edge=(Math.abs(Math.abs(A[0])-X)<eps&&Math.abs(A[0]-B[0])<eps)||(Math.abs(Math.abs(A[2])-Z)<eps&&Math.abs(A[2]-B[2])<eps);if(edge&&Math.max(A[1],B[1])>h+eps){const q=[[A[0],h,A[2]],[B[0],h,B[2]]];if(B[1]>h+eps)q.push(B);if(A[1]>h+eps)q.push(A);if(q.length>=3)walls.push(q);}}
 return {roof,walls};
}


const sides=['north','east','south','west'],openingKinds=['window','doublewindow','door','doubledoor','glassdoor'];
function validOpenings(a){return !!a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(side=>sides.includes(side)&&Array.isArray(a[side])&&a[side].length<=40&&a[side].every(v=>v&&typeof v==='object'&&Object.keys(v).every(k=>['kind','offset','width','height','sill'].includes(k))&&openingKinds.includes(v.kind)&&Number.isFinite(v.offset)&&Math.abs(v.offset)<=.5&&Number.isFinite(v.width)&&v.width>=.25&&v.width<=40&&Number.isFinite(v.height)&&v.height>=.25&&v.height<=30&&Number.isFinite(v.sill)&&v.sill>=0&&v.sill<=30));}
function openings(o,side,p=profile(o)){const a=o.architecture?.openings;if(!a||!Object.hasOwn(a,side))return null;const span=['north','south'].includes(side)?o.w:o.h,available=Math.max(0,p.eave-p.floor),margin=Math.min(.25,span*.02);if(available<.35||span<.6)return [];return a[side].map(v=>{const width=Math.min(v.width,span-2*margin),height=Math.min(v.height,available-.1),sill=Math.max(0,Math.min(v.sill,available-height-.1)),limit=Math.max(0,(span-width)/2-margin),u=Math.max(-limit,Math.min(limit,v.offset*span));return {...v,width,height,sill,u,bottom:p.floor+sill};});}

// Extend the actual perimeter of the existing roof without moving the walls.
// Each perimeter vertex is shared by adjoining strips, including at corners.

// Concept eave projection around the UNION of the joined wall footprints.
// No fascia or roof strips along shared attachment lines. Rakes keep their
// original height profile; horizontal eaves project level, not downslope.
function joinedEaves(o,p,rr,joined,requested,th){
 const cx=o.x+o.w/2,cz=o.y+o.h/2,rects=[o,...joined].map(w=>[w.x-cx,w.y-cz,w.x+w.w-cx,w.y+w.h-cz]),eps=1e-7,uniq=a=>a.sort((x,y)=>x-y).filter((v,i,b)=>!i||v-b[i-1]>eps),xs=uniq(rects.flatMap(r=>[r[0],r[2]])),zs=uniq(rects.flatMap(r=>[r[1],r[3]])),edges=[],key=p=>p.map(x=>x.toFixed(6)).join('|');
 const occupied=(i,j)=>i>=0&&j>=0&&i<xs.length-1&&j<zs.length-1&&rects.some(r=>{const x=(xs[i]+xs[i+1])/2,z=(zs[j]+zs[j+1])/2;return x>r[0]-eps&&x<r[2]+eps&&z>r[1]-eps&&z<r[3]+eps;});
 for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++)if(occupied(i,j)){const a=[xs[i],zs[j]],b=[xs[i+1],zs[j]],c=[xs[i+1],zs[j+1]],d=[xs[i],zs[j+1]];if(!occupied(i,j-1))edges.push([a,b]);if(!occupied(i+1,j))edges.push([b,c]);if(!occupied(i,j+1))edges.push([c,d]);if(!occupied(i-1,j))edges.push([d,a]);}
 const start=new Map(edges.map(e=>[key(e[0]),e])),ring=[];let e=edges[0];for(let i=0;i<edges.length;i++){if(!e)throw Error('Joined footprint perimeter incomplete');ring.push(e[0]);e=start.get(key(e[1]));}if(key(e[0])!==key(ring[0]))throw Error('Joined footprint perimeter open');
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);const vertices=ring.filter((v,i)=>Math.abs(cross(ring[(i+ring.length-1)%ring.length],v,ring[(i+1)%ring.length]))>eps);
 const coords=[uniq(vertices.map(v=>v[0])),uniq(vertices.map(v=>v[1]))],gaps=coords.flatMap(a=>a.slice(1).map((v,i)=>v-a[i])).filter(v=>v>eps),d=Math.min(requested,.45*Math.min(...gaps));
 const result={roof:[],fascia:[],soffit:[],outline:[],perimeter:[],depth:d,thickness:th};if(d<eps)return result;
 const normal=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);return [dz/l,-dx/l];},outer=vertices.map((v,i)=>{const a=normal(vertices[(i+vertices.length-1)%vertices.length],v),b=normal(v,vertices[(i+1)%vertices.length]);return [v[0]+d*(a[0]+b[0]),v[1]+d*(a[1]+b[1])];});
 const roofs=[...rr.roof,...joined.flatMap(w=>envelope(w).roof.map(poly=>poly.map(v=>[v[0]+w.x+w.w/2-cx,v[1],v[2]+w.y+w.h/2-cz])))];
 for(let i=0;i<vertices.length;i++){const A=vertices[i],B=vertices[(i+1)%vertices.length],C=outer[i],D=outer[(i+1)%vertices.length],axis=Math.abs(B[0]-A[0])>eps?0:1,other=1-axis,L=B[axis]-A[axis],axis3=axis===0?0:2,other3=other===0?0:2,spans=[];
 for(const poly of roofs)for(let j=0;j<poly.length;j++){const a=poly[j],b=poly[(j+1)%poly.length];if(Math.abs(a[other3]-A[other])>eps||Math.abs(b[other3]-A[other])>eps||Math.abs(b[axis3]-a[axis3])<eps)continue;const t=(a[axis3]-A[axis])/L,u=(b[axis3]-A[axis])/L;if(Math.max(t,u)<-eps||Math.min(t,u)>1+eps)continue;spans.push({t,u,y:a[1],z:b[1]});}
 const ts=uniq([0,1,...spans.flatMap(v=>[v.t,v.u]).filter(t=>t>eps&&t<1-eps)]);
 const points=ts.map(t=>{const ys=spans.filter(v=>t>=Math.min(v.t,v.u)-eps&&t<=Math.max(v.t,v.u)+eps).map(v=>v.y+(t-v.t)/(v.u-v.t)*(v.z-v.y));if(!ys.length)throw Error('Roof edge sample missing');const y=Math.max(...ys);return {a:[A[0]+t*(B[0]-A[0]),y,A[1]+t*(B[1]-A[1])],b:[C[0]+t*(D[0]-C[0]),y,C[1]+t*(D[1]-C[1])]};});
 const low=v=>[v[0],v[1]-th,v[2]];for(let j=1;j<points.length;j++){const a=points[j-1],b=points[j],q=[a.a,b.a,b.b,a.b];result.roof.push([q[0],q[1],q[2]],[q[0],q[2],q[3]]);result.outline.push([a.b,b.b]);if(th>eps){result.fascia.push([a.b,b.b,low(b.b),low(a.b)]);result.soffit.push([low(q[0]),low(q[1]),low(q[2])],[low(q[0]),low(q[2]),low(q[3])]);}}
 }
 return result;
}

function eaves(o,p=profile(o),rr=envelope(o,p)){
 const a=o.architecture||{},d=Math.min(4,Math.max(0,Number(a.overhang)||0),o.w*.2,o.h*.2),th=Math.min(1.5,Math.max(0,Number(a.fasciaDepth??.5)||0)),X=o.w/2,Z=o.h/2,eps=1e-7;
 const result={roof:[],fascia:[],soffit:[],outline:[],perimeter:[],depth:d,thickness:th};
 if(d<eps&&!a.gutters)return result;
 const joined=wings(o).filter(w=>w.joinedRoof);if(d>=eps&&joined.length)return joinedEaves(o,p,rr,joined,d,th);
 const sides=[{axis:2,fixed:-Z,lo:-X,hi:X},{axis:0,fixed:X,lo:-Z,hi:Z},{axis:2,fixed:Z,lo:-X,hi:X},{axis:0,fixed:-X,lo:-Z,hi:Z}],edges=sides.map(()=>[]);
 function gradient(poly){for(let i=1;i<poly.length-1;i++){const A=poly[0],B=poly[i],C=poly[i+1],x=B[0]-A[0],z=B[2]-A[2],u=C[0]-A[0],v=C[2]-A[2],det=x*v-z*u;if(Math.abs(det)>eps)return [( (B[1]-A[1])*v-(C[1]-A[1])*z)/det,(x*(C[1]-A[1])-u*(B[1]-A[1]))/det];}return null;}
 for(const poly of rr.roof){const g=gradient(poly);if(!g)continue;for(let i=0;i<poly.length;i++){const A=poly[i],B=poly[(i+1)%poly.length];for(const [j,S] of sides.entries()){const t=S.axis===0?2:0;if(Math.abs(A[S.axis]-S.fixed)<eps&&Math.abs(B[S.axis]-S.fixed)<eps&&Math.abs(A[t]-B[t])>eps)edges[j].push({A,B,t,g});}}}
 const samples=sides.map((S,j)=>{const t=S.axis===0?2:0,ts=[S.lo,S.hi,...edges[j].flatMap(e=>[e.A[t],e.B[t]])].sort((a,b)=>a-b).filter((v,i,arr)=>!i||v-arr[i-1]>eps);return ts.map(v=>{const candidates=edges[j].filter(e=>v>=Math.min(e.A[t],e.B[t])-eps&&v<=Math.max(e.A[t],e.B[t])+eps).map(e=>({y:e.A[1]+(v-e.A[t])/(e.B[t]-e.A[t])*(e.B[1]-e.A[1]),g:e.g}));const y=candidates.length?Math.max(...candidates.map(c=>c.y)):p.eave,x=S.axis===0?S.fixed:v,z=S.axis===2?S.fixed:v,dx=Math.abs(Math.abs(x)-X)<eps?Math.sign(x)*d:0,dz=Math.abs(Math.abs(z)-Z)<eps?Math.sign(z)*d:0,top=candidates.filter(c=>Math.abs(c.y-y)<eps),outerY=top.length?top.reduce((n,c)=>n+c.y+c.g[0]*dx+c.g[1]*dz,0)/top.length:y;return {inner:[x,y,z],outer:[x+dx,outerY,z+dz]};});});
 // Average the two estimates at each corner so fascia and roof meet exactly.
 const corners=new Map();for(const row of samples)for(const v of [row[0],row.at(-1)]){const k=v.inner[0].toFixed(6)+'|'+v.inner[2].toFixed(6),list=corners.get(k)||[];list.push(v);corners.set(k,list);}
 for(const list of corners.values()){const y=list.reduce((n,v)=>n+v.inner[1],0)/list.length,oy=list.reduce((n,v)=>n+v.outer[1],0)/list.length;for(const v of list){v.inner[1]=y;v.outer[1]=oy;}}
 const lower=v=>[v[0],v[1]-th,v[2]];
 for(const [j,row] of samples.entries())for(let i=1;i<row.length;i++){const A=row[i-1],B=row[i],q=[A.inner,B.inner,B.outer,A.outer];result.perimeter.push({side:sides[j].axis===2?(j===0?'north':'south'):(j===1?'east':'west'),inner:[A.inner,B.inner],outer:[A.outer,B.outer]});if(d<eps)continue;result.roof.push([q[0],q[1],q[2]],[q[0],q[2],q[3]]);if(th>eps){result.fascia.push([A.outer,B.outer,lower(B.outer),lower(A.outer)]);result.soffit.push([lower(q[0]),lower(q[1]),lower(q[2])],[lower(q[0]),lower(q[2]),lower(q[3])]);}result.outline.push([A.outer,B.outer]);}
 return result;
}

function validDownspouts(a){return Array.isArray(a)&&a.length<=40&&a.every(v=>v&&typeof v==='object'&&Object.keys(v).length===2&&sides.includes(v.side)&&Number.isFinite(v.offset)&&Math.abs(v.offset)<=.5);}
function roofDrainage(o,p=profile(o),rr=envelope(o,p),e=eaves(o,p,rr)){
 const a=o.architecture||{},out={gutters:[],pipes:[],runs:[],spouts:[],length:0};
 if(!a.gutters)return out;
 const width=Math.min(.75,Math.max(.25,a.gutterWidth??.5)),depth=width*.65,pipe=Math.min(.5,Math.max(.17,width*.62)),norm={north:[0,0,-1],east:[1,0,0],south:[0,0,1],west:[-1,0,0]},add=(x,y)=>x.map((v,i)=>v+y[i]),mul=(v,k)=>v.map(x=>x*k);
 // Only near-horizontal perimeter edges receive a gutter; sloped gable rakes do not.
 for(const v of e.perimeter){const [A,B]=v.outer,[I,J]=v.inner,L=Math.hypot(B[0]-A[0],B[2]-A[2]),IL=Math.hypot(J[0]-I[0],J[2]-I[2]);if(L<1e-5||IL<1e-5||Math.abs(I[1]-J[1])>Math.max(1e-5,IL*.015))continue;
 const n=norm[v.side],bottom=Math.min(e.thickness||.5,.12),make=(P,t,y)=>add(add(P,mul(n,t)),[0,y-bottom,0]),q=[make(A,0,0),make(B,0,0),make(B,width,0),make(A,width,0)],b=q.map(v=>add(v,[0,-depth,0]));out.gutters.push(b,[q[0],q[1],b[1],b[0]],[q[3],q[2],b[2],b[3]]);
 const center=q.map(v=>v);out.runs.push({side:v.side,a:add(q[0],mul(n,width/2)),b:add(q[1],mul(n,width/2))});out.length+=L;
 }
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
 function tube(A,B){const d=B.map((v,i)=>v-A[i]);if(Math.hypot(...d)<1e-5)return;const u=mul(unit(cross(d,Math.abs(d[1])>Math.hypot(d[0],d[2])?[1,0,0]:[0,1,0])),pipe/2),v=mul(unit(cross(d,u)),pipe/2),ring=P=>[add(add(P,u),v),add(add(P,mul(u,-1)),v),add(add(P,mul(u,-1)),mul(v,-1)),add(add(P,u),mul(v,-1))],x=ring(A),y=ring(B);for(let i=0;i<4;i++)out.pipes.push([x[i],x[(i+1)%4],y[(i+1)%4],y[i]]);}
 for(const spec of a.downspouts||[]){const ns=spec.side==='north'||spec.side==='south',axis=ns?0:2,span=ns?o.w:o.h,requested=Math.max(-span/2+pipe,Math.min(span/2-pipe,spec.offset*span)),runs=out.runs.filter(v=>v.side===spec.side);let best=null;
 for(const run of runs){const lo=Math.min(run.a[axis],run.b[axis]),hi=Math.max(run.a[axis],run.b[axis]),t=Math.max(lo,Math.min(hi,requested)),distance=Math.abs(t-requested);if(!best||distance<best.distance)best={run,t,distance};}
 if(!best)continue;const {run,t}=best,k=(t-run.a[axis])/(run.b[axis]-run.a[axis]),start=run.a.map((v,i)=>v+(run.b[i]-v)*k);start[1]-=depth;const along=Math.max(-span/2+pipe,Math.min(span/2-pipe,t)),n=norm[spec.side],edge=ns?o.h/2:o.w/2,wall=ns?[along,Math.max(.35,start[1]-.8),n[2]*(edge+pipe*.6)]:[n[0]*(edge+pipe*.6),Math.max(.35,start[1]-.8),along],bottom=[wall[0],.15,wall[2]];if(start[1]<.6)continue;tube(start,wall);tube(wall,bottom);out.spouts.push({side:spec.side,requested:spec.offset,start,bottom});
 }
 return out;
}

const wingRoofs=['gable','hip','shed','flat'],wingFinishes=['match','brick','limestone','siding','verticalsiding','stucco'],wingRoofFinishes=['match','metal','greenmetal','charcoal','brown','terracotta'];
function validWings(a){return Array.isArray(a)&&a.length<=4&&new Set(a.map(v=>v?.side)).size===a.length&&a.every(v=>v&&typeof v==='object'&&Object.keys(v).every(k=>['side','offset','width','depth','height','roof','pitch','finish','roofFinish','windows','door','joinRoof'].includes(k))&&sides.includes(v.side)&&Number.isFinite(v.offset)&&Math.abs(v.offset)<=.5&&Number.isFinite(v.width)&&v.width>=2&&v.width<=100&&Number.isFinite(v.depth)&&v.depth>=2&&v.depth<=80&&Number.isFinite(v.height)&&v.height>=4&&v.height<=40&&wingRoofs.includes(v.roof)&&Number.isFinite(v.pitch)&&v.pitch>=0&&v.pitch<=12&&wingFinishes.includes(v.finish)&&wingRoofFinishes.includes(v.roofFinish)&&typeof v.windows==='boolean'&&typeof v.door==='boolean'&&(v.joinRoof===undefined||typeof v.joinRoof==='boolean'));}

// Opt-in gable intersections with a conventional long-axis hip roof.
// The wing eave matches the parent. Its ridge is limited so it meets the
// parent roof before the halfway line, avoiding unwanted opposite gables.
function joinInfo(o,p,v,width,u){
 const a=o.architecture||{},ns=v.side==='north'||v.side==='south',span=ns?o.w:o.h;
 if(!v.joinRoof||v.roof!=='gable'||!['hip','gable'].includes(p.roof)||p.rise<.01||a.gutters)return null;
 if(p.roof==='hip'&&(p.x&&o.w<o.h||!p.x&&o.h<o.w))return null;
 if(p.roof==='gable'&&(ns!==p.x||a.frontGables==='double'))return null;
 const slope=p.rise/((p.roof==='gable'?(p.x?o.h:o.w):Math.min(o.w,o.h))/2),rise=Math.min(width/2*v.pitch/12,p.rise*.95,slope*(span/2-Math.abs(u))*.95,p.eave*.9);
 return rise>.01?{rise,height:p.eave+rise,pitch:24*rise/width,center:u,width,side:v.side}:null;
}
function joinedHipEnvelope(o,p,original){
 const joins=wings(o).filter(w=>w.joinedRoof).map(w=>w.joinedRoof);if(!joins.length)return original;
 const X=o.w/2,Z=o.h/2,h=p.eave,s=p.rise/(p.roof==='gable'?(p.x?Z:X):Math.min(X,Z)),eps=1e-8,base=[[-X,-Z],[X,-Z],[X,Z],[-X,Z]],val=(f,v)=>f[0]*v[0]+f[1]*v[1]+f[2],sub=(a,b)=>a.map((v,i)=>v-b[i]),neg=a=>a.map(v=>-v);
 const area=a=>Math.abs(a.reduce((n,v,i)=>n+v[0]*a[(i+1)%a.length][1]-v[1]*a[(i+1)%a.length][0],0))/2,good=a=>a.length>=3&&area(a)>1e-7;
 function clip(poly,f){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],A=val(f,a),B=val(f,b);if(A>=-eps)out.push(a);if((A>eps&&B< -eps)||(A< -eps&&B>eps)){const t=A/(A-B);out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}}return out.filter((v,i)=>!i||Math.hypot(v[0]-out[i-1][0],v[1]-out[i-1][1])>eps);}
 const hip=p.roof==='gable'?(p.x?[[0,s,h+s*Z],[0,-s,h+s*Z]]:[[s,0,h+s*X],[-s,0,h+s*X]]):[[s,0,h+s*X],[-s,0,h+s*X],[0,s,h+s*Z],[0,-s,h+s*Z]];
 let cells=hip.map(f=>({f,poly:hip.reduce((a,g)=>g===f?a:clip(a,sub(g,f)),base)})).filter(c=>good(c.poly));
 for(const j of joins){const ns=j.side==='north'||j.side==='south',sign=j.side==='north'||j.side==='west'?-1:1,k=2*j.rise/j.width,top=h+j.rise,c=j.center,domain=ns?[0,sign,0]:[sign,0,0],planes=ns?[[k,0,top-k*c],[-k,0,top+k*c]]:[[0,k,top-k*c],[0,-k,top+k*c]],next=[];
 for(const cell of cells){let rem=clip(cell.poly,domain);const outside=clip(cell.poly,neg(domain));if(good(outside))next.push({f:cell.f,poly:outside});for(const f of planes){if(!good(rem))break;const d=sub(f,cell.f);if(d.every(v=>Math.abs(v)<eps))continue;const old=clip(rem,neg(d));if(good(old))next.push({f:cell.f,poly:old});rem=clip(rem,d);}
 if(good(rem))for(const f of planes){const poly=planes.reduce((a,g)=>g===f?a:clip(a,sub(g,f)),rem);if(good(poly))next.push({f,poly});}
 }cells=next;
 }
 return {roof:cells.map(c=>c.poly.map(v=>[v[0],val(c.f,v),v[1]])),walls:original.walls};
}
function wings(o){const a=o.architecture||{},p=profile(o),out=[];if(!validWings(a.wings||[]))return out;
 for(const v of a.wings||[]){const ns=v.side==='north'||v.side==='south',span=ns?o.w:o.h;if(span<2||p.eave<4.2)continue;const width=Math.min(span,v.width),u=Math.max(-(span-width)/2,Math.min((span-width)/2,v.offset*span)),w=ns?width:v.depth,h=ns?v.depth:width,x=ns?o.x+o.w/2+u-w/2:v.side==='west'?o.x-w:o.x+o.w,y=ns?v.side==='north'?o.y-h:o.y+o.h:o.y+o.h/2+u-h/2,opposite={north:'south',south:'north',east:'west',west:'east'}[v.side],joinedRoof=joinInfo(o,p,v,width,u),height=joinedRoof?joinedRoof.height:Math.min(v.height,p.eave-.15),openings={[opposite]:[]};
 // A lower, abutting roof volume, not a Boolean union or a structural connection.
 if(!v.door)openings[v.side]=v.windows?[-.25,.25].map(offset=>({kind:'window',offset,width:Math.min(3,width*.18),height:3,sill:2.5})):[];
 out.push({id:o.id+'-wing-'+v.side,type:'house',x,y,w,h,height,architecture:{roof:v.roof,ridge:ns?'z':'x',pitch:joinedRoof?joinedRoof.pitch:v.pitch,front:v.side,finish:v.finish==='match'?p.finish:v.finish,roofFinish:v.roofFinish==='match'?p.roofFinish:v.roofFinish,floorHeight:0,windows:v.windows,rearDoor:false,garage:false,porch:false,openings},wingSide:v.side,...(joinedRoof?{joinedRoof}:{})});
 }return out;
}
// Original concept vents, stored as fractions of the building footprint.
function validRoofVents(a){return Array.isArray(a)&&a.length<=32&&a.every(v=>v&&Object.keys(v).length===4&&['x','z','diameter','height'].every(k=>Number.isFinite(v[k]))&&Math.abs(v.x)<=.45&&Math.abs(v.z)<=.45&&v.diameter>=.25&&v.diameter<=3&&v.height>=.15&&v.height<=4);}
function roofY(rr,x,z){let best=null;for(const face of rr.roof)for(let i=1;i<face.length-1;i++){const [a,b,c]=[face[0],face[i],face[i+1]],ux=b[0]-a[0],uz=b[2]-a[2],vx=c[0]-a[0],vz=c[2]-a[2],d=ux*vz-uz*vx;if(Math.abs(d)<1e-9)continue;const dx=x-a[0],dz=z-a[2],u=(dx*vz-dz*vx)/d,v=(ux*dz-uz*dx)/d;if(u>=-1e-7&&v>=-1e-7&&u+v<=1+1e-7){const y=a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]);best=best===null?y:Math.max(best,y);}}return best;}
function roofVents(o,p=profile(o),rr=envelope(o,p)){const a=o.architecture?.roofVents||[];if(!validRoofVents(a))return [];return a.flatMap(v=>{const x=v.x*o.w,z=v.z*o.h,d=Math.min(v.diameter,2*(o.w/2-Math.abs(x)),2*(o.h/2-Math.abs(z)));if(d<.1)return [];const samples=[[0,0],...Array.from({length:12},(_,i)=>[d*.5*Math.cos(i*Math.PI/6),d*.5*Math.sin(i*Math.PI/6)])].map(([u,w])=>roofY(rr,x+u,z+w));if(samples.some(y=>y===null))return [];return [{x,z,diameter:d,bottom:Math.min(...samples)-.02,top:Math.max(...samples)+v.height}];});}
g.StudioHouseShape=Object.freeze({profile,envelope,validRoofVents,roofVents,wings,validWings,wingRoofs,wingFinishes,wingRoofFinishes,eaves,roofDrainage,validDownspouts,validOpenings,openings,openingKinds,sides});})(globalThis);
