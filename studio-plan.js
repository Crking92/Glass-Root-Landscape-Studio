/* Original lightweight plan-view artwork. No geometry, model or editor mutations. */
(function(){
'use strict';
const sprites=new Map(),tiles=new Map(),shadowTiles=new Map(),patterns=new WeakMap(),LIMIT=192,SIZE=192,TAU=Math.PI*2,GOLD=Math.PI*(3-Math.sqrt(5));
const make=(n)=>{const c=document.createElement('canvas');c.width=c.height=n;return c;};
function hash(s){let n=2166136261;for(const ch of String(s))n=Math.imul(n^ch.charCodeAt(0),16777619);return n>>>0;}
function rng(seed){let a=seed>>>0;return ()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296;};}
function tint(hex,t){const n=parseInt(hex.slice(1),16),v=[n>>16&255,n>>8&255,n&255].map(x=>Math.round(Math.max(0,Math.min(255,t>0?x+(255-x)*t:x*(1+t)))));return 'rgb('+v.join(',')+')';}
function path(c,pts){c.beginPath();for(let i=0;i<pts.length;i++)i?c.lineTo(...pts[i]):c.moveTo(...pts[i]);c.closePath();}
function fill(c,color,stroke,width=1){c.fillStyle=color;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
function dot(c,x,y,rx,ry,color,angle=0){c.beginPath();c.ellipse(x,y,Math.max(.15,rx),Math.max(.15,ry),angle,0,TAU);fill(c,color);}
function line(c,pts,color,w){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke();}
function leaf(c,x,y,t,len,w,col,midrib=false){const dx=Math.cos(t),dy=Math.sin(t),nx=-dy,ny=dx;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+dx*len*.46+nx*w,y+dy*len*.46+ny*w,x+dx*len,y+dy*len);c.quadraticCurveTo(x+dx*len*.46-nx*w,y+dy*len*.46-ny*w,x,y);fill(c,col);if(midrib)line(c,[[x,y],[x+dx*len*.85,y+dy*len*.85]],'#e8e5bb44',.8);}
function blossom(c,x,y,r,color,petals){for(let k=0;k<petals;k++){const t=k*TAU/petals;dot(c,x+Math.cos(t)*r*.58,y+Math.sin(t)*r*.58,r*.56,r*.33,tint(color,k%2?.20:-.08),t);}dot(c,x,y,r*.32,r*.32,'#98733b');dot(c,x-r*.08,y-r*.08,r*.15,r*.15,'#e5c779');}
function flowerHead(c,x,y,r,color,style,random){if(style==='spike'){const angle=random()*TAU;for(let j=0;j<5;j++){const u=(j-2)*r*.42,sz=r*(.40-.045*Math.abs(j-1));dot(c,x+Math.cos(angle)*u,y+Math.sin(angle)*u,sz,sz*.72,tint(color,j%2?.18:-.09),angle);}}else if(style==='cluster'){for(let j=0;j<6;j++){const t=j*TAU/6;dot(c,x+Math.cos(t)*r*.48,y+Math.sin(t)*r*.48,r*.34,r*.29,tint(color,j%2?.16:-.06),t);}dot(c,x,y,r*.29,r*.29,tint(color,.24));}else blossom(c,x,y,r,color,style==='daisy'?8:5);}
function lobes(c,x,y,r,random,color,outline){const pts=Array.from({length:17},(_,i)=>{const t=i*TAU/17,v=r*(.85+.15*random());return [x+Math.cos(t)*v,y+Math.sin(t)*v];});c.beginPath();for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length],prev=pts[(i+pts.length-1)%pts.length];if(!i)c.moveTo((prev[0]+p[0])/2,(prev[1]+p[1])/2);c.quadraticCurveTo(...p,(p[0]+q[0])/2,(p[1]+q[1])/2);}c.closePath();fill(c,color,outline,.8);}
function shadeFill(c,x,y,r,green,shade){const g=c.createLinearGradient(x-r*.65,y-r*.9,x+r*.65,y+r*.85);g.addColorStop(0,tint(green,Math.min(.6,shade+.15)));g.addColorStop(.53,tint(green,shade));g.addColorStop(1,tint(green,Math.max(-.7,shade-.17)));return g;}
function palette(style,kind,ap){if(style==='burgundy')return '#783e5c';if(style==='clipped')return '#527748';if(kind==='grass')return ap.foliage==='#b1a07a'?'#b39b70':style==='muhly'?'#759366':style==='upright-grass'?'#81936b':'#81945b';if(kind==='succulent')return style==='pads'?'#739a83':'#719684';if(kind==='tree')return style==='conifer'?'#3e6047':style==='airy'?'#84955b':style==='upright-tree'?'#658a59':'#4e7547';if(kind==='ground')return '#77965a';if(kind==='fern')return '#729c50';if(kind==='shrub')return '#5b804e';return style==='daisy'?'#779052':'#668a4f';}
function sprite(style,kind,ap,variant,mode){
 const key=[style,kind,ap.leafless,ap.bloom,ap.bloom?ap.colors.join(','):'',ap.foliage,variant,mode].join('|');
 if(sprites.has(key)){const value=sprites.get(key);sprites.delete(key);sprites.set(key,value);return value;}
 const canvas=make(SIZE),c=canvas.getContext('2d'),random=rng(hash(key.replace(/\|(?:illustrated|presentation)$/,''))),hi=mode==='presentation',r=SIZE*.46,green=palette(style,kind,ap);
 c.translate(SIZE/2,SIZE/2);c.save();c.beginPath();c.arc(0,0,r,0,TAU);c.clip();
 const n=(a,b)=>a+(b-a)*random(),rad=(t,d)=>[Math.cos(t)*d,Math.sin(t)*d];
 if(ap.leafless){for(let i=0;i<10;i++){const t=i*GOLD+n(-.25,.25),p=rad(t,r*n(.55,.96)),m=rad(t+.1,r*.38);line(c,[[0,0],m,p],'#78654e',2.4);for(const k of [-1,1])line(c,[m,rad(t+k*.30,r*n(.66,.91))],'#917b5a',1.3);}dot(c,0,0,4,4,'#68523f');}
 else if(style==='clipped'){const q=r*.87;dot(c,0,0,q,q,shadeFill(c,0,0,q,green,-.10));for(let i=0;i<(hi?150:90);i++){const t=i*GOLD,[x,y]=rad(t,Math.sqrt((i+.5)/(hi?150:90))*q*.88);dot(c,x,y,n(2.3,4.9),n(1.5,3.0),tint(green,n(-.18,.23)-(x+y)/r*.08),t);}}
 else if(kind==='tree'||kind==='shrub'){
  const airy=style==='airy',conifer=style==='conifer',upright=style==='upright-tree';
  // Leave gaps in airy crowns; dense woody canopies overlap natural, shaded foliage clusters.
  if(!airy)lobes(c,0,0,r*.96,random,shadeFill(c,0,0,r,green,-.25),'#344f39');
  else for(let i=0;i<9;i++){const t=i*GOLD;line(c,[[0,0],rad(t,r*.45),rad(t+.12,r*.82)],'#74674d',2);}
  const count=airy?hi?30:22:hi?45:29;
  const clusters=Array.from({length:count},(_,i)=>{const t=i*GOLD+n(-.24,.24),u=Math.sqrt((i+.5)/count)*r*(airy?.79:.74),[x,y]=rad(t,u),size=r*n(airy?.13:.18,airy?.26:.34);return {x,y,size,shade:n(-.18,.18)-(x+y)/r*.15};}).sort((a,b)=>a.x+a.y-b.x-b.y);
  for(const {x,y,size,shade} of clusters){
   if(conifer){const t=Math.atan2(y,x);for(let j=0;j<7;j++){const ang=t+(j-3)*.30;leaf(c,x-size*.18*Math.cos(t),y-size*.18*Math.sin(t),ang,size*n(.65,1.25),size*.19,tint(green,shade+n(-.12,.15)),hi);}}
   else {lobes(c,x,y,size,random,shadeFill(c,x,y,size,green,shade),'#243e2620');for(let j=0;j<(hi?9:4);j++){const t=n(0,TAU),d=n(0,size*.70),X=x+Math.cos(t)*d,Y=y+Math.sin(t)*d,L=n(3.5,8.4);leaf(c,X,Y,t,L,L*(airy?.19:upright?.23:.39),tint(green,shade+n(-.23,.31)),hi&&j%3===0);}}
  }
  if(conifer)for(let i=0;i<(hi?26:16);i++){const t=i*GOLD,[x,y]=rad(t,r*n(.1,.84));leaf(c,x,y,t,r*n(.10,.22),r*.032,tint(green,n(-.10,.26)));}

  if((kind==='shrub'||style==='flowering-tree')&&ap.bloom)for(let i=0;i<(style==='flowering-tree'?20:12);i++){const t=i*GOLD,[x,y]=rad(t,r*n(.25,.8));if(style==='flowering-tree')flowerHead(c,x,y,r*.105,ap.colors[i%ap.colors.length],'cluster',random);else blossom(c,x,y,r*.055,ap.colors[i%ap.colors.length],5);}
 }else if(kind==='grass'){
  const upright=style==='upright-grass',strap=style==='strap-grass',muhly=style==='muhly',arch=style==='arching-grass';
  dot(c,0,0,r*(upright?.44:.50),r*(upright?.44:.50),shadeFill(c,0,0,r,green,-.22));
  for(let i=0;i<(hi?105:65);i++){const t=i*GOLD+n(-.19,.19),u=r*n(upright?.24:.39,1),[x,y]=rad(t,u),[mx,my]=rad(t+n(arch?-.55:-.30,arch?.55:.30),u*.56),[sx,sy]=rad(t,r*n(0,.10));c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(mx,my,x,y);c.strokeStyle=tint(green,n(-.32,.36)-(x+y)/r*.09);c.lineWidth=strap?n(2.5,5.0):muhly?n(.8,2.1):n(1,2.8);c.lineCap='round';c.stroke();
   if(ap.bloom&&i%7===0){const seed='#c7b18a';if(muhly){for(let j=0;j<5;j++){const a=t+j*GOLD;dot(c,x+Math.cos(a)*j*.95,y+Math.sin(a)*j*.95,1.15,.85,seed,a);}}else {dot(c,x,y,strap?3.4:2.5,1.2,seed,t);}}
  }
  dot(c,0,0,r*.10,r*.10,tint(green,-.09));
 }else if(style==='rosette'||style==='spiky-rosette'){
  for(let i=0;i<(hi?25:17);i++){const t=i*GOLD,[x,y]=rad(t,n(0,r*.13));leaf(c,x,y,t,r*n(.53,.98),r*(style==='rosette'?.12:.044),tint(green,n(-.22,.29)),true);}
 }else if(style==='pads'){for(let i=0;i<15;i++){const t=i*GOLD,[x,y]=rad(t,r*n(.05,.71)),a=r*n(.18,.27),b=a*n(.48,.68);dot(c,x+1.4,y+2,a,b,tint(green,-.25),t);dot(c,x,y,a,b,tint(green,n(-.12,.26)-(x+y)/r*.09),t);if(hi)for(let j=0;j<3;j++)dot(c,x+(j-1)*a*.35*Math.cos(t),y+(j-1)*a*.35*Math.sin(t),.9,.9,'#e0d9bb');}}
 else if(kind==='fern'){for(let i=0;i<10;i++){const t=i*GOLD,len=r*n(.65,.98);line(c,[[0,0],rad(t,len)],tint(green,-.15),1.5);for(let j=1;j<=8;j++){const u=j/9,[x,y]=rad(t,len*u);for(const side of [-1,1])leaf(c,x,y,t+side*.85,r*.24*(1-u*.7),r*.032,tint(green,n(-.12,.27)));}}}
 else {
  lobes(c,0,0,r*.92,random,shadeFill(c,0,0,r,green,-.17),'#3f593644');
  const count=kind==='ground'?hi?70:42:hi?40:25;
  for(let i=0;i<count;i++){const t=i*GOLD,[x,y]=rad(t,r*Math.sqrt((i+.5)/count)*.76);leaf(c,x,y,t+n(-1,1),r*n(.16,.36),r*n(.045,.09),tint(green,n(-.24,.28)),hi);}
  if(ap.bloom)for(let i=0;i<(kind==='ground'?8:style==='cluster'?15:10);i++){const t=i*GOLD,[x,y]=rad(t,r*n(.15,.76));flowerHead(c,x,y,r*(style==='daisy'?.10:style==='spike'?.095:.085),ap.colors[i%ap.colors.length],style,random);}
 }
 c.restore();sprites.set(key,canvas);if(sprites.size>LIMIT)sprites.delete(sprites.keys().next().value);return canvas;
}
const roofColors={metal:['#9ca5a1','#7f8e89'],greenmetal:['#526964','#354b47'],charcoal:['#697174','#4e5859'],brown:['#938477','#766b61'],terracotta:['#b77c60','#9d624b']};
function roofTile(canvas,kind){const m=/^roof-(metal|greenmetal|charcoal|brown|terracotta)-([01])-(x|y)$/.exec(kind);if(!m)return false;const [,finish,shade,axis]=m,c=canvas.getContext('2d'),base=roofColors[finish][Number(shade)],N=canvas.width; c.fillStyle=base;c.fillRect(0,0,N,N);if(axis==='y'){c.translate(N,0);c.rotate(Math.PI/2);}if(finish==='terracotta'){for(let y=0;y<N;y+=24){for(let x=0;x<N;x+=16){c.fillStyle=tint(base,-.16);c.fillRect(x,y,2,24);c.fillStyle=tint(base,.14);c.fillRect(x+4,y,4,24);}c.fillStyle=tint(base,-.18);c.fillRect(0,y+22,N,2);}}else if((finish==='metal'||finish==='greenmetal')){for(let x=0;x<N;x+=32){c.fillStyle=tint(base,-.18);c.fillRect(x,0,1.4,N);c.fillStyle=tint(base,.16);c.fillRect(x+1.4,0,1.1,N);}}else{const random=rng(hash(kind));for(let y=0;y<N;y+=16){for(let x=-16;x<N;x+=32){const u=x+(y%32?16:0);c.fillStyle=tint(base,(random()-.5)*.16);c.fillRect(u,y,32,16);if(u<0)c.fillRect(u+N,y,32,16);if(u+32>N)c.fillRect(u-N,y,32,16);c.fillStyle=tint(base,-.12);c.fillRect(u,y,1,16);}c.fillStyle=tint(base,-.14);c.fillRect(0,y,N,1);c.fillStyle=tint(base,.12);c.fillRect(0,y+1,N,.7);}}return true;}
const surfaceColors={asphalt:'#535657',roadpaintwhite:'#f5f3e8',roadpaintblue:'#306ab0',parkingcurb:'#d3d0c3',leaflitter:'#947451',ground:'#aab995',mulch:'#92775c',gravel:'#b9b8a9',concrete:'#c9cbc4',dg:'#c4ab85',grass:'#839e68',soil:'#aa8969',pond:'#76a7a7',rain:'#879b73',creek:'#b7ad95'};
function tile(kind){if(tiles.has(kind))return tiles.get(kind);const canvas=make(128),c=canvas.getContext('2d'),random=rng(hash(kind)),base=surfaceColors[kind]||surfaceColors.soil;if(roofTile(canvas,kind)){tiles.set(kind,canvas);return canvas;}if(globalThis.StudioGroundCatalog?.paint(canvas,kind)||globalThis.StudioEcoGround?.paint(canvas,kind)){tiles.set(kind,canvas);return canvas;}c.fillStyle=base;c.fillRect(0,0,128,128);
 const n=(a,b)=>a+(b-a)*random();
 for(let i=0;i<(kind==='ground'?340:kind==='concrete'?180:620);i++){
  const x=n(0,128),y=n(0,128),col=tint(base,n(-.21,.22));
  const rx=n(1,kind==='mulch'?6:kind==='creek'?5:3),ry=n(.7,2.4),angle=n(0,TAU),bend=n(-1,2),grain=n(.35,1.3);
  // Identical marks wrap at edges; random values are sampled once per mark.
  for(const dx of [-128,0,128])for(const dy of [-128,0,128]){
   const X=x+dx,Y=y+dy;if(X<-12||Y<-12||X>140||Y>140)continue;
   if(kind==='leaflitter'){if(i%3===0){const L=5+rx*3,W=L*.30;c.save();c.translate(X,Y);c.rotate(angle);c.beginPath();c.moveTo(-L*.5,0);c.quadraticCurveTo(-L*.18,-W,L*.5,0);c.quadraticCurveTo(L*.10,W,-L*.5,0);c.fillStyle=col;c.fill();c.strokeStyle='#58412e66';c.lineWidth=.5;c.stroke();c.beginPath();c.moveTo(-L*.45,0);c.lineTo(L*.4,0);c.stroke();c.restore();}}else if(kind==='mulch'){dot(c,X,Y,rx,ry*.63,col,angle);if(i%3===0)line(c,[[X-rx*.6*Math.cos(angle),Y-rx*.6*Math.sin(angle)],[X+rx*.6*Math.cos(angle),Y+rx*.6*Math.sin(angle)]],tint(base,.15),.45);}
   else if(kind==='creek'||kind==='gravel'){dot(c,X+.6,Y+.8,rx,ry,tint(base,-.27),angle);dot(c,X,Y,rx,ry,col,angle);if(i%4===0)dot(c,X-.5,Y-.5,rx*.55,ry*.45,tint(base,.25),angle);}
   else if(kind==='pond'){if(i%13===0){c.beginPath();c.moveTo(X-6,Y);c.quadraticCurveTo(X,Y-1.5,X+6,Y);c.strokeStyle=tint(base,.22);c.lineWidth=.85;c.stroke();}}
   else if(['grass','ground','rain'].includes(kind)){if(i%2===0)line(c,[[X,Y+2],[X+bend,Y-1]],col,.85);}
   else dot(c,X,Y,grain,grain*.75,col);
  }
 }
 if(kind==='concrete'){line(c,[[0,0],[128,0],[128,128]],'#a3a99f',1.4);}
 tiles.set(kind,canvas);return canvas;
}
function surfacePattern(c,kind,scale,origin){let cache=patterns.get(c);if(!cache){cache=new Map();patterns.set(c,cache);}let entry=cache.get(kind);if(!entry){entry={pattern:c.createPattern(tile(kind),'repeat'),x:NaN,y:NaN,size:NaN};cache.set(kind,entry);}const size=Math.max(12,Math.min(220,scale*(globalThis.StudioGroundCatalog?.info(kind)?.tile||(kind==='concrete'?10:7))));if(entry.pattern&&typeof entry.pattern.setTransform==='function'&&(entry.x!==origin[0]||entry.y!==origin[1]||entry.size!==size)){entry.pattern.setTransform(new DOMMatrix().translate(origin[0],origin[1]).scale(size/128));entry.x=origin[0];entry.y=origin[1];entry.size=size;}return entry.pattern;}
function surface(c,pts,kind,mode,scale,origin,selected=false){if(!pts.length)return;c.save();if(['asphalt','roadpaintwhite','roadpaintblue','parkingcurb'].includes(kind)){path(c,pts);fill(c,surfaceColors[kind],selected?'#fff9be':null,selected?2:0);c.restore();return;}const pattern=surfacePattern(c,kind,scale,origin);path(c,pts);fill(c,pattern||globalThis.StudioGroundCatalog?.info(kind)?.color||surfaceColors[kind]||surfaceColors.soil,selected?'#fff9be':kind==='ground'?'#d7dfc8':kind==='pond'?'#537e7f':'#665e4c',selected?2:1.1);if(mode==='presentation'&&kind!=='ground'){c.clip();path(c,pts);c.strokeStyle=kind==='pond'?'#345e5f55':'#3c382a33';c.lineWidth=Math.max(2,Math.min(8,scale*.5));c.stroke();if(kind==='pond'){path(c,pts);c.strokeStyle='#d3e2ca99';c.lineWidth=1.6;c.stroke();}}c.restore();}
function roof(c,pts,finish,shade,axis,scale,origin,edge){if(!pts.length)return;const base=roofColors[finish]?.[shade]||'#93988c';if(!roofColors[finish]||scale<1){path(c,pts);fill(c,base,edge,.75);return;}c.save();path(c,pts);fill(c,surfacePattern(c,'roof-'+finish+'-'+shade+'-'+axis,scale,origin)||base,edge,.75);c.restore();}
function plant(c,{x,y,r,style,kind,appearance,id,angle,mode,count}){if(r<1.6){dot(c,x,y,Math.max(.4,r),Math.max(.4,r),palette(style,kind,appearance));return;}if(r<4||count>8000&&r<9){dot(c,x,y,r,r,palette(style,kind,appearance));return;}const variants=count>2500?1:count>800?2:5,variant=variants===1?0:hash(id)%variants,actualMode=mode==='presentation'&&count<=2500?'presentation':'illustrated';const image=sprite(style,kind,appearance,variant,actualMode),d=r*2/.92;if(!angle){c.drawImage(image,x-d/2,y-d/2,d,d);return;}c.save();c.translate(x,y);c.rotate(angle);c.drawImage(image,-d/2,-d/2,d,d);c.restore();}
function shadow(c,pts,offset,mode){if(!pts.length)return;c.save();const hi=mode==='presentation',alpha=hi?.22:.12;for(const [factor,a] of [[1.16,.23],[.92,.32],[.67,.45]]){c.save();c.translate(offset*.70*factor,offset*.48*factor);path(c,pts);c.fillStyle='rgba(37,47,31,'+(alpha*a)+')';c.fill();c.restore();}c.restore();}
function shadowTile(mode){if(shadowTiles.has(mode))return shadowTiles.get(mode);const tile=make(128),c=tile.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64),a=mode==='presentation'?.28:.17;g.addColorStop(0,'rgba(38,48,31,'+a+')');g.addColorStop(.58,'rgba(38,48,31,'+(a*.78)+')');g.addColorStop(.80,'rgba(38,48,31,'+(a*.30)+')');g.addColorStop(1,'rgba(38,48,31,0)');c.fillStyle=g;c.fillRect(0,0,128,128);shadowTiles.set(mode,tile);return tile;}
function plantShadow(c,x,y,r,offset,mode){if(r<3)return;const d=r*2.38,im=shadowTile(mode);c.drawImage(im,x+offset*.7-d/2,y+offset*.48-d*.42,d,d*.84);}
window.PlanGraphics={surface,plant,shadow,plantShadow,roof};
})();
