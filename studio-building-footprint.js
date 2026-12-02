// Original custom building footprint geometry. Normalized [0,1] coordinates in the existing feet-based house bounds.
(function(g){'use strict';
function footprintAPI(){
 const eps=1e-8,cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),signed=p=>p.reduce((s,a,i)=>s+a[0]*p[(i+1)%p.length][1]-a[1]*p[(i+1)%p.length][0],0)/2;
 const on=(a,b,c)=>Math.abs(cross(a,b,c))<eps&&c[0]>=Math.min(a[0],b[0])-eps&&c[0]<=Math.max(a[0],b[0])+eps&&c[1]>=Math.min(a[1],b[1])-eps&&c[1]<=Math.max(a[1],b[1])+eps;
 function simple(p){if(!Array.isArray(p)||p.length<3||p.length>64||!p.every(a=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite))||Math.abs(signed(p))<eps)return false;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],prev=p[(i+p.length-1)%p.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])<eps||Math.abs(cross(prev,a,b))<eps&&!on(prev,b,a))return false;for(let j=i+2;j<p.length;j++){if(i===0&&j===p.length-1)continue;const c=p[j],d=p[(j+1)%p.length];if(on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)||cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0)return false;}}return true;}
 function valid(p){return simple(p)&&p.every(a=>a.every(v=>v>=0&&v<=1))&&[0,1].every(k=>Math.min(...p.map(a=>a[k]))===0&&Math.max(...p.map(a=>a[k]))===1);}
 function normalize(p){if(!simple(p))return null;const x=Math.min(...p.map(a=>a[0])),y=Math.min(...p.map(a=>a[1])),w=Math.max(...p.map(a=>a[0]))-x,h=Math.max(...p.map(a=>a[1]))-y;if(w<.1||h<.1||w>2000||h>2000)return null;const footprint=p.map(a=>[(a[0]-x)/w,(a[1]-y)/h]);return valid(footprint)?{x,y,w,h,footprint}:null;}
 const rectangle=()=>[[0,0],[1,0],[1,1],[0,1]],ring=o=>valid(o.architecture?.footprint)?o.architecture.footprint:rectangle(),plan=o=>ring(o).map(a=>[o.x+a[0]*o.w,o.y+a[1]*o.h]),local=o=>ring(o).map(a=>[(a[0]-.5)*o.w,(a[1]-.5)*o.h]);
 function triangles(input){if(!simple(input))return [];let p=input.slice();if(signed(p)<0)p.reverse();p=p.filter((a,i)=>Math.abs(cross(p[(i+p.length-1)%p.length],a,p[(i+1)%p.length]))>eps);const out=[];while(p.length>3){let found=false;for(let i=0;i<p.length;i++){const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];if(cross(a,b,c)<=eps||p.some(v=>v!==a&&v!==b&&v!==c&&cross(a,b,v)>=-eps&&cross(b,c,v)>=-eps&&cross(c,a,v)>=-eps))continue;out.push([a,b,c]);p.splice(i,1);found=true;break;}if(!found)return [];}if(p.length===3)out.push(p);return out;}
 function contains(p,v){let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[j],b=p[i];if(on(a,b,v))return true;if((a[1]>v[1])!==(b[1]>v[1])&&v[0]<(b[0]-a[0])*(v[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}

 // Roof bands partition the normalized footprint along one axis. Adjacent
 // sections share the same eave height, so no vertical gaps or roof overlaps.
 function validCross(v){return Array.isArray(v)&&v.length<=4&&v.every(s=>s&&typeof s==='object'&&!Array.isArray(s)&&Object.keys(s).length===4&&Number.isFinite(s.angle)&&s.angle>=0&&s.angle<180&&Number.isFinite(s.center)&&s.center>=0&&s.center<=1&&Number.isFinite(s.width)&&s.width>=.05&&s.width<=1&&Number.isFinite(s.pitch)&&s.pitch>=0&&s.pitch<=12&&s.center-s.width/2>=-eps&&s.center+s.width/2<=1+eps);}
 function validRoof(v){return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>['axis','bands','cross','hipPitch'].includes(k))&&(v.hipPitch===undefined||Number.isFinite(v.hipPitch)&&v.hipPitch>=0&&v.hipPitch<=12)&&(v.cross===undefined||validCross(v.cross))&&['x','z'].includes(v.axis)&&Array.isArray(v.bands)&&v.bands.length>=1&&v.bands.length<=8&&v.bands.every((b,i,a)=>b&&typeof b==='object'&&Object.keys(b).length===3&&['flat','gable'].includes(b.style)&&Number.isFinite(b.pitch)&&b.pitch>=0&&b.pitch<=12&&Number.isFinite(b.end)&&b.end-(i?a[i-1].end:0)>=.025-eps&&b.end<=1)&&v.bands.at(-1).end===1;}
 function roofProfile(o){const H=o.height,F=Math.min(Math.max(0,Number(o.architecture?.floorHeight)||0),H*.65),v=o.architecture?.customRoof,spec=validRoof(v)?v:{axis:'z',bands:[{style:'flat',pitch:0,end:1}]},axis=spec.axis==='x'?0:1,span=axis===0?o.w:o.h;let lo=0;const bands=spec.bands.map(b=>{const start=lo;lo=b.end;return {...b,start,mid:(start+b.end)/2,rise:b.style==='gable'?span*(b.end-start)*b.pitch/24:0};}),max=Math.max(...bands.map(b=>b.rise)),factor=max?Math.min(1,(H-F)*.48/max):1,eave=H-max*factor;
 const cells=bands.flatMap((b,i)=>b.rise>eps?[{lo:b.start,hi:b.mid,from:0,to:b.rise*factor,shade:1,band:i},{lo:b.mid,hi:b.end,from:b.rise*factor,to:0,shade:2,band:i}]:[{lo:b.start,hi:b.end,from:0,to:0,shade:0,band:i}]),t=p=>p[axis]/span+.5,at=(p,c)=>[p[0],eave+c.from+(c.to-c.from)*Math.max(0,Math.min(1,(t(p)-c.lo)/(c.hi-c.lo))),p[1]],height=p=>{const c=cells.find(c=>t(p)<=c.hi+eps)||cells.at(-1);return at(p,c)[1];};
 return {axis,span,eave,floor:F,cells,t,at,height,factor};
 }
 function mesh(o){if(validRoof(o.architecture?.customRoof)&&o.architecture.customRoof.hipPitch!==undefined)return crossMesh(o,hipProfile(o));if(validRoof(o.architecture?.customRoof)&&o.architecture.customRoof.cross?.some(s=>s.pitch>eps))return crossMesh(o);let p=local(o);if(signed(p)<0)p=p.slice().reverse();const H=o.height,R=roofProfile(o),F=R.floor,base=Math.max(F,Math.min(.4,H*.1)),at=(a,y)=>[a[0],y,a[1]],ts=triangles(p),walls=[],foundation=[],roof=[],facets=[],seams=[];
 function clip(poly,bound,sign){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],x=(R.t(a)-bound)*sign,y=(R.t(b)-bound)*sign;if(x>=-eps)out.push(a);if((x>eps&&y< -eps)||(x< -eps&&y>eps)){const f=x/(x-y);out.push(a.map((v,k)=>v+(b[k]-v)*f));}}return out;}
 for(const c of R.cells)for(const tri of ts){const q=clip(clip(tri,c.lo,1),c.hi,-1);if(q.length<3||Math.abs(signed(q))<eps)continue;const face=q.map(a=>R.at(a,c)).reverse();roof.push(face);facets.push({face,shade:c.shade,band:c.band});}
 // Only show real breaks in roof slope, not the triangulation edges.
 const breaks=R.cells.slice(0,-1).filter((c,i)=>Math.abs((c.to-c.from)/(c.hi-c.lo)-(R.cells[i+1].to-R.cells[i+1].from)/(R.cells[i+1].hi-R.cells[i+1].lo))>eps).map(c=>c.hi);
 for(const b of breaks)for(const tri of ts){const pts=[];for(let i=0;i<3;i++){const a=tri[i],q=tri[(i+1)%3],x=R.t(a)-b,y=R.t(q)-b;if(Math.abs(x)<eps)pts.push(a);if(x*y< -eps*eps)pts.push(a.map((v,k)=>v+(q[k]-v)*x/(x-y)));}const distinct=pts.filter((a,i)=>!pts.slice(0,i).some(v=>Math.hypot(a[0]-v[0],a[1]-v[1])<eps));if(distinct.length===2)seams.push(distinct.map(a=>at(a,R.height(a))));}
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],ta=R.t(a),tb=R.t(b),cuts=[0,1];if(Math.abs(tb-ta)>eps)for(const c of R.cells){const u=(c.hi-ta)/(tb-ta);if(u>eps&&u<1-eps)cuts.push(u);}cuts.sort((a,b)=>a-b);foundation.push([at(b,0),at(a,0),at(a,base),at(b,base)]);for(let j=1;j<cuts.length;j++){const u=cuts[j-1],v=cuts[j],A=a.map((x,k)=>x+(b[k]-x)*u),B=a.map((x,k)=>x+(b[k]-x)*v);walls.push([at(B,F),at(A,F),at(A,R.height(A)),at(B,R.height(B))]);}}
 return {roof,facets,seams,walls,foundation,eave:R.eave};
 }

 // Each crossing ridge is a continuous tent surface clipped to its projected
 // width. Overlay the highest roof plane, subdividing existing convex facets.
 // No rectangular roof patches or hidden overlapping faces are emitted.
 function crossProfile(o){
  const p=local(o),R=roofProfile(o),spec=o.architecture.customRoof,raw=R.cells.map(c=>({...c,from:c.from/R.factor,to:c.to/R.factor})),val=(f,v)=>f[0]*v[0]+f[1]*v[1]+f[2],neg=f=>f.map(x=>-x),sub=(a,b)=>a.map((x,i)=>x-b[i]);
  const strips=(spec.cross||[]).filter(s=>s.pitch>eps).map(s=>{const a=s.angle*Math.PI/180,n=[-Math.sin(a),Math.cos(a)],dot=v=>v[0]*n[0]+v[1]*n[1],lo=Math.min(...p.map(dot)),hi=Math.max(...p.map(dot)),span=hi-lo,mid=lo+s.center*span,w=s.width*span/2,k=s.pitch/12,L=mid-w,U=mid+w;return {n,L,U,mid,rise:w*k,planes:[[k*n[0],k*n[1],-k*L],[-k*n[0],-k*n[1],k*U]]};});
  const max=Math.max(0,...raw.map(c=>Math.max(c.from,c.to)),...strips.map(s=>s.rise)),factor=max?Math.min(1,(o.height-R.floor)*.48/max):1,eave=o.height-max*factor;
  function clip(poly,f){const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],A=val(f,a),B=val(f,b);if(A>=-eps)out.push(a);if(A>eps&&B< -eps||A< -eps&&B>eps){const t=A/(A-B);out.push(a.map((v,k)=>v+(b[k]-v)*t));}}return out.filter((v,i)=>!i||Math.hypot(v[0]-out[i-1][0],v[1]-out[i-1][1])>eps);}
  const good=q=>q.length>=3&&Math.abs(signed(q))>eps,ts=triangles(p);let facets=[];
  for(const c of raw){const k=(c.to-c.from)/(c.hi-c.lo),n=R.axis===0?[1/R.span,0]:[0,1/R.span],f=[k*n[0],k*n[1],c.from+k*(.5-c.lo)];for(const tri of ts){const q=clip(clip(tri,[...n,.5-c.lo]),[-n[0],-n[1],c.hi-.5]);if(good(q))facets.push({q,f,shade:c.shade,band:c.band});}}
  for(const [i,s] of strips.entries()){const [nx,nz]=s.n,left=[nx,nz,-s.L],right=[-nx,-nz,s.U],center=[nx,nz,-s.mid],next=[];
   for(const cell of facets){const push=(q,f=cell.f,shade=cell.shade,band=cell.band)=>{if(good(q))next.push({q,f,shade,band});};
    push(clip(cell.q,neg(left)));push(clip(cell.q,neg(right)));
    const inside=clip(clip(cell.q,left),right);
    for(const [j,domain] of [neg(center),center].entries()){const q=clip(inside,domain),f=s.planes[j],d=sub(f,cell.f);if(!good(q))continue;if(d.every(v=>Math.abs(v)<eps)){push(q);continue;}push(clip(q,neg(d)));push(clip(q,d),f,j+1,raw.length+i);}
   }facets=next;
  }
  const height=v=>{const t=R.t(v),c=raw.find(c=>t<=c.hi+eps)||raw.at(-1),b=c.from+(c.to-c.from)*Math.max(0,Math.min(1,(t-c.lo)/(c.hi-c.lo))),h=Math.max(b,...strips.map(s=>Math.max(0,Math.min(...s.planes.map(f=>val(f,v))))));return eave+h*factor;};
  return {facets,height,eave,floor:R.floor,factor};
 }

 // Convex outlines: exact lower envelope of inward edge planes.
 // Concave outlines: continuous piecewise-linear distance to finite wall
 // segments in an edge-aligned max norm. This is a concept hip, not a
 // straight-skeleton solution. Every boundary point has zero roof rise.
 function hipProfile(o){
  let p=local(o);if(signed(p)<0)p=p.slice().reverse();
  const pitch=o.architecture?.customRoof?.hipPitch||0,F=Math.min(Math.max(0,Number(o.architecture?.floorHeight)||0),o.height*.65),
  ts=triangles(p),convex=p.every((v,i)=>cross(p[(i+p.length-1)%p.length],v,p[(i+1)%p.length])>=-eps),
  val=(f,v)=>f[0]*v[0]+f[1]*v[1]+f[2],sub=(a,b)=>a.map((v,i)=>v-b[i]),neg=f=>f.map(v=>-v),zero=f=>f.every(v=>Math.abs(v)<eps);
  const edges=p.map((a,i)=>{const b=p[(i+1)%p.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/len,(b[1]-a[1])/len],n=[-u[1],u[0]],dot=(v,q)=>v[0]*q[0]+v[1]*q[1],f=[...n,-dot(n,a)];return convex?[f]:[f,neg(f),[-u[0],-u[1],dot(u,a)],[...u,-dot(u,b)]];});
  function clip(poly,f){if(zero(f))return poly;const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],A=val(f,a),B=val(f,b);if(A>=-eps)out.push(a);if(A>eps&&B< -eps||A< -eps&&B>eps){const t=A/(A-B);out.push(a.map((v,k)=>v+(b[k]-v)*t));}}const q=out.filter((v,i)=>!i||Math.hypot(v[0]-out[i-1][0],v[1]-out[i-1][1])>eps);if(q.length>1&&Math.hypot(q[0][0]-q.at(-1)[0],q[0][1]-q.at(-1)[1])<eps)q.pop();return q;}
  const good=q=>q.length>=3&&Math.abs(signed(q))>eps;
  const heightRaw=v=>Math.max(0,Math.min(...edges.map(fs=>Math.max(...fs.map(f=>val(f,v))))));
  const flat=(limited=false)=>({facets:ts.map(q=>({q,f:[0,0,0],shade:0,band:0})),height:()=>o.height,eave:o.height,floor:F,factor:1,limited,convex});
  if(pitch<=eps)return flat();
  let cells=ts.map(q=>({q,f:[0,0,Math.hypot(o.w,o.h)*2]}));
  for(const fs of edges){const next=[];for(const c of cells){let rem=c.q;const push=(q,f)=>{if(good(q))next.push({q,f});};
    // The old plane wins wherever at least one segment plane is above it.
    // Split these disjoint regions off before taking the segment maximum.
    for(const f of fs){const d=sub(f,c.f);if(zero(d))continue;push(clip(rem,d),c.f);rem=clip(rem,neg(d));if(!good(rem))break;}
    if(good(rem))for(const [i,f] of fs.entries()){let q=rem;for(const [j,b] of fs.entries()){if(i===j)continue;const d=sub(f,b);if(zero(d)){if(j<i){q=[];break;}continue;}q=clip(q,d);if(!good(q))break;}push(q,f);}
   }cells=next;if(cells.length>4500)return flat(true);
  }
  const max=Math.max(0,...cells.flatMap(c=>c.q.map(v=>val(c.f,v)))),slope=pitch/12,rise=max*slope,factor=rise?Math.min(1,(o.height-F)*.48/rise):1,eave=o.height-rise*factor;
  const facets=cells.map(c=>({q:c.q,f:c.f.map(v=>v*slope),shade:c.f[0]+c.f[1]<-eps?2:1,band:0}));
  return {facets,height:v=>eave+heightRaw(v)*slope*factor,eave,floor:F,factor,limited:false,convex};
 }

 function crossMesh(o,profile=null){
  let p=local(o);if(signed(p)<0)p=p.slice().reverse();const R=profile||crossProfile(o),F=R.floor,base=Math.max(F,Math.min(.4,o.height*.1)),at=(v,y=R.height(v))=>[v[0],y,v[1]],walls=[],foundation=[],seams=[],groups=new Map(),seen=new Set();
  // Match collinear boundary intervals of adjacent facets. A gradient change
  // is a ridge, valley or slope break; coplanar triangulation is invisible.
  for(const cell of R.facets)for(let i=0;i<cell.q.length;i++){const a=cell.q[i],b=cell.q[(i+1)%cell.q.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<eps)continue;let u=[dx/len,dz/len];if(u[0]<-eps||Math.abs(u[0])<eps&&u[1]<0)u=u.map(x=>-x);const n=[-u[1],u[0]],off=n[0]*a[0]+n[1]*a[1],dot=v=>u[0]*v[0]+u[1]*v[1],key=[...u,off].map(v=>Math.round(v*1e6)).join('|'),row=groups.get(key)||[];row.push({u,n,off,lo:Math.min(dot(a),dot(b)),hi:Math.max(dot(a),dot(b)),f:cell.f});groups.set(key,row);}
  for(const row of groups.values())for(let i=0;i<row.length;i++)for(let j=i+1;j<row.length;j++){const a=row[i],b=row[j],lo=Math.max(a.lo,b.lo),hi=Math.min(a.hi,b.hi);if(hi-lo<1e-6||Math.hypot(a.f[0]-b.f[0],a.f[1]-b.f[1])<1e-7)continue;const q=t=>[a.u[0]*t+a.n[0]*a.off,a.u[1]*t+a.n[1]*a.off],A=q(lo),B=q(hi),key=[...A,...B].map(v=>Math.round(v*1e6)).join('|');if(!seen.has(key)){seen.add(key);seams.push([at(A),at(B)]);}}
  const vertices=R.facets.flatMap(c=>c.q);
  for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz),cuts=[0,1];for(const v of vertices){const t=((v[0]-a[0])*dx+(v[1]-a[1])*dz)/(len*len);if(t>eps&&t<1-eps&&Math.abs(dx*(v[1]-a[1])-dz*(v[0]-a[0]))/len<1e-6)cuts.push(t);}cuts.sort((a,b)=>a-b);const uniq=cuts.filter((v,i)=>!i||v-cuts[i-1]>eps);foundation.push([at(b,0),at(a,0),at(a,base),at(b,base)]);for(let j=1;j<uniq.length;j++){const q=t=>[a[0]+dx*t,a[1]+dz*t],A=q(uniq[j-1]),B=q(uniq[j]);walls.push([at(B,F),at(A,F),at(A),at(B)]);}}
  const facets=R.facets.map(c=>({face:c.q.map(v=>at(v,R.eave+R.factor*(c.f[0]*v[0]+c.f[1]*v[1]+c.f[2]))).reverse(),shade:c.shade,band:c.band}));return {roof:facets.map(c=>c.face),facets,seams,walls,foundation,eave:R.eave};
 }


 // Wall indices follow the saved corner order, independent of mesh winding.
 const wallFinishes=['match','limestone','brick','siding','verticalsiding','stucco'],wallKinds=['window','doublewindow','door','doubledoor','glassdoor','garage'];
 const columnFinishes=['limestone','brick','wood','white','dark'],canopyFinishes=['metal','charcoal','brown','terracotta'];
 function validStructures(v){return Array.isArray(v)&&v.length<=12&&v.every(s=>s&&typeof s==='object'&&!Array.isArray(s)&&Object.keys(s).every(k=>['kind','center','width','depth','height','finish','posts','postFinish'].includes(k))&&['pilaster','canopy'].includes(s.kind)&&Number.isFinite(s.center)&&s.center>=0&&s.center<=1&&Number.isFinite(s.width)&&s.width>=.25&&s.width<=40&&Number.isFinite(s.depth)&&s.depth>=.1&&s.depth<=20&&Number.isFinite(s.height)&&s.height>=.5&&s.height<=30&&(s.kind==='pilaster'?columnFinishes.includes(s.finish)&&s.posts===undefined&&s.postFinish===undefined:canopyFinishes.includes(s.finish)&&[0,2,4].includes(s.posts)&&columnFinishes.includes(s.postFinish)));}
 function validWalls(v,p){return Array.isArray(v)&&valid(p)&&v.length<=p.length&&new Set(v.map(w=>w?.edge)).size===v.length&&v.every(w=>w&&typeof w==='object'&&Object.keys(w).every(k=>['edge','finish','openings','accent','structures'].includes(k))&&(w.structures===undefined||validStructures(w.structures))&&(w.accent===undefined||w.accent&&Object.keys(w.accent).length===2&&wallFinishes.slice(1).includes(w.accent.finish)&&Number.isFinite(w.accent.height)&&w.accent.height>=.25&&w.accent.height<=20)&&Number.isInteger(w.edge)&&w.edge>=0&&w.edge<p.length&&wallFinishes.includes(w.finish)&&Array.isArray(w.openings)&&w.openings.length<=24&&w.openings.every(a=>a&&typeof a==='object'&&Object.keys(a).every(k=>['kind','center','width','height','sill','surround','shutters'].includes(k))&&(a.surround===undefined||['none','white','stone','dark'].includes(a.surround))&&(a.shutters===undefined||['none','wood','dark'].includes(a.shutters))&&wallKinds.includes(a.kind)&&Number.isFinite(a.center)&&a.center>=0&&a.center<=1&&Number.isFinite(a.width)&&a.width>=.25&&a.width<=40&&Number.isFinite(a.height)&&a.height>=.25&&a.height<=30&&Number.isFinite(a.sill)&&a.sill>=0&&a.sill<=30));}
 function wallEdges(o){const p=local(o),sign=signed(p)>0?1:-1;return p.map((a,i)=>{const b=p[(i+1)%p.length],length=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/length,(b[1]-a[1])/length],n=[u[1]*sign,-u[0]*sign];return {edge:i,a,b,length,u,n};});}
 function wallDetails(o,m=mesh(o)){
  const edges=wallEdges(o),spec=validWalls(o.architecture?.customWalls,o.architecture?.footprint)?o.architecture.customWalls:[],floor=Math.min(Math.max(0,Number(o.architecture?.floorHeight)||0),o.height*.65),available=m.eave-floor,details=[];
  for(const e of edges){const w=spec.find(w=>w.edge===e.edge),finish=w?.finish||'match',panels=[],openings=[],skipped=[];const at=(t,y,d)=>[e.a[0]+e.u[0]*t+e.n[0]*d,y,e.a[1]+e.u[1]*t+e.n[1]*d],quad=(l,r,b,t,d)=>{const f=[at(l,b,d),at(r,b,d),at(r,t,d),at(l,t,d)];return signed(local(o))>0?f.slice().reverse():f;};
   if(w?.accent&&available>.1){const top=floor+Math.min(w.accent.height,available-.05);if(top>floor)panels.push({kind:'accent',finish:w.accent.finish,face:quad(0,e.length,floor,top,.008),index:-1});}
   for(const [i,s] of (w?.openings||[]).entries()){
    const margin=Math.min(.25,e.length*.03),width=Math.min(s.width,e.length-2*margin),height=Math.min(s.height,available-.1),window=s.kind.endsWith('window'),sill=window?Math.max(0,Math.min(s.sill,available-height-.1)):0;
    if(width<.25||height<.25){skipped.push({index:i,reason:'wall too small'});continue;}
    const center=Math.max(margin+width/2,Math.min(e.length-margin-width/2,s.center*e.length)),left=center-width/2,right=center+width/2,bottom=floor+sill,top=bottom+height;
    if(openings.some(v=>left<v.right+.04&&right>v.left-.04&&bottom<v.top+.04&&top>v.bottom-.04)){skipped.push({index:i,reason:'overlaps another opening'});continue;}
    const frame=Math.min(.14,width*.12,height*.12),glazed=window||s.kind==='glassdoor',put=(kind,l,r,b,t,d)=>{if(r-l>eps&&t-b>eps)panels.push({kind,face:quad(l,r,b,t,d),index:i});};
    put('trim',left,right,bottom,top,.025);put(glazed?'glass':'door',left+frame,right-frame,bottom+frame,top-frame,.045);
    if(window||s.kind==='doubledoor'||s.kind==='glassdoor')put('trim',center-frame*.28,center+frame*.28,bottom+frame,top-frame,.065);
    if(window){put('trim',left+frame,right-frame,(bottom+top)/2-frame*.28,(bottom+top)/2+frame*.28,.065);if(s.kind==='doublewindow')for(const x of [left+width*.25,left+width*.75])put('trim',x-frame*.28,x+frame*.28,bottom+frame,top-frame,.065);}
    if(s.kind==='garage')for(let j=1;j<4;j++)put('trim',left+frame,right-frame,bottom+height*j/4-.025,bottom+height*j/4+.025,.065);
    openings.push({index:i,kind:s.kind,left,right,bottom,top,center,width,height,adjusted:Math.abs(width-s.width)>eps||Math.abs(height-s.height)>eps||Math.abs(center-s.center*e.length)>eps||Math.abs(sill-s.sill)>eps,plan:[at(left,0,.05),at(right,0,.05)]});
   }
   // Decorative overlays fit actual, accepted openings only. Never obscure
   // neighbouring openings or spill past the wall / conservative shared eave.
   const decor=[];
   for(const v of openings){const s=w.openings[v.index],add=(kind,l,r,b,t,d)=>{if(r-l<.015||t-b<.015)return false;if(l<-.000001||r>e.length+.000001||b<floor-.000001||t>m.eave+.000001)return false;if(openings.some(q=>q!==v&&l<q.right+.025&&r>q.left-.025&&b<q.top+.025&&t>q.bottom-.025))return false;if(decor.some(q=>l<q.r-.001&&r>q.l+.001&&b<q.t-.001&&t>q.b+.001))return false;decor.push({l,r,b,t});panels.push({kind,face:quad(l,r,b,t,d),index:v.index});return true;};
    let omitted=0;const trim=s.surround&&s.surround!=='none',shut=s.kind.endsWith('window')&&s.shutters&&s.shutters!=='none',gap=trim?.20:.04;
    if(trim){const k={white:'surroundWhite',stone:'surroundStone',dark:'surroundDark'}[s.surround],t=Math.min(.18,v.width*.12,v.height*.12);for(const box of [[v.left-t,v.left,v.bottom,v.top],[v.right,v.right+t,v.bottom,v.top],[v.left-t,v.right+t,v.top,v.top+t],...(s.kind.endsWith('window')?[[v.left-t,v.right+t,v.bottom-t,v.bottom]]:[])])if(!add(k,...box,.075))omitted++;}
    if(shut){const k=s.shutters==='wood'?'shutterWood':'shutterDark',width=Math.min(v.width*.42,1.75);for(const box of [[v.left-gap-width,v.left-gap,v.bottom,v.top],[v.right+gap,v.right+gap+width,v.bottom,v.top]])if(!add(k,...box,.08))omitted++;}
    v.decorOmitted=omitted;
   }
   details.push({...e,finish,panels,openings,skipped});
  }
  return details;
 }
 function wallFaceEdge(o,f,edges=wallEdges(o)){const v=[(f[0][0]+f[1][0])/2,(f[0][2]+f[1][2])/2];return edges.find(e=>{const d=[v[0]-e.a[0],v[1]-e.a[1]],t=d[0]*e.u[0]+d[1]*e.u[1];return Math.abs(d[0]*e.n[0]+d[1]*e.n[1])<1e-6&&t>=-eps&&t<=e.length+eps;})?.edge??-1;}


 // Local wall coordinates: t follows the saved edge; d points outdoors.
 // Boxes have actual depth and outward-facing triangles in either winding.
 function wallStructures(o,m=mesh(o),details=wallDetails(o,m)){
  const ring=local(o),result=[],occupied=[],floor=Math.min(Math.max(0,Number(o.architecture?.floorHeight)||0),o.height*.65),spec=validWalls(o.architecture?.customWalls,o.architecture?.footprint)?o.architecture.customWalls:[];
  const orient=(a,b,c)=>cross(a,b,c),proper=(a,b,c,d)=>orient(a,b,c)*orient(a,b,d)<-eps&&orient(c,d,a)*orient(c,d,b)<-eps;
  const interior=(p,q)=>contains(p,q)&&!p.some((v,i)=>on(v,p[(i+1)%p.length],q));
  const intersect=(a,b)=>a.some(q=>interior(b,q))||b.some(q=>interior(a,q))||a.some((v,i)=>b.some((q,j)=>proper(v,a[(i+1)%a.length],q,b[(j+1)%b.length])))||interior(a,b.reduce((s,v)=>[s[0]+v[0]/b.length,s[1]+v[1]/b.length],[0,0]))||interior(b,a.reduce((s,v)=>[s[0]+v[0]/a.length,s[1]+v[1]/a.length],[0,0]));
  for(const e of details){const w=spec.find(v=>v.edge===e.edge),at=(t,y,d)=>[e.a[0]+e.u[0]*t+e.n[0]*d,y,e.a[1]+e.u[1]*t+e.n[1]*d],plan=(l,r,d0,d1)=>[at(l,0,d0),at(r,0,d0),at(r,0,d1),at(l,0,d1)].map(v=>[v[0],v[2]]);
   for(const [index,s] of (w?.structures||[]).entries()){
    const margin=Math.min(.1,e.length*.02),width=Math.min(s.width,e.length-2*margin),center=Math.max(margin+width/2,Math.min(e.length-margin-width/2,s.center*e.length)),l=center-width/2,r=center+width/2,depth=s.depth,top=Math.min(floor+s.height,m.eave-.08),parts=[],outline=plan(l,r,0,depth);
    const fail=reason=>result.push({edge:e.edge,index,kind:s.kind,reason,parts:[],plan:[]});
    if(width<.25||top-floor<.5){fail('wall too small');continue;}
    if(intersect(outline,ring)){fail('projects into building');continue;}
    if(occupied.some(p=>intersect(outline,p))){fail('overlaps another exterior structure');continue;}
    if(s.kind==='pilaster'&&e.openings.some(v=>l<v.right+.05&&r>v.left-.05&&top>v.bottom)){fail('covers an opening');continue;}
    const thickness=Math.min(.35,Math.max(.12,depth*.07)),roofTop=Math.min(top+thickness,m.eave),clear=top;
    if(s.kind==='canopy'&&(roofTop-clear<.05||e.openings.some(v=>l<v.right&&r>v.left&&clear<v.top+.08))){fail('canopy clearance conflicts with opening or eave');continue;}
    const postWidth=Math.min(.65,width/5,depth/3),postDepth=postWidth;
    if(s.kind==='canopy'&&s.posts&& (width<1.5||depth<.75)){fail('too small for support columns');continue;}
    const box=(a,b,y0,y1,d0,d1,finish,kind)=>{if(b-a<eps||y1-y0<eps||d1-d0<eps)return;const vs=[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1),at(a,y1,d0),at(b,y1,d0),at(b,y1,d1),at(a,y1,d1)],mid=vs.reduce((q,v)=>q.map((x,k)=>x+v[k]/8),[0,0,0]);const faces=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]].map(ids=>{const f=ids.map(i=>vs[i]),u=f[1].map((x,k)=>x-f[0][k]),v=f[2].map((x,k)=>x-f[0][k]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],c=f.reduce((q,v)=>q.map((x,k)=>x+v[k]/4),[0,0,0]);return n.reduce((q,x,k)=>q+x*(c[k]-mid[k]),0)>0?f:f.reverse();});parts.push({finish,kind,faces,plan:plan(a,b,d0,d1)});};
    if(s.kind==='pilaster'){box(l,r,0,top,0,depth,s.finish,'pilaster');}
    else {box(l,r,clear,roofTop,0,depth,s.finish,'roof');if(s.posts){const positions=s.posts===4?[l+postWidth/2,l+width/3,l+width*2/3,r-postWidth/2]:[l+postWidth/2,r-postWidth/2];for(const t of positions)box(t-postWidth/2,t+postWidth/2,0,clear,depth-postDepth,depth,s.postFinish,'column');}}
    occupied.push(outline);result.push({edge:e.edge,index,kind:s.kind,parts,plan:outline,adjusted:Math.abs(width-s.width)>eps||Math.abs(center-s.center*e.length)>eps||Math.abs(top-floor-s.height)>eps,width,height:top-floor,depth});
   }
  }return result;
 }


 // A joined polygonal roof apron. It does not change the canonical wall
 // footprint or regenerate the main roof; its pitch is separately editable.
 const trimFinishes=['white','dark','wood','match'];
 function validEaves(v){return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>['depth','pitch','fasciaDepth','fasciaFinish','soffit'].includes(k))&&Number.isFinite(v.depth)&&v.depth>=0&&v.depth<=4&&Number.isFinite(v.pitch)&&v.pitch>=0&&v.pitch<=12&&(v.fasciaDepth===undefined||Number.isFinite(v.fasciaDepth)&&v.fasciaDepth>=0&&v.fasciaDepth<=1.5)&&(v.fasciaFinish===undefined||trimFinishes.includes(v.fasciaFinish))&&(v.soffit===undefined||['none',...trimFinishes].includes(v.soffit));}
 function customEaves(o,m=mesh(o),structures=null){
  const spec=o.architecture?.customEaves,empty=(reason='',depth=0)=>({depth,requested:spec?.depth||0,reason,roof:[],outline:[],strips:[],edges:[],edgeRefs:[],fascia:[],soffit:[],trimDepth:0,area:0});if(!validEaves(spec)||spec.depth<eps)return empty();
  let p=local(o);if(signed(p)<0)p=p.slice().reverse();const n=p.length;
  const vec=(a,b)=>[b[0]-a[0],b[1]-a[1]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],det=(a,b)=>a[0]*b[1]-a[1]*b[0],unit=v=>{const l=Math.hypot(...v);return v.map(x=>x/l);},lerp=(a,b,t)=>a.map((x,k)=>x+(b[k]-x)*t),outside=(q,v)=>!contains(q,v)||q.some((a,i)=>on(a,q[(i+1)%q.length],v)),proper=(a,b,c,d)=>cross(a,b,c)*cross(a,b,d)<-eps&&cross(c,d,a)*cross(c,d,b)<-eps;
  const overlap=(a,b)=>a.some(v=>!outside(b,v))||b.some(v=>!outside(a,v))||a.some((v,i)=>b.some((q,j)=>proper(v,a[(i+1)%a.length],q,b[(j+1)%b.length])))||!outside(a,b.reduce((s,v)=>[s[0]+v[0]/b.length,s[1]+v[1]/b.length],[0,0]))||!outside(b,a.reduce((s,v)=>[s[0]+v[0]/a.length,s[1]+v[1]/a.length],[0,0]));
  const normals=p.map((a,i)=>{const u=unit(vec(a,p[(i+1)%n]));return [u[1],-u[0]];});
  const candidate=d=>{const q=p.map((a,i)=>{const A=normals[(i+n-1)%n],B=normals[i],den=1+dot(A,B);if(den<.125)return null;return a.map((v,k)=>v+d*(A[k]+B[k])/den);});if(q.some(v=>!v)||!simple(q)||signed(q)<=signed(p)+eps||!p.every(v=>contains(q,v)))return null;
   const strips=p.map((a,i)=>[a,p[(i+1)%n],q[(i+1)%n],q[i]]);if(strips.some(s=>!simple(s)||!s.every(v=>outside(p,v))||overlap(s,p)))return null;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(overlap(strips[i],strips[j]))return null;
   if(Math.abs(strips.reduce((s,v)=>s+Math.abs(signed(v)),0)-(signed(q)-signed(p)))>Math.max(1e-5,Math.abs(signed(q))*1e-8))return null;
   return {q,strips};
  };
  let depth=spec.depth,C=null;for(let i=0;i<12&&depth>=.025;i++,depth/=2){C=candidate(depth);if(C)break;}if(!C)return empty('outline too tight or acute for a joined overhang');
  const drop=Math.min(depth*spec.pitch/12,Math.max(0,m.eave-.1)),roof=[],edges=[],edgeRefs=[],heightAt=(a,b,t)=>{const v=lerp(a,b,t);let result=-Infinity;for(const f of m.walls){const A=[f[2][0],f[2][2]],B=[f[3][0],f[3][2]];if(on(A,B,v)){const d=vec(A,B),u=dot(vec(A,v),d)/Math.max(eps,dot(d,d));result=Math.max(result,f[2][1]+(f[3][1]-f[2][1])*u);}}return Number.isFinite(result)?result:m.eave;};
  for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n],A=C.q[i],B=C.q[(i+1)%n],v=vec(a,b),vv=dot(v,v),cuts=[0,1];for(const f of m.walls)for(const w of f.slice(2)){const q=[w[0],w[2]],t=dot(vec(a,q),v)/vv;if(t>eps&&t<1-eps&&on(a,b,q))cuts.push(t);}cuts.sort((a,b)=>a-b);const ts=cuts.filter((v,i)=>!i||v-cuts[i-1]>eps),at=(q,h)=>[q[0],h,q[1]];
   for(let j=1;j<ts.length;j++){const s=ts[j-1],t=ts[j],h0=heightAt(a,b,s),h1=heightAt(a,b,t),a0=at(lerp(a,b,s),h0),a1=at(lerp(a,b,t),h1),b0=at(lerp(A,B,s),h0-drop),b1=at(lerp(A,B,t),h1-drop),f=[a0,a1,b1,b0];
    // Both triangles have upward normals. Triangulation also handles
    // noncoplanar rake transitions at sloped gable ends.
    for(let tri of [[f[0],f[1],f[2]],[f[0],f[2],f[3]]]){if(signed(tri.map(v=>[v[0],v[2]]))>0)tri=tri.reverse();roof.push(tri);}edges.push([b0,b1]);const reversed=signed(local(o))<0;edgeRefs.push({edge:reversed?(n-2-i+n)%n:i,start:reversed?1-s:s,end:reversed?1-t:t});
   }
  }
  const fasciaRequested=spec.fasciaDepth||0,soffitFinish=spec.soffit||'none',minY=Math.min(...roof.flat().map(v=>v[1])),trimDepth=Math.min(Math.max(fasciaRequested,soffitFinish!=='none'?.08:0),Math.max(0,minY-.05)),lower=v=>[v[0],v[1]-trimDepth,v[2]],fascia=trimDepth>eps?edges.map(([a,b])=>[a,b,lower(b),lower(a)]):[],soffit=trimDepth>eps&&soffitFinish!=='none'?roof.map(f=>f.map(lower).reverse()):[];
  const st=structures||wallStructures(o,m);for(const s of st){if(s.reason)continue;for(const part of s.parts){if(!part.plan.length)continue;const ymax=Math.max(...part.faces.flat().map(v=>v[1])),ymin=Math.min(...part.faces.flat().map(v=>v[1]));for(const f of roof){const q=f.map(v=>[v[0],v[2]]),lo=Math.min(...f.map(v=>v[1])),hi=Math.max(...f.map(v=>v[1]));if(ymax>=lo-trimDepth-.06&&ymin<=hi+.06&&overlap(q,part.plan))return empty('overhang conflicts with an exterior feature');}}}
  return {depth,requested:spec.depth,reason:depth<spec.depth-eps?'projection reduced to fit outline':'',roof,outline:C.q,strips:C.strips,edges,edgeRefs,fascia,soffit,trimDepth,fasciaFinish:spec.fasciaFinish||'white',soffitFinish,area:C.strips.reduce((s,v)=>s+Math.abs(signed(v)),0),drop};
 }


 // Custom drainage is an illustrative perimeter system, not a hydraulic model.
 const gutterFinishes=['white','charcoal','metal'];
 function validDrainage(v,p){return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>['enabled','width','finish','style','spouts','rain','efficiency'].includes(k))&&typeof v.enabled==='boolean'&&Number.isFinite(v.width)&&v.width>=.25&&v.width<=.75&&gutterFinishes.includes(v.finish)&&['box','halfround'].includes(v.style)&&Array.isArray(v.spouts)&&v.spouts.length<=40&&valid(p)&&v.spouts.every(s=>s&&Object.keys(s).length===2&&Number.isInteger(s.edge)&&s.edge>=0&&s.edge<p.length&&Number.isFinite(s.center)&&s.center>=0&&s.center<=1)&&(v.rain===undefined||Number.isFinite(v.rain)&&v.rain>=0&&v.rain<=100)&&(v.efficiency===undefined||Number.isFinite(v.efficiency)&&v.efficiency>=0&&v.efficiency<=1);}
 function catchment(o,apron=customEaves(o)){const s=o.architecture?.customDrainage||{},area=Math.abs(signed(local(o)))+apron.area,rain=s.rain??1,efficiency=s.efficiency??.85;return {area,rain,efficiency,gallons:area*rain*144/231*efficiency};}
 function customDrainage(o,m=mesh(o),apron=customEaves(o,m)){
  const spec=o.architecture?.customDrainage,empty={runs:[],spouts:[],faces:[],length:0,catchment:catchment(o,apron)};
  if(!validDrainage(spec,o.architecture?.footprint)||!spec.enabled)return empty;
  const es=wallEdges(o),details=wallDetails(o,m),structures=wallStructures(o,m,details),runs=[],spouts=[],faces=[],width=spec.width;
  const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),dist=(a,b)=>Math.hypot(b[0]-a[0],b[2]-a[2]),at=(a,n,d,y=0)=>[a[0]+n[0]*d,a[1]+y,a[2]+n[1]*d],ring=local(o);
  const source=apron.depth?apron.edges.map((pair,i)=>({pair,...apron.edgeRefs[i]})):m.walls.map(f=>{const edge=wallFaceEdge(o,f,es),e=es[edge];if(!e)return null;const pair=[f[2],f[3]],t=v=>((v[0]-e.a[0])*e.u[0]+(v[2]-e.a[1])*e.u[1])/e.length;return {pair,edge,start:t(pair[0]),end:t(pair[1])};}).filter(Boolean);
  for(const s of source){const [a,b]=s.pair,e=es[s.edge],length=dist(a,b);if(length<width*1.1||Math.abs(a[1]-b[1])>length*.035||Math.min(a[1],b[1])<width+.1)continue;
   const inset=Math.min(.49,width*.55/length),A=lerp(a,b,inset),B=lerp(a,b,1-inset),start=s.start+(s.end-s.start)*inset,end=s.start+(s.end-s.start)*(1-inset),y=-.035;
   const profile=spec.style==='box'?[[0,0],[0,-width*.65],[width,-width*.65],[width,0]]:[[0,0],[width*.067,-width*.25],[width*.25,-width*.433],[width*.5,-width*.5],[width*.75,-width*.433],[width*.933,-width*.25],[width,0]],q=profile.map(([d,h])=>[d,h+y]);
   const ff=[];for(let i=1;i<q.length;i++){const [d0,h0]=q[i-1],[d1,h1]=q[i],f=[at(A,e.n,d0,h0),at(B,e.n,d0,h0),at(B,e.n,d1,h1),at(A,e.n,d1,h1)];ff.push(f,f.slice().reverse());} // thin double-sided open channel
   const run={edge:s.edge,start,end,a:A,b:B,length:dist(A,B),faces:ff,plan:[at(A,e.n,width*.5),at(B,e.n,width*.5)]};runs.push(run);faces.push(...ff);
  }
  const pipe=(a,b,size)=>{const d=b.map((v,i)=>v-a[i]),len=Math.hypot(...d);if(len<eps)return [];const u=d.map(v=>v/len),ref=Math.abs(u[1])>.9?[1,0,0]:[0,1,0],cross3=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],v=cross3(u,ref),vl=Math.hypot(...v),n=v.map(x=>x/vl),w=cross3(u,n),pts=p=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>p.map((z,k)=>z+size/2*(n[k]*x+w[k]*y))),A=pts(a),B=pts(b),mid=lerp(a,b,.5),all=[A,B,...A.map((v,i)=>[v,A[(i+1)%4],B[(i+1)%4],B[i]])];return all.map(f=>{const N=cross3(f[1].map((v,k)=>v-f[0][k]),f[2].map((v,k)=>v-f[0][k])),c=f.reduce((s,v)=>s.map((x,k)=>x+v[k]/4),[0,0,0]);return N.reduce((s,v,k)=>s+v*(c[k]-mid[k]),0)>0?f:f.slice().reverse();});};
  for(const [index,s] of spec.spouts.entries()){const e=es[s.edge],run=runs.find(v=>v.edge===s.edge&&s.center>=Math.min(v.start,v.end)-eps&&s.center<=Math.max(v.start,v.end)+eps),fail=reason=>spouts.push({index,edge:s.edge,reason,faces:[],path:[]});if(!run){fail('no eligible gutter at this position');continue;}const t=(s.center-run.start)/(run.end-run.start),start=at(lerp(run.a,run.b,t),e.n,width*.5,-width*.6),size=Math.min(.27,width*.55),l=s.center*e.length,wall=[e.a[0]+e.u[0]*l,0,e.a[1]+e.u[1]*l],offset=size*.75+.04,top=start[1]-Math.min(.6,Math.max(.18,start[1]*.12)),baseY=.16;
   if(top<.65){fail('insufficient height');continue;}
   if(details[s.edge].openings.some(v=>l+size/2+.1>v.left&&l-size/2-.1<v.right)){fail('crosses an opening');continue;}
   if(spouts.some(v=>!v.reason&&v.edge===s.edge&&Math.abs(v.center-s.center)*e.length<size+.1)){fail('overlaps another downspout');continue;}
   const q=at([wall[0],top,wall[2]],e.n,offset),bottom=at([wall[0],baseY,wall[2]],e.n,offset),out=at(bottom,e.n,.55,-.06),path=[start,q,bottom,out];
   const blocked=path.slice(1).some((b,i)=>{const a=path[i];for(let j=0;j<=24;j++){const v=lerp(a,b,j/24),p=[v[0],v[2]];if(contains(ring,p))return true;for(const s of structures)for(const part of s.parts){const ys=part.faces.flat().map(v=>v[1]);if(v[1]>=Math.min(...ys)-size&&v[1]<=Math.max(...ys)+size&&contains(part.plan,p))return true;}}return false;});if(blocked){fail('conflicts with building or exterior feature');continue;}
   const ff=path.slice(1).flatMap((b,i)=>pipe(path[i],b,size));faces.push(...ff);spouts.push({index,edge:s.edge,center:s.center,path,faces:ff,outlet:out});
  }
  return {runs,spouts,faces,length:runs.reduce((s,r)=>s+r.length,0),catchment:empty.catchment,finish:spec.finish};
 }


 const accessoryKinds=['chimney','vent','skylight'],accessoryFinishes=['limestone','brick','metal','charcoal','white'];
 function validAccessories(v){return Array.isArray(v)&&v.length<=24&&v.every(a=>a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).length===8&&accessoryKinds.includes(a.kind)&&accessoryFinishes.includes(a.finish)&&Number.isFinite(a.x)&&a.x>=0&&a.x<=1&&Number.isFinite(a.z)&&a.z>=0&&a.z<=1&&Number.isFinite(a.width)&&a.width>=.25&&a.width<=12&&Number.isFinite(a.depth)&&a.depth>=.25&&a.depth<=12&&Number.isFinite(a.height)&&a.height>=.1&&a.height<=12&&Number.isFinite(a.angle)&&a.angle>=0&&a.angle<360);}
 function roofAccessories(o,m=mesh(o)){
  const specs=validAccessories(o.architecture?.roofAccessories)?o.architecture.roofAccessories:[],ring=local(o),accepted=[],out=[];
  const sub=(a,b)=>a.map((v,k)=>v-b[k]),cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,k)=>s+v*b[k],0),mean=p=>p.reduce((s,v)=>s.map((x,k)=>x+v[k]/p.length),p[0].map(()=>0)),proper=(a,b,c,d)=>cross(a,b,c)*cross(a,b,d)<-eps&&cross(c,d,a)*cross(c,d,b)<-eps;
  const overlaps=(a,b)=>a.some(v=>contains(b,v))||b.some(v=>contains(a,v))||a.some((v,i)=>b.some((q,j)=>proper(v,a[(i+1)%a.length],q,b[(j+1)%b.length])));
  const planes=m.roof.map(f=>{const n=cross3(sub(f[1],f[0]),sub(f[2],f[0]));return Math.abs(n[1])<eps?null:{p:f.map(v=>[v[0],v[2]]),a:-n[0]/n[1],b:-n[2]/n[1],c:dot(n,f[0])/n[1]};}).filter(Boolean);
  const roofY=p=>{const q=planes.filter(f=>contains(f.p,p));return q.length?Math.max(...q.map(f=>f.a*p[0]+f.b*p[1]+f.c)):NaN;};
  for(const [index,s] of specs.entries()){const cx=(s.x-.5)*o.w,cz=(s.z-.5)*o.h,t=s.angle*Math.PI/180,c=Math.cos(t),sn=Math.sin(t),rect=(w,d)=>[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([x,z])=>[cx+x*c-z*sn,cz+x*sn+z*c]),p=rect(s.width,s.depth),cap=rect(s.width*1.08,s.depth*1.08),fail=reason=>out.push({index,kind:s.kind,reason,parts:[],plan:[]});
   const border=s.kind==='skylight'?p:cap;
   if(!border.every(v=>contains(ring,v)&&!ring.some((a,i)=>on(a,ring[(i+1)%ring.length],v)))||border.some((a,i)=>ring.some((b,j)=>proper(a,border[(i+1)%border.length],b,ring[(j+1)%ring.length])))||ring.some(v=>contains(border,v))){fail('outside roof footprint');continue;}
   if(accepted.some(v=>overlaps(v,border))){fail('overlaps another roof accessory');continue;}
   const samples=[...p,mean(p),...p.map((v,i)=>mean([v,p[(i+1)%4]]))],ys=samples.map(roofY);if(ys.some(v=>!Number.isFinite(v))){fail('roof surface unavailable');continue;}
   const parts=[],point=(v,y)=>[v[0],y,v[1]],box=(plan,low,high,finish)=>{const A=plan.map(v=>point(v,typeof low==='function'?low(v):low)),B=plan.map(v=>point(v,typeof high==='function'?high(v):high)),mid=mean([...A,...B]),faces=[A,B,...A.map((v,i)=>[v,A[(i+1)%4],B[(i+1)%4],B[i]])].map(f=>{const n=cross3(sub(f[1],f[0]),sub(f[2],f[0]));return dot(n,sub(mean(f),mid))>0?f:f.slice().reverse();});parts.push({finish,faces});};
   if(s.kind==='skylight'){const center=mean(p),f=planes.find(f=>contains(f.p,center));if(!f){fail('roof plane unavailable');continue;}const y=v=>f.a*v[0]+f.b*v[1]+f.c;
    // All intersecting facets must share this plane, including small facets
    // inside the frame; sampling alone could miss a ridge.
    if(planes.some(q=>overlaps(q.p,p)&&(Math.abs(q.a-f.a)>1e-6||Math.abs(q.b-f.b)>1e-6||Math.abs(q.c-f.c)>1e-5))){fail('skylight crosses roof slope break');continue;}
    const h=Math.min(s.height,.5),glassPlan=rect(s.width*.84,s.depth*.84);box(p,v=>y(v)+.015,v=>y(v)+h,s.finish);box(glassPlan,v=>y(v)+h,v=>y(v)+h+.025,'glass');
   }else{const top=Math.max(...ys)+s.height,low=Math.min(...ys)-.03;box(p,low,top,s.finish);box(cap,top,top+Math.min(.18,s.height*.25),'charcoal');}
   accepted.push(border);out.push({index,kind:s.kind,parts,plan:border,top:Math.max(...parts.flatMap(a=>a.faces.flat().map(v=>v[1])))});
  }return out;
 }

 return Object.freeze({valid,normalize,rectangle,plan,local,triangles,contains,mesh,validRoof,validCross,roofProfile,crossProfile,hipProfile,validWalls,wallFinishes,wallKinds,wallEdges,wallDetails,wallFaceEdge,wallStructures,validStructures,columnFinishes,canopyFinishes,validEaves,customEaves,trimFinishes,validDrainage,customDrainage,catchment,gutterFinishes,validAccessories,roofAccessories,accessoryKinds,accessoryFinishes,area:p=>Math.abs(signed(p))});
}
g.StudioBuildingFootprint=footprintAPI();})(globalThis);
