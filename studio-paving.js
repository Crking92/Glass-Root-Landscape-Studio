/* Original procedural paving shared by plan, quantities and Three.js. Coordinates in feet. */
(function(g){
'use strict';
// Keep the original runningbond / herringbone / basketweave IDs for saved designs.
const brickPatterns=['runningbond','runningstackbond','herringbone','basketweave','singlebasketweave','boxbasketweave'];
const styles={fitted:'Fitted flagstone',loose:'Loose flagstone',stepping:'Natural stepping stones',mixed:'Mixed natural stone',runningbond:'Brick / pavers · running bond',runningstackbond:'Brick / pavers · running & stack bond',herringbone:'Brick / pavers · herringbone',basketweave:'Brick / pavers · double basketweave',singlebasketweave:'Brick / pavers · single basketweave',boxbasketweave:'Brick / pavers · box basketweave',stackbond:'Rectangular pavers · stack bond',largeslab:'Large square patio slabs',scoredconcrete:'Poured concrete · scored joints',stampedconcrete:'Stamped concrete · offset square pattern'};
const manufactured=k=>brickPatterns.includes(k)||['stackbond','largeslab','scoredconcrete','stampedconcrete'].includes(k),poured=k=>['scoredconcrete','stampedconcrete'].includes(k);
const palettes={gray:['#a5a7a4','#b1b1aa','#999c98','#b9bab3'],buff:['#c5ac87','#d1bb97','#bfa17e','#d8c4a5'],charcoal:['#626b6b','#737976','#555f61','#7d827e'],clay:['#a66c55','#b77d63','#985d4c','#be8a70'],blend:['#b5aa94','#a7a39a','#c1b39e','#aa8c75']};
const materialChoices=k=>manufactured(k)?Object.keys(palettes):['limestone','sandstone'];
const defaults=k=>manufactured(k)?{kind:k,material:brickPatterns.includes(k)?'clay':'gray',piece:k==='scoredconcrete'?5:k==='stampedconcrete'?2:k==='largeslab'?2:2/3,gap:poured(k)?.025:.0125,irregularity:0,angle:k==='herringbone'?45:0}:{kind:k,material:'limestone',piece:k==='stepping'?2.2:1.7,gap:k==='fitted'?.025:k==='stepping'?.65:k==='mixed'?.055:.10,irregularity:.65};
function changeKind(k,old){const a=defaults(k);if(materialChoices(k).includes(old?.material))a.material=old.material;return a;}
function valid(a){return a===undefined||!!a&&Object.hasOwn(styles,a.kind)&&materialChoices(a.kind).includes(a.material)&&Number.isFinite(a.piece)&&a.piece>=(manufactured(a.kind)?.25:.5)&&a.piece<=8&&Number.isFinite(a.gap)&&a.gap>=0&&a.gap<=(manufactured(a.kind)?Math.min(.25,a.piece*.2):3)&&Number.isFinite(a.irregularity)&&a.irregularity>=0&&a.irregularity<=1&&(a.angle===undefined||Number.isFinite(a.angle)&&Math.abs(a.angle)<=360);}
function outline(o,bedPoints){return o.type==='bed'?bedPoints(o):[[o.x,o.y],[o.x+o.w,o.y],[o.x+o.w,o.y+o.h],[o.x,o.y+o.h]];}
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
function area(p){return p.reduce((n,a,j)=>{const b=p[(j+1)%p.length];return n+a[0]*b[1]-b[0]*a[1];},0)/2;}
function inside(p,poly){let hit=false;for(let j=0;j<poly.length;j++){const a=poly[j],b=poly[(j+1)%poly.length];if(Math.abs(cross(a,b,p))<1e-6&&p[0]>=Math.min(a[0],b[0])-1e-6&&p[0]<=Math.max(a[0],b[0])+1e-6&&p[1]>=Math.min(a[1],b[1])-1e-6&&p[1]<=Math.max(a[1],b[1])+1e-6)return true;if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
function contained(p,poly){return p.every((a,j)=>{const b=p[(j+1)%p.length];return [0,.25,.5,.75].every(t=>inside([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],poly));});}
function clip(subject,cell){let p=subject,sgn=area(cell)<0?-1:1;for(let j=0;j<cell.length;j++){const a=cell[j],b=cell[(j+1)%cell.length],out=[];for(let k=0;k<p.length;k++){const u=p[k],v=p[(k+1)%p.length],du=sgn*cross(a,b,u),dv=sgn*cross(a,b,v);if(du>=-1e-8)out.push(u);if((du>=-1e-8)!==(dv>=-1e-8)){const t=du/(du-dv);out.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t]);}}p=out;if(p.length<3)return [];}return p.filter((a,j)=>Math.hypot(a[0]-p[(j+1)%p.length][0],a[1]-p[(j+1)%p.length][1])>1e-7);}
function convex(p){const s=Math.sign(area(p));return p.length>=3&&p.every((a,j)=>s*cross(a,p[(j+1)%p.length],p[(j+2)%p.length])>=-1e-6);}
// Offset a convex polygon inward by a measured distance from its original edges.
function inset(poly,d){if(d<=0)return poly;let p=poly,sgn=Math.sign(area(poly));for(let j=0;j<poly.length;j++){const a=poly[j],b=poly[(j+1)%poly.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<1e-8)continue;const out=[];for(let k=0;k<p.length;k++){const u=p[k],v=p[(k+1)%p.length],du=sgn*cross(a,b,u)/len-d,dv=sgn*cross(a,b,v)/len-d;if(du>=-1e-8)out.push(u);if((du>=-1e-8)!==(dv>=-1e-8)){const t=du/(du-dv);out.push([u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t]);}}p=out;if(p.length<3)return [];}return p;}
function triangulate(poly){const p=poly.filter((v,j)=>Math.hypot(v[0]-poly[(j+1)%poly.length][0],v[1]-poly[(j+1)%poly.length][1])>1e-7);if(area(p)<0)p.reverse();const ids=p.map((_,j)=>j),out=[];let tries=0;while(ids.length>3&&tries++<p.length*p.length){let found=false;for(let j=0;j<ids.length;j++){const a=p[ids[(j+ids.length-1)%ids.length]],b=p[ids[j]],c=p[ids[(j+1)%ids.length]],turn=cross(a,b,c);if(Math.abs(turn)<1e-8){ids.splice(j,1);found=true;break;}if(turn<0)continue;if(ids.some((k,n)=>n!==j&&n!==(j+ids.length-1)%ids.length&&n!==(j+1)%ids.length&&cross(a,b,p[k])>1e-8&&cross(b,c,p[k])>1e-8&&cross(c,a,p[k])>1e-8))continue;out.push([a,b,c]);ids.splice(j,1);found=true;break;}if(!found)return [];}if(ids.length===3)out.push(ids.map(k=>p[k]));return out;}
function regularPieces(o,points){const a=o.paving,t=(a.angle||0)*Math.PI/180,co=Math.cos(t),si=Math.sin(t),ox=Math.min(...points.map(p=>p[0])),oy=Math.min(...points.map(p=>p[1])),local=([x,y])=>[(x-ox)*co+(y-oy)*si,-(x-ox)*si+(y-oy)*co],world=([x,y])=>[ox+x*co-y*si,oy+x*si+y*co],poly=points.map(local),minX=Math.min(...poly.map(v=>v[0])),maxX=Math.max(...poly.map(v=>v[0])),minY=Math.min(...poly.map(v=>v[1])),maxY=Math.max(...poly.map(v=>v[1]));
const square=['largeslab','scoredconcrete','stampedconcrete'].includes(a.kind),ratio=square?1:.5,nom=a.piece,estimated=(maxX-minX+nom*4)*(maxY-minY+nom*4)/(nom*nom*ratio),L=nom*Math.max(1,Math.sqrt(estimated/2400)),W=L*ratio,gap=Math.min(a.gap,W*.25),out=[],colors=palettes[a.material],tris=convex(poly)?null:triangulate(poly);
function emit(x,y,w,h,i,j){const raw=[[x+gap/2,y+gap/2],[x+w-gap/2,y+gap/2],[x+w-gap/2,y+h-gap/2],[x+gap/2,y+h-gap/2]];if(x+w<minX||x>maxX||y+h<minY||y>maxY)return;let hash=Math.imul(i,73856093)^Math.imul(j,19349663);hash=Math.imul(hash^(hash>>>16),0x45d9f3b);const k=((hash^(hash>>>16))>>>0)%colors.length,col=poured(a.kind)?colors[1]:colors[k];let parts;if(contained(raw,poly)&&!poly.some((v,j)=>{const z=poly[(j+1)%poly.length];return raw.some((p,n)=>{const q=raw[(n+1)%4];return cross(p,q,v)*cross(p,q,z)<-1e-10&&cross(v,z,p)*cross(v,z,q)<-1e-10;});}))parts=[raw];else if(tris)parts=tris.map(p=>clip(p,raw));else parts=[clip(poly,raw)];for(const p of parts)if(p.length>=3&&Math.abs(area(p))>1e-6&&contained(p,poly))out.push({poly:(area(p)<0?p.slice().reverse():p).map(world),color:col,relief:false,paving:true});}
if(a.kind==='herringbone'){const u=L/2;for(let j=Math.floor(minY/u)-2;j<=Math.ceil(maxY/u)+1;j++)for(let i=Math.floor(minX/u)-2;i<=Math.ceil(maxX/u)+1;i++){const m=((i+j)%4+4)%4;if(m===0)emit(i*u,j*u,L,u,i,j);if(m===2)emit(i*u,j*u,u,L,i,j);}}
else if(a.kind==='basketweave'){for(let j=Math.floor(minY/L)-1;j<=Math.ceil(maxY/L);j++)for(let i=Math.floor(minX/L)-1;i<=Math.ceil(maxX/L);i++){if((i+j)%2===0){emit(i*L,j*L,L,W,i,j*2);emit(i*L,j*L+W,L,W,i,j*2+1);}else{emit(i*L,j*L,W,L,i*2,j);emit(i*L+W,j*L,W,L,i*2+1,j);}}}
else if(a.kind==='runningstackbond'||a.kind==='singlebasketweave'){
 // One horizontal brick and two upright bricks make each 2 by 3 half-brick module.
 // Alternating the horizontal course between columns creates the single weave.
 const rise=L+W;
 for(let j=Math.floor(minY/rise)-1;j<=Math.ceil(maxY/rise);j++)for(let i=Math.floor(minX/L)-1;i<=Math.ceil(maxX/L);i++){
  const x=i*L,y=j*rise,capFirst=a.kind==='runningstackbond'||i%2!==0,top=y+(capFirst?W:0);
  emit(x,y+(capFirst?0:L),L,W,i*3,j);
  emit(x,top,W,L,i*3+1,j);emit(x+W,top,W,L,i*3+2,j);
 }
}
else if(a.kind==='boxbasketweave'){
 // Eight full bricks: a rectangular frame around a central pair. Adjacent boxes
 // turn 90 degrees, keeping every piece 2:1 with no artificial square filler.
 const size=2*L;
 for(let j=Math.floor(minY/size)-1;j<=Math.ceil(maxY/size);j++)for(let i=Math.floor(minX/size)-1;i<=Math.ceil(maxX/size);i++){
  const x=i*size,y=j*size,turn=(i+j)%2!==0;
  const brick=(u,v,w,h,n)=>turn?emit(x+size-v-h,y+u,h,w,i*8+n,j):emit(x+u,y+v,w,h,i*8+n,j);
  brick(0,0,L,W,0);brick(L,0,L,W,1);
  brick(0,size-W,L,W,2);brick(L,size-W,L,W,3);
  brick(0,W,W,L,4);brick(size-W,W,W,L,5);
  brick(W,W,L,W,6);brick(W,L,L,W,7);
 }
}
else for(let j=Math.floor(minY/W)-1;j<=Math.ceil(maxY/W);j++){const shift=['runningbond','stampedconcrete'].includes(a.kind)&&j%2!==0?L/2:0;for(let i=Math.floor((minX-shift)/L)-1;i<=Math.ceil((maxX-shift)/L);i++)emit(i*L+shift,j*W,L,W,i,j);}
return out;}
function estimate(a,footprint){if(!manufactured(a.kind))return null;const ratio=['largeslab','scoredconcrete','stampedconcrete'].includes(a.kind)?1:.5;return poured(a.kind)?{volume:footprint*4/324}:{pieces:Math.ceil(footprint/(a.piece*a.piece*ratio)),order:Math.ceil(footprint/(a.piece*a.piece*ratio)*1.10-1e-9)};}
const cache=new Map();
function pieces(o,points){const a=o.paving,F=g.StudioFieldstone;if(!a||!valid(a)||!F||points.length<3)return [];const key=JSON.stringify([o.id,a,points,o.walkway]);if(cache.has(key))return cache.get(key);if(manufactured(a.kind)){const v=regularPieces(o,points);if(cache.size>=32)cache.delete(cache.keys().next().value);cache.set(key,v);return v;}
 let out=[],minX=Infinity,maxX=-Infinity,minY=Infinity,maxY=-Infinity;for(const [x,y] of points){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y);}const w=maxX-minX,h=maxY-minY,cx=(minX+maxX)/2,cy=(minY+maxY)/2;
 const color=F.palettes[a.material];const shrink=(p,k)=>{const x=p.reduce((s,v)=>s+v[0]/p.length,0),y=p.reduce((s,v)=>s+v[1]/p.length,0);return p.map(v=>[x+(v[0]-x)*k,y+(v[1]-y)*k]);};
 const push=(p,col,relief=false)=>{if(p.length>=3&&Math.abs(area(p))>.012&&contained(p,points))out.push({poly:area(p)<0?p.slice().reverse():p,color:col,relief,paving:true});};
 // Infer the paired centerline from the ordinary curved-path outline. Rectangles follow their long axis.
 if(a.kind==='stepping'){let line=[],widths=[];if(o.type==='path'){line=w>=h?[[minX,cy],[maxX,cy]]:[[cx,minY],[cx,maxY]];widths=[Math.min(w,h),Math.min(w,h)];}else if(o.walkway&&points.length%2===0){for(let j=0;j<points.length/2;j++){const u=points[j],v=points[points.length-1-j];line.push([(u[0]+v[0])/2,(u[1]+v[1])/2]);widths.push(Math.hypot(u[0]-v[0],u[1]-v[1]));}}
 if(line.length>=2&&line.every(p=>inside(p,points))){let seg=[],total=0;for(let j=1;j<line.length;j++){const u=line[j-1],v=line[j],len=Math.hypot(v[0]-u[0],v[1]-u[1]);if(len>1e-6){seg.push({u,v,len,start:total,j});total+=len;}}const n=Math.min(600,Math.max(1,Math.round(total/(a.piece+a.gap))));for(let k=0;k<n;k++){const dist=(k+.5)*total/n,e=seg.find(v=>dist<=v.start+v.len)||seg.at(-1);if(!e)continue;const t=(dist-e.start)/e.len,x=e.u[0]+(e.v[0]-e.u[0])*t,y=e.u[1]+(e.v[1]-e.u[1])*t,angle=Math.atan2(e.v[1]-e.u[1],e.v[0]-e.u[0]),jitter=Math.sin(k*7.31+1)*a.irregularity,wide=Math.min(widths[e.j-1],widths[e.j])*.76;let p=F.slabPoly(o.id+'-step-'+k,x,y,Math.min(a.piece,total/n*.88)*(1+jitter*.12),Math.min(wide,a.piece*1.18)*(1+jitter*.12),angle+jitter*.23);for(let j=0;j<4&&!contained(p,points);j++)p=shrink(p,.82);push(p,color[k%color.length],true);}}}
 if(!out.length&&w>0&&h>0){const nominal=a.piece+(a.kind==='stepping'?a.gap:0),cap=1000,tiles=F.cells(w,h,nominal,nominal,o.id+'-paving',0,a.material,cap);let tris=null;for(let j=0;j<tiles.length;j++){const tile=tiles[j],raw=tile.poly.map(([x,y])=>[x+cx,y+cy]);let p=contained(raw,points)?raw:clip(points,raw),parts=[];
 if(convex(p)&&contained(p,points))parts=[p];else if(p.length>=3){tris??=triangulate(points);const x0=Math.min(...raw.map(v=>v[0])),x1=Math.max(...raw.map(v=>v[0])),y0=Math.min(...raw.map(v=>v[1])),y1=Math.max(...raw.map(v=>v[1]));for(const tri of tris){if(tri.every(v=>v[0]<x0)||tri.every(v=>v[0]>x1)||tri.every(v=>v[1]<y0)||tri.every(v=>v[1]>y1))continue;const part=clip(tri,raw);if(convex(part)&&contained(part,points))parts.push(part);}}
 // Mixed size comes from the irregular fitted cells themselves, not shrinking each rock into an island.
 for(const part of parts){if(out.length>=1600)break;const variation=a.kind==='fitted'?1:1+a.irregularity*.18*Math.sin(j*3.13),gap=a.gap*variation;let rock=a.kind==='stepping'?shrink(part,Math.max(.28,.73-gap/Math.max(.5,a.piece))):inset(part,gap/2);
 // Retain useful narrow boundary fragments instead of erasing them entirely.
 if(a.kind!=='stepping'&&Math.abs(area(rock))<Math.abs(area(part))*.24&&gap<=a.piece*.20)rock=inset(part,gap*.20);
 push(rock,tile.color,a.kind!=='fitted');}
 }}
 if(cache.size>=32)cache.delete(cache.keys().next().value);cache.set(key,out);return out;
}
function draw(ctx,o,pts,project){for(const {poly,color} of pieces(o,pts)){ctx.beginPath();poly.forEach((v,j)=>{const p=project(v);j?ctx.lineTo(...p):ctx.moveTo(...p);});ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle='#817762';ctx.lineWidth=.65;ctx.stroke();}}
function quantities(objects,bedPoints){const m=new Map();for(const o of objects){if(!o.paving||!valid(o.paving))continue;const p=outline(o,bedPoints),a=o.paving,key=a.kind+':'+a.material,qty=a.kind==='stepping'?pieces(o,p).length:Math.abs(area(p)),old=m.get(key);m.set(key,{key,name:styles[a.kind]+' ('+a.material+')',qty:(old?.qty||0)+qty,unit:a.kind==='stepping'?'ea':'sq ft'});}return [...m.values()];}
g.StudioPaving={styles,brickPatterns,defaults,changeKind,materialChoices,manufactured,poured,estimate,valid,outline,pieces,draw,quantities,inside,area};
})(globalThis);
