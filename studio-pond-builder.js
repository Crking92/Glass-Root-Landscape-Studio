/* Original pond geometry and editor; feet throughout. */
import {normalizeExcavation,excavationProfile,excavationDepthAt} from './studio-terrain.js?v=3';
import {normalizeBogs,bogOutline,bogsFit,mountBogEditor,addBogDetails} from './studio-pond-bogs.js?v=1';
import {normalizeEquipment,mountEquipmentEditor} from './studio-pond-equipment.js?v=2';
export {addEquipmentOverlay} from './studio-pond-equipment.js?v=2';
import {normalizeAccessories,mountAccessories,addAccessories} from './studio-pond-accessories.js?v=5';
import {normalizeWaterLook} from './studio-water.js?v=7';
import {COMPLETE_TEMPLATES,validTemplateRecord,readTemplateLibrary,writeTemplateLibrary} from './studio-pond-templates.js?v=1';
export const PRESETS={
 natural:{name:'Natural limestone',shape:'organic',length:16,width:11,depth:2.5,stone:'fieldlimestone',edgeWidth:1.4,edgeHeight:.55,edgePiece:2,tiers:2,fallHeight:2,fallWidth:3},
 formal:{name:'Formal water garden',shape:'rectangle',length:22,width:13,depth:2.5,stone:'limestone',edgeWidth:1,edgeHeight:.35,edgePiece:2.4,tiers:0,fallHeight:1.5,fallWidth:3},
 sandstone:{name:'Woodland sandstone',shape:'organic',length:14,width:10,depth:2,stone:'fieldsandstone',edgeWidth:1.5,edgeHeight:.5,edgePiece:2.1,tiers:3,fallHeight:2.5,fallWidth:2.5},
 raised:{name:'Raised masonry water garden',mode:'raised',shape:'rectangle',length:14,width:9,depth:2,wallHeight:2.5,wallWidth:.85,wallFinish:'limestone',stone:'limestone',edgeWidth:1.1,edgeHeight:.3,edgePiece:2,tiers:0,fallHeight:1.5,fallWidth:3},
 pondless:{name:'Pondless rocky waterfall',mode:'pondless',shape:'oval',length:7,width:5,depth:2,stone:'fieldlimestone',edgeWidth:.8,edgeHeight:.35,edgePiece:1.6,tiers:3,fallHeight:3,fallWidth:2.5,fallRun:8,fallStyle:'cascade'},
 compact:{name:'Compact courtyard pond',shape:'oval',length:8,width:6,depth:1.5,stone:'riverrock',edgeWidth:.65,edgeHeight:.32,edgePiece:.8,tiers:1,fallHeight:1,fallWidth:1.5}
};
const STONES={fieldlimestone:'Jagged limestone slabs',fieldsandstone:'Jagged sandstone slabs',stacklimestone:'Stacked limestone',stacksandstone:'Stacked sandstone',limestone:'Fitted limestone',sandstone:'Fitted sandstone',riverrock:'Rounded river rock',none:'No stone border'};
const cap=(v,a,b,f)=>Number.isFinite(Number(v))&&v!==''?Math.max(a,Math.min(b,Number(v))):f;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
export const ROCK_STYLES={
 slab:{name:'Weathered limestone slab',color:'#c9bfa5',size:[3,1.8,.55],shape:'slab'},
 sandstone:{name:'Layered sandstone slab',color:'#b18a67',size:[3,1.8,.48],shape:'slab'},
 limestone:{name:'Rough limestone boulder',color:'#c3baa2',size:[2.6,2.1,1.7],shape:'rough'},
 redrock:{name:'Red sandstone boulder',color:'#ac7757',size:[2.6,2.1,1.5],shape:'rough'},
 river:{name:'Rounded river boulder',color:'#98958b',size:[1.6,1.2,.9],shape:'round'},
 coping:{name:'Cut limestone capstone',color:'#d5cbb4',size:[3,1.6,.4],shape:'block'}
};
export function normalizeRocks(list){
 if(!Array.isArray(list))return [];
 return list.slice(0,120).filter(a=>a&&typeof a==='object'&&own(ROCK_STYLES,a.kind)).map((a,i)=>{
  const p=ROCK_STYLES[a.kind],num=(v,lo,hi,f)=>typeof v==='number'&&Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):f;
  return {kind:a.kind,x:num(a.x,-70,70,0),y:num(a.y,-70,70,0),length:num(a.length,.15,15,p.size[0]),width:num(a.width,.15,15,p.size[1]),height:num(a.height,.1,8,p.size[2]),bottom:num(a.bottom,-10,12,-.15),angle:num(a.angle,-360,360,0),seed:Math.round(num(a.seed,1,999999,i+1))};
 });
}
export function rockPositions(points,rocks){const b=bounds(points);return normalizeRocks(rocks).map(a=>({...a,siteX:b.x+a.x,siteY:b.y+a.y}));}
export const FALL_STYLES={
 cascade:'Natural rock cascade',sheet:'Broad sheet waterfall',split:'Split / twin spillway',stream:'Winding rocky stream',steps:'Layered stone staircase',formal:'Formal architectural spillway',crevice:'Boulder crevice waterfall'
};
export const WALL_FINISHES={limestone:'Coursed limestone',sandstone:'Coursed sandstone',fieldstone:'Irregular fieldstone',brick:'Weathered brick',concrete:'Smooth concrete'};
export function normalizePond(v={}){
 const p=PRESETS[own(PRESETS,v?.preset)?v.preset:'natural'];
 return {preset:own(PRESETS,v?.preset)?v.preset:'natural',mode:['in-ground','raised','pondless'].includes(v?.mode)?v.mode:(p.mode||'in-ground'),wallHeight:cap(v?.wallHeight,.5,6,p.wallHeight||2.5),wallWidth:cap(v?.wallWidth,.35,2,p.wallWidth||.85),wallFinish:own(WALL_FINISHES,v?.wallFinish)?v.wallFinish:(p.wallFinish||'limestone'),freeboard:cap(v?.freeboard,.08,.75,.2),reservoirVoid:cap(v?.reservoirVoid,10,95,40),shape:['organic','rectangle','oval','kidney','rounded','existing'].includes(v?.shape)?v.shape:p.shape,
 irregularity:cap(v?.irregularity,0,100,55),length:cap(v?.length,3,100,p.length),width:cap(v?.width,3,100,p.width),depth:cap(v?.depth,.3,10,p.depth),stone:own(STONES,v?.stone)?v.stone:p.stone,
 edgeWidth:cap(v?.edgeWidth,.1,3,p.edgeWidth),edgeHeight:cap(v?.edgeHeight,.05,2,p.edgeHeight),edgePiece:cap(v?.edgePiece,.15,8,p.edgePiece),
 tiers:Math.round(cap(v?.tiers,0,8,p.tiers)),fallHeight:cap(v?.fallHeight,.3,12,p.fallHeight),fallWidth:cap(v?.fallWidth,.75,16,p.fallWidth),
 fallStyle:own(FALL_STYLES,v?.fallStyle)?v.fallStyle:(p.fallStyle||'cascade'),fallRun:cap(v?.fallRun,0,45,p.fallRun||0),fallAngle:cap(v?.fallAngle,-45,45,0),fallBend:cap(v?.fallBend,-12,12,0),fallStone:own(ROCK_STYLES,v?.fallStone)?v.fallStone:'auto',fallBanks:v?.fallBanks!==false,fallFoam:v?.fallFoam!==false,
 ...normalizeWaterLook(v),bogs:normalizeBogs(v?.bogs),accessories:normalizeAccessories(v?.accessories),equipment:normalizeEquipment(v?.equipment),excavation:normalizeExcavation(v?.excavation),rocks:normalizeRocks(v?.rocks),side:['north','east','south','west'].includes(v?.side)?v.side:'north',pads:v?.pads===true,bridge:v?.bridge===true,seed:Math.round(cap(v?.seed,1,999999,42))};
}
export function bounds(pts){const x=pts.map(p=>p[0]),y=pts.map(p=>p[1]),a=Math.min(...x),b=Math.max(...x),c=Math.min(...y),d=Math.max(...y);return {x:(a+b)/2,y:(c+d)/2,length:b-a,width:d-c};}
export function outlineFor(config,x,y,original){
 const c=normalizePond(config);
 if(c.shape==='existing'&&original?.length>=3){const b=bounds(original);return original.map(p=>[x+(p[0]-b.x)*c.length/Math.max(.01,b.length),y+(p[1]-b.y)*c.width/Math.max(.01,b.width)]);}
 if(c.shape==='rectangle')return [[x-c.length/2,y-c.width/2],[x+c.length/2,y-c.width/2],[x+c.length/2,y+c.width/2],[x-c.length/2,y+c.width/2]];
 const n=40,raw=Array.from({length:n},(_,i)=>{
  const a=i*2*Math.PI/n,co=Math.cos(a),si=Math.sin(a),phase=c.seed*.127,rough=c.irregularity/55;
  if(c.shape==='rounded')return [Math.sign(co)*Math.abs(co)**.48,Math.sign(si)*Math.abs(si)**.48];
  if(c.shape==='kidney')return [co,si-(.40*Math.max(0,1-Math.abs(co))**1.4)];
  const f=c.shape==='oval'?1:1+rough*(.10*Math.sin(3*a+phase)+.055*Math.cos(5*a-phase));return [co*f,si*f];
 }),b=bounds(raw);
 return raw.map(p=>[x+(p[0]-b.x)*c.length/b.length,y+(p[1]-b.y)*c.width/b.width]);
}
// Reject crossed, collapsed or touching nonadjacent perimeter segments.
export function validPondOutline(p){
 if(!Array.isArray(p)||p.length<3||p.length>512||p.some(q=>!Array.isArray(q)||q.length!==2||!q.every(Number.isFinite)))return false;
 const b=bounds(p);if(b.length<3-1e-7||b.width<3-1e-7||b.length>100+1e-7||b.width>100+1e-7)return false;
 const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),on=(a,b,c)=>Math.abs(cross(a,b,c))<1e-8&&c[0]>=Math.min(a[0],b[0])-1e-8&&c[0]<=Math.max(a[0],b[0])+1e-8&&c[1]>=Math.min(a[1],b[1])-1e-8&&c[1]<=Math.max(a[1],b[1])+1e-8;
 let area=0;for(let i=0;i<p.length;i++){const a=p[i],z=p[(i+1)%p.length];if(Math.hypot(a[0]-z[0],a[1]-z[1])<.001)return false;area+=a[0]*z[1]-a[1]*z[0];for(let j=i+2;j<p.length;j++){if(i===0&&j===p.length-1)continue;const c=p[j],d=p[(j+1)%p.length],u=cross(a,z,c),v=cross(a,z,d),w=cross(c,d,a),t=cross(c,d,z);if((u*v<0&&w*t<0)||on(a,z,c)||on(a,z,d)||on(c,d,a)||on(c,d,z))return false;}}
 return Math.abs(area)>.02;
}
// A center-relative, continuous stepped channel. The first node lies just inside the pond.
export function waterfallLayout(points,config){
 const c=normalizePond(config);if(!c.tiers||!points||points.length<3)return {nodes:[],width:0,run:0};
 const b=bounds(points),a=({north:-90,east:0,south:90,west:180}[c.side]+c.fallAngle)*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),tx=-dy,ty=dx;
 // Ray/segment intersection, including concave shorelines. Last positive crossing.
 let edge=0;for(let i=0;i<points.length;i++){const p=points[i],q=points[(i+1)%points.length],sx=q[0]-p[0],sy=q[1]-p[1],den=dx*sy-dy*sx;if(Math.abs(den)<1e-10)continue;const px=p[0]-b.x,py=p[1]-b.y,t=(px*sy-py*sx)/den,u=(px*dy-py*dx)/den;if(t>=0&&u>=-1e-9&&u<=1+1e-9)edge=Math.max(edge,t);}
 const width=Math.min(c.fallWidth,Math.min(b.length,b.width)*.75),run=c.fallRun||Math.max(.7,width*.36)*c.tiers*(c.fallStyle==='stream'?3:1),bend=c.fallBend||(c.fallStyle==='stream'?Math.min(3,run*.18):0),start=Math.max(0,edge-Math.min(.45,width*.2)),nodes=[];
 for(let i=0;i<=c.tiers;i++){const f=i/c.tiers,d=start+run*f,offset=bend*Math.sin(Math.PI*f),x=b.x+dx*d+tx*offset,y=b.y+dy*d+ty*offset;nodes.push({x,y,z:c.fallHeight*f});}
 return {nodes,width,run};
}
export function raisedWaterDepth(config){const c=normalizePond(config);return Math.max(.05,c.wallHeight-Math.min(c.freeboard,c.wallHeight-.05));}
export function featureLevel(points,config,ground){
 const c=normalizePond(config);if(c.mode==='raised')return Math.max(...points.map(p=>ground(...p)))+raisedWaterDepth(c);
 if(c.mode==='pondless')return ground(bounds(points).x,bounds(points).y)+.08;
 return null;
}
// Sample the flat-grade excavation over the polygon, using the same profile as the terrain renderer.
export function plantingDepthAt(pts,config,x,y){
 const c=normalizePond(config);if(c.mode==='pondless'||!inside([x,y],pts))return null;if(c.mode==='raised')return raisedWaterDepth(c);
 const b=bounds(pts);let d=Infinity;for(let i=0;i<pts.length;i++){const a=pts[i],z=pts[(i+1)%pts.length],dx=z[0]-a[0],dy=z[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy));}
 return Math.max(0,excavationDepthAt(excavationProfile(c.excavation,Math.min(b.length,b.width),c.depth),d,c.excavation.kind==='legacy')-Math.min(.15,c.depth*.15));
}
export function profileQuantities(pts,config){
 const c=normalizePond(config),b=bounds(pts),nodes=excavationProfile(c.excavation,Math.min(b.length,b.width),c.depth),N=40,cell=b.length*b.width/(N*N),free=Math.min(.15,c.depth*.15);let cut=0,water=0,wet=0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=b.x-b.length/2+(i+.5)*b.length/N,y=b.y-b.width/2+(j+.5)*b.width/N;let hit=false,d=Infinity;for(let k=0,l=pts.length-1;k<pts.length;l=k++){const a=pts[l],z=pts[k],dx=z[0]-a[0],dy=z[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));d=Math.min(d,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy));if((a[1]>y)!==(z[1]>y)&&x<(z[0]-a[0])*(y-a[1])/(z[1]-a[1])+a[0])hit=!hit;}if(!hit)continue;const depth=excavationDepthAt(nodes,d,c.excavation.kind==='legacy');cut+=depth*cell;water+=Math.max(0,depth-free)*cell;if(depth>free)wet+=cell;}
 return {cut,water,wet,nodes};
}
export function estimatePond(pts,config){
 const c=normalizePond(config),b=bounds(pts);let area=0,perimeter=0;
 for(let i=0;i<pts.length;i++){const a=pts[i],z=pts[(i+1)%pts.length];area+=a[0]*z[1]-z[0]*a[1];perimeter+=Math.hypot(a[0]-z[0],a[1]-z[1]);}
 area=Math.abs(area)/2;const raised=c.mode==='raised',hidden=c.mode==='pondless',depth=raised?raisedWaterDepth(c):c.depth,linerDepth=raised?c.wallHeight:c.depth,linerLength=b.length+2*linerDepth+2,linerWidth=b.width+2*linerDepth+2;
 const nominal=area*depth*7.48052,voidGal=nominal*c.reservoirVoid/100,profile=!raised&&!hidden&&c.excavation.kind!=='legacy'?profileQuantities(pts,c):null;
 return {area,perimeter,profile,underlaymentArea:linerLength*linerWidth,gallonsLow:profile?profile.water*7.48052:hidden?voidGal:raised?nominal*.9:nominal*.5,gallonsHigh:profile?profile.water*7.48052:hidden?voidGal:raised?nominal:nominal*.8,excavationLow:profile?profile.cut/27:raised?0:area*c.depth*(hidden?1:.5)/27,excavationHigh:profile?profile.cut/27:raised?0:area*c.depth*(hidden?1:.8)/27,linerLength,linerWidth,linerArea:linerLength*linerWidth,edgePieces:c.stone==='none'?0:Math.ceil(perimeter/c.edgePiece)*(raised?1:c.stone.startsWith('stack')?2:1),wallFace:raised?perimeter*c.wallHeight:0,wallVolume:raised?perimeter*c.wallWidth*c.wallHeight/27:0,reservoirGross:hidden?nominal:0,reservoirStorage:hidden?voidGal:0};
}
export function pondObject(config,x,y,original,id='pond-preview'){
 const c=normalizePond(config),points=outlineFor(c,x,y,original);
 const o={id,type:'bed',feature:'pond',points,smooth:false,basinDepth:c.mode==='in-ground'?c.depth:0,pondDesign:c};
 if(c.mode!=='raised'&&c.stone!=='none')o.edging={kind:c.stone,width:c.edgeWidth,height:c.edgeHeight,piece:c.edgePiece};
 return o;
}
function inside(p,pts){let hit=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const a=pts[i],b=pts[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
function random(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
// The same assemblies are used by the full landscape and isolated preview.
// Waterfall ribbons are illustrative geometry, not a hydraulic simulation.
// World-space procedural sedimentary bands, mottling and small pores; no external textures.
export function detailStoneMaterial(m,style,amount,wet=false){
 if(amount<=0)return m;const intensity={value:amount/100},sand={value:/sand|redrock/.test(style)?1:0},moist={value:wet?1:0};
 m.onBeforeCompile=shader=>{shader.uniforms.grStoneAmount=intensity;shader.uniforms.grSand=sand;shader.uniforms.grWet=moist;
 shader.vertexShader='varying vec3 grStoneP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngrStoneP=(modelMatrix*vec4(transformed,1.)).xyz;');
 shader.fragmentShader=`varying vec3 grStoneP;uniform float grStoneAmount;uniform float grSand;uniform float grWet;
 float grHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 float grNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(grHash(i),grHash(i+vec3(1,0,0)),f.x),mix(grHash(i+vec3(0,1,0)),grHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(grHash(i+vec3(0,0,1)),grHash(i+vec3(1,0,1)),f.x),mix(grHash(i+vec3(0,1,1)),grHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
 `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 gp=grStoneP;float coarse=grNoise(gp*2.7);float strata=.5+.5*sin(gp.y*mix(22.,39.,grSand)+coarse*2.8+grNoise(gp*7.)*.7);
 float pore=smoothstep(.74,.93,grNoise(gp*55.));float grain=grNoise(gp*25.)-.5;
 float band=(strata-.5)*mix(.12,.30,grSand);float factor=1.+grStoneAmount*(band+(coarse-.5)*.25+grain*.18-pore*.28);
 diffuseColor.rgb*=factor;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.92,.89),grWet*grStoneAmount*coarse*.20);
 `);};m.customProgramCacheKey=()=> 'gr-pond-stone-v1';return m;
}
export function gravelCandidates(points,config){
 const b=bounds(points),c=normalizePond(config);if(c.mode!=='in-ground'||!c.bottomGravel)return [];const r=random(c.seed+107),limit=Math.min(160,Math.round(b.length*b.width*c.bottomGravel/100*.85)),out=[];
 for(let i=0;i<limit*3&&out.length<limit;i++){const x=b.x+(r()-.5)*b.length,y=b.y+(r()-.5)*b.width;if(!inside([x,y],points))continue;const size=.10+r()*.27;out.push({x,y,size,angle:r()*6.283,tone:Math.floor(r()*5)});}return out;
}
export function addPondDetails(T,{o,points,level,world,geo,mat,addMesh,stoneGeometry,roughGeometry,waterKit}){
 if(!o.pondDesign||points.length<3||!Number.isFinite(level))return 0;
 const c=normalizePond(o.pondDesign),b=bounds(points),rng=random(c.seed),center=world(b.x,b.y),at=(x,y,h)=>{const p=world(x,y);p.y=h;return p;};let count=0;
 const rockColor=c.stone.includes('sandstone')?'#ac8265':c.stone==='riverrock'?'#a29e90':'#c9bfa6';
 const stone=Array.from({length:5},(_,i)=>geo(stoneGeometry?stoneGeometry(T,(c.seed+i*7)%24):new T.IcosahedronGeometry(.5,1)));
 const stoneM=Array.from({length:5},(_,i)=>mat(new T.Color(rockColor).multiplyScalar(.81+i*.075),{roughness:.94,flatShading:true,vertexColors:!!stoneGeometry}));
 const block=geo(new T.BoxGeometry(1,1,1));
 function rock(x,y,h,w,t,d,a,i){addMesh(stone[i%5],stoneM[i%5],at(x,y,h),[w,t,d],a);count++;}
 if(c.mode==='raised'){
  const colors={limestone:'#bdb49c',sandstone:'#ad8867',fieldstone:'#9c9687',brick:'#a76d56',concrete:'#a8a9a0'},col=colors[c.wallFinish],top=level+Math.min(c.freeboard,c.wallHeight-.05),back=mat(col,{roughness:.95}),veneer=Array.from({length:4},(_,i)=>mat(new T.Color(col).multiplyScalar(.86+i*.08),{roughness:.94,flatShading:true})),capMat=mat(c.stone.includes('sandstone')?'#c6a380':'#d0c6ad',{roughness:.92});
  const capGeo=c.stone.startsWith('field')&&stoneGeometry?geo(stoneGeometry(T,c.seed%24)):block;
  let budget=650,capBudget=1000;
  for(let i=0;i<points.length;i++){
   const a=points[i],z=points[(i+1)%points.length],dx=z[0]-a[0],dy=z[1]-a[1],len=Math.hypot(dx,dy);if(len<.001)continue;
   const angle=-Math.atan2(dy,dx),mx=(a[0]+z[0])/2,my=(a[1]+z[1])/2,base=Math.min(world(...a).y,world(...z).y,world(mx,my).y)-.04,h=Math.max(.1,top-base);
   addMesh(block,back,at(mx,my,base+h/2),[len+c.wallWidth*.22,h,c.wallWidth],angle);count++;
   if(c.wallFinish!=='concrete'&&budget>0){
    const target=c.wallFinish==='brick'?.67:c.wallFinish==='fieldstone'?1.1:1.5,rows=Math.min(9,Math.max(1,Math.round(h/(c.wallFinish==='brick'?.25:.45)))),cols=Math.min(80,Math.max(1,Math.ceil(len/target)));
    for(let j=0;j<rows&&budget>0;j++)for(let k=0;k<cols&&budget>0;k++){
     const f=(k+.5)/cols,px=a[0]+dx*f,py=a[1]+dy*f,rh=h/rows;
     addMesh(block,veneer[(i+j+k)%4],at(px,py,base+(j+.5)*rh),[len/cols*.96,rh*.94,c.wallWidth+.035],angle);budget--;count++;
    }
   }
   if(c.stone!=='none'){const n=Math.min(100,Math.max(1,Math.ceil(len/c.edgePiece)),Math.max(1,capBudget-(points.length-i-1)));for(let j=0;j<n;j++){const f=(j+.5)/n;addMesh(capGeo,capMat,at(a[0]+dx*f,a[1]+dy*f,top+c.edgeHeight/2),[len/n*1.015,c.edgeHeight,Math.max(c.edgeWidth,c.wallWidth+.15)],angle);capBudget--;count++;}}
  }
 }
 const rockGeo=new Map(),rockMat=new Map();
 for(const a of rockPositions(points,c.rocks)){
  const p=ROCK_STYLES[a.kind],variant=a.seed%24,key=p.shape+'|'+variant;let g=rockGeo.get(key);
  if(!g){g=geo(p.shape==='block'?new T.BoxGeometry(1,1,1):p.shape==='slab'&&stoneGeometry?stoneGeometry(T,variant):p.shape==='rough'&&roughGeometry?roughGeometry(T,variant%8,'rough'):new T.IcosahedronGeometry(.5,p.shape==='round'?2:1));rockGeo.set(key,g);}
  const wet=c.wetStone&&a.bottom<=.18,tone=a.seed%5,matKey=a.kind+'|'+tone+'|'+wet;let m=rockMat.get(matKey);if(!m){m=mat(new T.Color(p.color).multiplyScalar((.87+tone*.055)*(wet?.74:1)),{roughness:wet?.38:.96,flatShading:p.shape!=='round',vertexColors:!!g.attributes.color});detailStoneMaterial(m,a.kind,c.stoneDetail,wet);if(c.mode!=='pondless'&&a.bottom<0)waterKit?.addStoneCaustics(m,c,level);rockMat.set(matKey,m);}
  addMesh(g,m,at(a.siteX,a.siteY,level+a.bottom+a.height/2),[a.length,a.height,a.width],-a.angle*Math.PI/180);count++;
 }
 // Optional small submerged stones on the actual excavated terrain, not on the water plane.
 if(c.bottomGravel&&c.mode==='in-ground'){
  const gravelGeo=geo(new T.IcosahedronGeometry(.5,1)),gravelM=Array.from({length:5},(_,i)=>detailStoneMaterial(mat(new T.Color(rockColor).multiplyScalar(.70+i*.065),{roughness:c.wetStone?.45:.88,flatShading:true}),c.stone,c.stoneDetail*.5,c.wetStone));
  for(const m of gravelM)waterKit?.addStoneCaustics(m,c,level);
  for(const a of gravelCandidates(points,c)){const g=world(a.x,a.y).y;if(level-g<a.size*.55+.04)continue;addMesh(gravelGeo,gravelM[a.tone],at(a.x,a.y,g+a.size*.22),[a.size,a.size*.48,a.size*.76],a.angle);count++;}
 }
 if(c.tiers){
  const {nodes,width:fw}=waterfallLayout(points,c),style=c.fallStyle,styleKey=c.fallStone==='auto'?(c.stone.includes('sandstone')?'sandstone':'slab'):c.fallStone,styleDef=ROCK_STYLES[styleKey];
  const flowMat=waterKit?.flowMaterial(c)||mat('#a6d7d4',{transparent:true,opacity:style==='sheet'||style==='formal'?.78:.72,roughness:.24,metalness:.04,side:T.DoubleSide,depthWrite:false}),foamMat=mat('#e3f4ef',{transparent:true,opacity:.56,roughness:.45,depthWrite:false}),stoneMat=mat(c.wetStone?new T.Color(styleDef.color).multiplyScalar(.73):styleDef.color,{roughness:c.wetStone?.36:.94,flatShading:true,vertexColors:style!=='formal'&&!!stoneGeometry&&styleDef.shape==='slab'});
  detailStoneMaterial(stoneMat,styleKey,c.stoneDetail,c.wetStone);
  const fallGeos=Array.from({length:4},(_,i)=>style==='formal'||styleDef.shape==='block'?block:geo(styleDef.shape==='slab'&&stoneGeometry?stoneGeometry(T,(c.seed+i*7)%24):styleDef.shape==='rough'&&roughGeometry?roughGeometry(T,i,'rough'):new T.IcosahedronGeometry(.5,styleDef.shape==='round'?2:1)));
  const ring=geo(new T.TorusGeometry(1,.035,5,32));
  function slab(x,y,h,l,t,d,a,i){addMesh(fallGeos[i%4],stoneMat,at(x,y,h),[l,t,d],a);count++;}
  function ribbon(rows,offset,half){const verts=[],uv=[];let distance=0;for(let j=0;j<rows.length-1;j++){const p=rows[j],q=rows[j+1],v=[at(p.x+p.tx*(offset-half),p.y+p.ty*(offset-half),level+p.z),at(p.x+p.tx*(offset+half),p.y+p.ty*(offset+half),level+p.z),at(q.x+q.tx*(offset+half),q.y+q.ty*(offset+half),level+q.z),at(q.x+q.tx*(offset-half),q.y+q.ty*(offset-half),level+q.z)];const next=distance+Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z);const tex=[[0,distance],[1,distance],[1,next],[0,next]];for(const k of [0,1,2,0,2,3]){verts.push(...v[k].toArray());uv.push(...tex[k]);}distance=next;}const g=geo(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();const m=addMesh(g,flowMat);m.castShadow=false;m.renderOrder=126;count++;}
  // Each reach has a pool shelf at its upper end and a drop towards the lower reach.
  for(let i=0;i<nodes.length-1;i++){
   const lo=nodes[i],hi=nodes[i+1],len=Math.hypot(hi.x-lo.x,hi.y-lo.y),dx=(hi.x-lo.x)/len,dy=(hi.y-lo.y)/len,tx=-dy,ty=dx,angle=Math.atan2(-ty,tx),rise=hi.z-lo.z,lip=style==='stream'?.30:style==='sheet'||style==='formal'?.18:.42;
   const upper={x:hi.x,y:hi.y,z:hi.z+.035,tx,ty},edge={x:lo.x+dx*len*lip,y:lo.y+dy*len*lip,z:hi.z+.035,tx,ty},lower={x:lo.x,y:lo.y,z:lo.z+.035,tx,ty};
   const mx=(upper.x+edge.x)/2,my=(upper.y+edge.y)/2,deckLen=Math.max(.18,len*(1-lip)),thick=style==='steps'?.30:.42;
   const deckWidth=style==='crevice'?fw*.88:fw*1.16;
   slab(mx,my,level+hi.z-thick/2,deckWidth,thick,deckLen*1.08,angle,i);
   // Model visual retaining mass below each shelf, stopping at the waterline.
   const support=Math.max(.12,hi.z-thick);if(support>.14)slab(mx,my,level+support/2,deckWidth*.93,support,deckLen*.95,angle,i+1);
   if(c.fallBanks&&style!=='formal')for(const sign of [-1,1]){
    const off=fw*(style==='crevice'?.29:.60)*sign,t=style==='crevice'?Math.max(.9,rise*.9):Math.max(.4,rise*.62);
    slab(mx+tx*off,my+ty*off,level+hi.z+t*.20,fw*(style==='crevice'?.43:.33),t,deckLen*1.14,angle+(rng()-.5)*.36,i+2+(sign>0?1:0));
   }
   const rows=[upper,edge,lower];
   if(style==='split'){ribbon(rows,-fw*.25,fw*.17);ribbon(rows,fw*.25,fw*.17);slab(edge.x,edge.y,level+hi.z+.12,fw*.15,.36,.55,angle,i);}
   else if(style==='sheet'||style==='formal')ribbon(rows,0,fw*.43);
   else if(style==='crevice')ribbon(rows,0,fw*.115);
   else if(style==='stream')ribbon(rows,0,fw*.35);
   else if(style==='steps')ribbon(rows,0,fw*.38);
   else for(let j=0;j<7;j++)ribbon(rows,(j-3)*fw*.105,fw*.045*(.72+rng()*.35));
   if(c.fallFoam&&c.splashAmount>0){const pos=at(lo.x,lo.y,level+lo.z+.055);if(waterKit?.impact)count+=waterKit.impact(c,{position:pos,width:fw,rise,geo,seed:c.seed+i});else{const m=addMesh(ring,foamMat,pos,[fw*.28,fw*.12,1]);m.rotation.x=-Math.PI/2;m.castShadow=false;m.renderOrder=127;count++;}}
  }
 }
 if(c.pads&&c.mode!=='pondless'){const shape=new T.Shape();shape.moveTo(0,0);for(let i=0;i<=30;i++){const a=.25+i*(Math.PI*2-.52)/30;shape.lineTo(Math.cos(a)*.5,Math.sin(a)*.5);}shape.closePath();const g=geo(new T.ShapeGeometry(shape));g.rotateX(-Math.PI/2);
 const green=[mat('#6f9146',{side:T.DoubleSide}),mat('#8d9f53',{side:T.DoubleSide}),mat('#526f37',{side:T.DoubleSide})];
 for(let i=0;i<Math.min(45,Math.ceil(b.length*b.width*.12));i++){const x=b.x+(rng()-.5)*b.length*.76,y=b.y+(rng()-.5)*b.width*.76;if(!inside([x,y],points))continue;const size=.4+rng()*.8;const m=addMesh(g,green[i%3],at(x,y,level+.045),[size,1,size],rng()*6.28);m.castShadow=false;m.renderOrder=127;count++;}
 }
 if(c.bridge&&c.mode!=='pondless'){const len=b.width+1.2,w=Math.min(3,b.length*.35),n=Math.min(90,Math.ceil(len/.45)),wood=mat('#987c54',{roughness:.96}),dark=mat('#68523a');const h=Math.max(level+.55,center.y+.4);
 for(let i=0;i<n;i++){addMesh(block,wood,at(b.x,b.y-len/2+(i+.5)*len/n,h),[w,.13,len/n*.94]);count++;}
 for(const sign of [-1,1]){addMesh(block,dark,at(b.x+sign*w*.37,b.y,h-.18),[.20,.30,len]);count++;}
 }
 count+=addBogDetails(T,{items:c.bogs,center:{x:b.x,y:b.y},world,geo,mat,addMesh});
 count+=addAccessories(T,{items:c.accessories,mode:c.mode,points,center:{x:b.x,y:b.y},level,world,geo,mat,addMesh,inside,flowMaterial:waterKit?.flowMaterial(c,'jet'),waterKit,lifeMotion:c.lifeMotion});
 return count;
}
function el(tag,txt){const e=document.createElement(tag);if(txt)e.textContent=txt;return e;}
export function openPondBuilder({model,selected,onApply,settings}){
 if(document.getElementById('pondBuilderDialog'))return;
 const dialog=el('dialog');dialog.id='pondBuilderDialog';dialog.setAttribute('aria-label','Water Feature Studio');
 dialog.style.cssText='width:min(1120px,96vw);max-height:94dvh;padding:12px;border:1px solid #647668;border-radius:12px;background:#202d26;color:#e8eee6;overflow:auto';
 const css=el('style');css.textContent='#pondBuilderDialog .pb-layout{display:grid;grid-template-columns:minmax(245px,320px) minmax(0,1fr);gap:12px}#pondBuilderDialog .pb-fields{display:grid;grid-template-columns:1fr 1fr;gap:7px}#pondBuilderDialog .pb-fields label{display:grid;gap:3px;font-size:12px}#pondBuilderDialog .pb-fields input,#pondBuilderDialog .pb-fields select{width:100%;min-width:0}#pondBuilderDialog .pb-preview{height:min(54dvh,520px);min-height:250px;position:relative;overflow:hidden;background:#b9c9c4;border-radius:8px}#pondBuilderDialog .pb-row{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:8px 0}#pondBuilderDialog::backdrop{background:#101b17d9}@media(max-width:650px){#pondBuilderDialog .pb-layout{grid-template-columns:1fr}#pondBuilderDialog .pb-preview{height:38dvh;min-height:230px}}';dialog.append(css);
 const head=el('div');head.className='pb-row';const title=el('strong','Water Feature Studio · advanced 3D');title.style.flex='1';const close=el('button','Cancel');close.type='button';head.append(title,close);dialog.append(head);
 const layout=el('div');layout.className='pb-layout';const panel=el('div'),right=el('div');layout.append(panel,right);dialog.append(layout);
 const ponds=model.objects.filter(o=>o.type==='bed'&&o.feature==='pond'&&!o.seasonalState);let targetId=ponds.some(o=>o.id===selected)?selected:'',original=null,session=null,token=0,closed=false;
 let c=normalizePond(PRESETS.natural),x=model.width/2,y=model.depth/2;
 const target=el('select');target.setAttribute('aria-label','Pond to edit');const add=el('option','New pond');add.value='';target.append(add);for(const [i,o] of ponds.entries()){const b=bounds(o.points),opt=el('option','Pond '+(i+1)+' · '+b.x.toFixed(1)+', '+b.y.toFixed(1)+' ft');opt.value=o.id;target.append(opt);}panel.append(el('small','Create or edit an existing pond'),target);
 const templates=el('details');templates.open=!targetId;templates.append(el('summary','Complete designs & my templates'));panel.append(templates);let storage=null;try{storage=globalThis.localStorage;}catch{}let saved=readTemplateLibrary(storage,normalizePond,validPondOutline,bounds);
 const templateChoice=el('select'),templateDescription=el('small'),templateName=el('input'),loadTemplate=el('button','Load as new pond draft'),saveTemplate=el('button','Save current as template'),deleteTemplate=el('button','Delete saved template'),exportTemplate=el('button','Export current template'),importTemplate=el('input'),templateStatus=el('small');
 templateChoice.setAttribute('aria-label','Complete pond template');templateName.placeholder='My pond design';templateName.maxLength=80;importTemplate.type='file';importTemplate.accept='.json,application/json';importTemplate.setAttribute('aria-label','Import pond template JSON');
 const templateRow=el('div');templateRow.className='pb-row';templateRow.append(loadTemplate,deleteTemplate);const saveRow=el('div');saveRow.className='pb-row';saveRow.append(saveTemplate,exportTemplate);templates.append(templateChoice,templateDescription,templateRow,templateName,saveRow,el('small','Import template JSON'),importTemplate,templateStatus,el('small','Complete designs are original editable concepts. Saved templates stay in this browser unless exported. Loading starts a new draft; nothing is applied until Apply to landscape.'));
 function templateList(selected=''){templateChoice.replaceChildren();const blank=el('option','Choose a complete design');blank.value='';templateChoice.append(blank);const built=el('optgroup');built.label='Ready-made designs';for(const [k,v] of Object.entries(COMPLETE_TEMPLATES)){const op=el('option',v.name);op.value='built:'+k;built.append(op);}templateChoice.append(built);if(saved.length){const mine=el('optgroup');mine.label='My templates';for(const [i,v] of saved.entries()){const op=el('option',v.name);op.value='mine:'+i;mine.append(op);}templateChoice.append(mine);}templateChoice.value=selected;templateInfo();}
 function templateInfo(){const k=templateChoice.value,isMine=k.startsWith('mine:'),v=isMine?saved[Number(k.slice(5))]:COMPLETE_TEMPLATES[k.slice(6)];templateDescription.textContent=v?(isMine?'Saved complete design · '+v.design.length.toFixed(1)+' × '+v.design.width.toFixed(1)+' ft':v.description):'Select a ready-made design or one you have saved.';loadTemplate.disabled=!v;deleteTemplate.disabled=!isMine||!v;}
 templateChoice.onchange=templateInfo;
 function loadDraft(design,outline=null){target.value='';targetId='';original=outline?outline.map(p=>p.slice()):null;c=normalizePond(design);x=model.width/2;y=model.depth/2;activeVertex=-1;activeRock=-1;equipmentOverlay=false;exView.value='finished';presentationLight.value='current';fill();update();show();}
 loadTemplate.onclick=()=>{const k=templateChoice.value;if(!k)return;const v=k.startsWith('mine:')?saved[Number(k.slice(5))]:COMPLETE_TEMPLATES[k.slice(6)];if(!v)return;loadDraft(v.design,v.outline);templateStatus.textContent='Loaded '+v.name+' as a new draft. Apply when ready.';};
 function currentRecord(){const o=read();return validTemplateRecord({name:templateName.value.trim()||'My water feature',design:o.pondDesign,outline:o.points},normalizePond,validPondOutline,bounds);}
 saveTemplate.onclick=()=>{const record=currentRecord();if(!record){templateStatus.textContent='Fix the pond outline before saving.';return;}if(!templateName.value.trim()){templateStatus.textContent='Enter a template name first.';templateName.focus();return;}if(saved.length>=40){templateStatus.textContent='40-template limit reached. Export or delete an old template.';return;}const next=[...saved,record];if(!writeTemplateLibrary(storage,next)){templateStatus.textContent='Browser storage unavailable. Use Export current template.';return;}saved=next;templateList('mine:'+(saved.length-1));templateStatus.textContent='Saved '+record.name+' in this browser.';};
 deleteTemplate.onclick=()=>{const i=Number(templateChoice.value.slice(5));if(!templateChoice.value.startsWith('mine:')||!saved[i])return;const next=saved.filter((_,j)=>i!==j);if(!writeTemplateLibrary(storage,next)){templateStatus.textContent='Could not update browser storage.';return;}saved=next;templateList();templateStatus.textContent='Removed saved template. Landscape unchanged.';};
 exportTemplate.onclick=()=>{const record=currentRecord();if(!record){templateStatus.textContent='Fix the pond outline before exporting.';return;}const url=URL.createObjectURL(new Blob([JSON.stringify({format:'grg-water-feature-template',version:1,...record},null,2)],{type:'application/json'})),a=el('a');a.href=url;a.download=(record.name.replace(/[^a-z0-9_-]+/gi,'-').slice(0,70)||'pond')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);templateStatus.textContent='Template JSON prepared for download.';};
 importTemplate.onchange=async()=>{const file=importTemplate.files?.[0];importTemplate.value='';if(!file)return;try{if(file.size>500000)throw Error('Template too large');const raw=JSON.parse(await file.text());if(closed)return;if(raw.format!=='grg-water-feature-template'||raw.version!==1)throw Error('Unsupported template format');const rec=validTemplateRecord(raw,normalizePond,validPondOutline,bounds);if(!rec)throw Error('Invalid template outline or design');templateName.value=rec.name;loadDraft(rec.design,rec.outline);templateStatus.textContent='Imported '+rec.name+' as a new draft. Save to keep it in this browser.';}catch(e){templateStatus.textContent='Import failed: '+e.message;}};
 templateList();
 const fields=el('div');fields.className='pb-fields';panel.append(fields);const inputs={};
 function select(key,label,choices,fn){const l=el('label',label),e=el('select');for(const [v,name] of Object.entries(choices)){const op=el('option',name);op.value=v;e.append(op);}e.onchange=fn;l.append(e);fields.append(l);inputs[key]=e;}
 function num(key,label,min,max,step){const l=el('label',label),e=el('input');e.type='number';e.min=min;e.max=max;e.step=step;e.oninput=update;l.append(e);fields.append(l);inputs[key]=e;}
 select('preset','Basic starting shape / style',Object.fromEntries(Object.entries(PRESETS).map(([k,p])=>[k,p.name])),()=>{const p=inputs.preset.value;c=normalizePond({...PRESETS[p],preset:p,seed:c.seed,pads:c.pads,bridge:c.bridge,rocks:c.rocks,equipment:c.equipment,accessories:c.accessories,bogs:c.bogs});fill();update();});
 select('shape','Outline',{organic:'Natural irregular',rectangle:'Rectangle',oval:'Oval',kidney:'Kidney / lagoon',rounded:'Rounded rectangle',existing:'Custom / existing outline'},()=>{activeVertex=-1;update();});num('irregularity','Natural irregularity (%)',0,100,5);
 select('mode','Construction type',{'in-ground':'In-ground pond',raised:'Raised masonry pond',pondless:'Pondless waterfall'},()=>{if(inputs.mode.value==='pondless'&&Number(inputs.tiers.value)===0)inputs.tiers.value=3;update();});num('length','Length (ft)',3,100,.5);num('width','Width (ft)',3,100,.5);num('depth','Excavation / reservoir depth (ft)',.3,10,.1);num('wallHeight','Raised wall height (ft)',.5,6,.1);num('wallWidth','Wall thickness (ft)',.35,2,.05);num('freeboard','Water below wall top (ft)',.08,.75,.02);select('wallFinish','Wall finish',WALL_FINISHES,update);num('reservoirVoid','Reservoir void space (%)',10,95,5);
 select('stone','Stone border',STONES,update);num('edgeWidth','Stone width (ft)',.1,3,.1);num('edgeHeight','Stone height (ft)',.05,2,.05);num('edgePiece','Stone length (ft)',.15,8,.1);
 select('waterLook','Water appearance',{clear:'Clear / visible bottom',natural:'Natural green',dark:'Dark reflective',blue:'Blue-green'},update);num('waterRipples','Surface ripples (%)',0,100,5);num('flowSpeed','Water motion (%)',0,200,10);num('stoneDetail','Stone texture detail (%)',0,100,5);num('splashAmount','Splash and foam (%)',0,100,5);num('bottomGravel','Submerged gravel accents (%)',0,100,5);num('caustics','Underwater light patterns (%)',0,100,5);num('lifeMotion','Aquatic life movement (%)',0,100,5);select('fallStyle','Waterfall style',FALL_STYLES,update);num('tiers','Waterfall tiers',0,8,1);num('fallHeight','Total fall (ft)',.3,12,.1);num('fallWidth','Fall width (ft)',.75,16,.25);num('fallRun','Channel length (ft; 0 = auto)',0,45,.5);num('fallAngle','Direction offset (°)',-45,45,5);num('fallBend','Channel bend (ft; 0 = auto)',-12,12,.5);select('fallStone','Waterfall stone',{auto:'Match pond edging',...Object.fromEntries(Object.entries(ROCK_STYLES).map(([k,p])=>[k,p.name]))},update);select('side','Waterfall side',{north:'North / top',east:'East / right',south:'South / bottom',west:'West / left'},update);num('seed','Variation seed',1,999999,1);
 num('x','Site center X (ft)',0,model.width,.5);num('y','Site center Y (ft)',0,model.depth,.5);
 for(const [k,label] of [['pads','Decorative lily pads'],['bridge','Wood plank crossing'],['fallBanks','Waterfall bank rocks'],['fallFoam','Waterfall foam and spray'],['wetStone','Wet waterfall and submerged stone finish']]){const l=el('label'),e=el('input');e.type='checkbox';e.onchange=update;inputs[k]=e;l.append(e,document.createTextNode(label));fields.append(l);}
 const row=el('div');row.className='pb-row';const preview=el('button','Refresh 3D preview'),apply=el('button','Apply to landscape');apply.className='primary';row.append(preview,apply);panel.append(row);
 const construction=el('details');construction.open=true;construction.append(el('summary','Excavation profile & construction view'));
 const constructionFields=el('div');constructionFields.className='pb-fields';construction.append(constructionFields);
 const exFields={};function exSelect(k,label,options){const l=el('label',label),e=el('select');for(const [key,name] of Object.entries(options)){const op=el('option',name);op.value=key;e.append(op);}l.append(e);constructionFields.append(l);exFields[k]=e;e.onchange=()=>{c.excavation[k]=e.value;update();};}
 function exNum(k,label,min,max,step,percent=false){const l=el('label',label),e=el('input');e.type='number';e.min=min;e.max=max;e.step=step;l.append(e);constructionFields.append(l);exFields[k]=e;e.onchange=()=>{const n=Number(e.value);if(e.value!==''&&Number.isFinite(n))c.excavation[k]=percent?n/100:n;update();};}
 exSelect('kind','Basin profile',{legacy:'Original smooth basin',slope:'Gradual sloping bank',steep:'Steep-sided basin',shelf:'One underwater shelf',double:'Two underwater shelves'});
 exNum('bankWidth','Bank transition (ft)',.15,12,.1);exNum('shelfWidth','First shelf width (ft)',.25,12,.25);exNum('shelfDepth','First shelf depth (% of max)',5,85,5,true);exNum('secondWidth','Second shelf width (ft)',.25,12,.25);exNum('secondDepth','Second shelf depth (% of max)',10,95,5,true);
 const section=document.createElementNS('http://www.w3.org/2000/svg','svg');section.setAttribute('viewBox','0 0 340 180');section.setAttribute('aria-label','Representative pond construction cross-section');section.style.cssText='width:100%;display:block;background:#17251e;border-radius:6px';construction.append(section);
 const modeLabel=el('label'),exView=el('select');for(const [v,n] of [['finished','Finished water feature'],['excavation','Exposed excavation'],['underlayment','Underlayment illustration'],['liner','Liner illustration']]){const op=el('option',n);op.value=v;exView.append(op);}modeLabel.append(document.createTextNode('3D preview mode '),exView);construction.append(modeLabel,el('small','Cross-section is a representative flat-grade section, not a structural drawing. Shelf widths auto-compress to fit the pond. Preview layer colors are illustrative; thickness is not modeled.'));panel.append(construction);
 function sectionDraw(o){const enabled=c.mode==='in-ground';construction.style.display=enabled?'':'none';if(!enabled){exView.value='finished';return;}const a=c.excavation;for(const [k,e] of Object.entries(exFields)){e.value=k.endsWith('Depth')?Math.round(a[k]*100):a[k];e.closest('label').style.display=k==='kind'||k==='bankWidth'&&['slope','shelf','double'].includes(a.kind)||['shelfWidth','shelfDepth'].includes(k)&&['shelf','double'].includes(a.kind)||['secondWidth','secondDepth'].includes(k)&&a.kind==='double'?'':'none';}
 const b=bounds(o.points),w=Math.min(b.length,b.width),nodes=excavationProfile(a,w,c.depth),ns='http://www.w3.org/2000/svg',X=t=>26+t/w*288,Y=d=>35+d/c.depth*108;
 function add(tag,attrs,str){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(str)e.textContent=str;section.append(e);}
 const samples=Array.from({length:101},(_,i)=>{const t=w*i/100;return [X(t),Y(excavationDepthAt(nodes,Math.min(t,w-t),a.kind==='legacy'))];}),d='M'+samples.map(p=>p.join(',')).join('L');section.replaceChildren();add('path',{d:d+'L314,165L26,165Z',fill:'#8b7056'});const wl=Y(Math.min(.15,c.depth*.15));const wet=samples.filter(p=>p[1]>=wl);if(wet.length)add('path',{d:'M'+wet[0][0]+','+wl+'L'+wet.map(p=>p.join(',')).join('L')+'L'+wet.at(-1)[0]+','+wl+'Z',fill:'#4a8890',opacity:'.78'});add('path',{d,fill:'none',stroke:'#c5b9a5','stroke-width':5});add('path',{d,fill:'none',stroke:'#252b29','stroke-width':2.3});add('path',{d:'M26 '+wl+'H314',stroke:'#b4e0de','stroke-dasharray':'4 3'});add('text',{x:26,y:20,fill:'#dce5d8','font-size':11},w.toFixed(1)+' ft representative width');add('text',{x:170,y:157,fill:'#f2e6d4','font-size':11,'text-anchor':'middle'},c.depth.toFixed(2)+' ft maximum excavation');for(let i=1;i<nodes.length;i++){const [x,z]=nodes[i];if(i<nodes.length-1&&nodes[i+1][1]===z){const cx=X((x+nodes[i+1][0])/2);add('text',{x:cx,y:Y(z)-5,fill:'#fff2d6','font-size':9,'text-anchor':'middle'},(nodes[i+1][0]-x).toFixed(1)+"′ @ "+z.toFixed(1)+"′");}}
 }
 exView.onchange=()=>{equipmentOverlay=false;show();};
 let equipmentOverlay=false;const equipmentUI=mountEquipmentEditor({host:panel,get:()=>c.equipment,set:e=>{c.equipment=normalizeEquipment(e);update();},getOutline:()=>read().points,onPreview:on=>{equipmentOverlay=on;exView.value='finished';show();}});
 const presentationLabel=el('label','Preview lighting'),presentationLight=el('select');for(const [v,n] of [['current','Use landscape lighting'],['day','Daylight'],['evening','Golden hour'],['dusk','Dusk'],['night','Night']]){const op=el('option',n);op.value=v;presentationLight.append(op);}presentationLabel.append(presentationLight);panel.append(presentationLabel);presentationLight.onchange=()=>show();
 const bogUI=mountBogEditor({host:panel,get:()=>c.bogs,set:a=>{c.bogs=normalizeBogs(a);update();},getOutline:()=>read().points});
 const accessoryUI=mountAccessories({host:panel,get:()=>c.accessories,set:a=>{c.accessories=normalizeAccessories(a);update();},getOutline:()=>read().points,getDepth:(x,y)=>{const o=read();return plantingDepthAt(o.points,o.pondDesign,x,y);}});
 const quantities=el('div');quantities.style.cssText='font-size:12px;line-height:1.55;white-space:pre-line;border-top:1px solid #526456;padding-top:8px';panel.append(quantities);
 const host=el('div');host.className='pb-preview';right.append(host);
 const outlinePanel=el('details');outlinePanel.open=true;outlinePanel.append(el('summary','Outline editor · drag corners, insert or remove points'));
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 190');svg.setAttribute('aria-label','Pond outline editing plan');svg.setAttribute('tabindex','0');svg.style.cssText='display:block;width:100%;max-height:210px;background:#17251e;border:1px solid #586a5d;border-radius:6px;touch-action:none';
 const controls=el('div');controls.className='pb-row';const insert=el('button','Insert after selected'),del=el('button','Remove selected'),vertexNote=el('small');controls.append(insert,del,vertexNote);outlinePanel.append(svg,controls,el('small','Click a corner to select it. Drag to reshape, or use arrow keys on the plan to move it 3 inches. Refresh 3D preview to see changes.'));right.append(outlinePanel);
 let activeVertex=-1,dragVertex=null,frame=null;
 function setCustom(pts){original=pts.map(p=>p.slice());const b=bounds(original);x=b.x;y=b.y;c=normalizePond({...c,shape:'existing',length:b.length,width:b.width});fill();}
 function drawOutline(o){const pts=o.points,b=bounds(pts);if(!dragVertex){const falls=waterfallLayout(pts,c),extent=falls.nodes.reduce((a,p)=>[Math.max(a[0],Math.abs(p.x-b.x)+falls.width/2),Math.max(a[1],Math.abs(p.y-b.y)+falls.width/2)],[b.length/2,b.width/2]);frame={x:b.x,y:b.y,k:Math.min(143/Math.max(extent[0],1.5),71/Math.max(extent[1],1.5))};}const {x:cx,y:cy,k}=frame;const map=p=>[170+(p[0]-cx)*k,95+(p[1]-cy)*k];svg.replaceChildren();const poly=document.createElementNS(ns,'polygon');poly.setAttribute('points',pts.map(p=>map(p).join(',')).join(' '));poly.setAttribute('fill','#426c68');poly.setAttribute('stroke',validPondOutline(pts)?'#b6d2bb':'#f39a85');poly.setAttribute('stroke-width','2');svg.append(poly);const falls=waterfallLayout(pts,c);if(falls.nodes.length){const line=document.createElementNS(ns,'polyline');line.setAttribute('points',falls.nodes.map(p=>map([p.x,p.y]).join(',')).join(' '));line.setAttribute('fill','none');line.setAttribute('stroke','#9dd7d7');line.setAttribute('stroke-width','3');line.setAttribute('stroke-dasharray','5 3');svg.append(line);}for(const [i,p] of pts.entries()){const [px,py]=map(p),dot=document.createElementNS(ns,'circle');dot.setAttribute('cx',px);dot.setAttribute('cy',py);dot.setAttribute('r',i===activeVertex?5.5:3.6);dot.setAttribute('fill',i===activeVertex?'#f3d39b':'#e2e9d9');dot.setAttribute('stroke','#263b33');dot.dataset.vertex=i;svg.append(dot);}insert.disabled=activeVertex<0||pts.length>=512;del.disabled=activeVertex<0||pts.length<=3;vertexNote.textContent=pts.length+' corners'+(activeVertex>=0?' · selected '+(activeVertex+1):'');}
 function localPoint(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();if(!m)return null;const q=p.matrixTransform(m.inverse());return [frame.x+(q.x-170)/frame.k,frame.y+(q.y-95)/frame.k];}
 svg.addEventListener('pointerdown',e=>{if(e.button!==0||!frame)return;const p=localPoint(e);if(!p)return;const o=read(),ds=o.points.map(q=>Math.hypot(q[0]-p[0],q[1]-p[1])*frame.k),i=ds.indexOf(Math.min(...ds));if(ds[i]>13)return;e.preventDefault();activeVertex=i;dragVertex={id:e.pointerId,pts:o.points.map(q=>q.slice()),start:p};svg.setPointerCapture(e.pointerId);svg.focus();drawOutline(o);});
 svg.addEventListener('pointermove',e=>{if(dragVertex?.id!==e.pointerId)return;const p=localPoint(e);if(!p)return;const pts=dragVertex.pts.map(q=>q.slice()),a=pts[activeVertex];a[0]+=p[0]-dragVertex.start[0];a[1]+=p[1]-dragVertex.start[1];const b=bounds(pts);if(b.length<3||b.width<3||b.length>100||b.width>100||!pts.every(q=>q[0]>=0&&q[0]<=model.width&&q[1]>=0&&q[1]<=model.depth))return;setCustom(pts);update();});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(name,e=>{if(dragVertex?.id!==e.pointerId)return;dragVertex=null;update();});
 svg.addEventListener('keydown',e=>{const d={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.25],ArrowDown:[0,.25]}[e.key];if(!d||activeVertex<0)return;e.preventDefault();e.stopPropagation();const pts=read().points;pts[activeVertex]=pts[activeVertex].map((v,i)=>v+d[i]);const b=bounds(pts);if(b.length<3||b.width<3||b.length>100||b.width>100||!pts.every(q=>q[0]>=0&&q[0]<=model.width&&q[1]>=0&&q[1]<=model.depth))return;setCustom(pts);update();});
 insert.onclick=()=>{const pts=read().points;if(activeVertex<0||pts.length>=512)return;const a=pts[activeVertex],b=pts[(activeVertex+1)%pts.length];pts.splice(++activeVertex,0,[(a[0]+b[0])/2,(a[1]+b[1])/2]);setCustom(pts);update();};
 del.onclick=()=>{const pts=read().points;if(activeVertex<0||pts.length<=3)return;pts.splice(activeVertex,1);const b=bounds(pts);if(b.length<3||b.width<3)return;activeVertex=Math.min(activeVertex,pts.length-1);setCustom(pts);update();};const status=el('p');status.setAttribute('role','status');right.append(status,el('small','Orbit with drag, zoom with scroll or pinch where supported. Edit fields, then refresh preview. The full site updates only after Apply.'));
 const rockPanel=el('details');rockPanel.open=true;rockPanel.append(el('summary','Individual stonework · manual accents'));
 const rockList=el('select');rockList.setAttribute('aria-label','Select individual rock');rockList.style.width='100%';rockPanel.append(rockList);
 const rockSvg=document.createElementNS(ns,'svg');rockSvg.setAttribute('viewBox','0 0 340 190');rockSvg.setAttribute('aria-label','Rock placement plan');rockSvg.style.cssText='width:100%;max-height:210px;display:block;background:#17251e;border-radius:6px;touch-action:none';rockPanel.append(rockSvg);
 const rockFields=el('div');rockFields.className='pb-fields';rockPanel.append(rockFields);const rf={};let activeRock=-1,rockFrame=null,rockDrag=null;
 function rockField(k,label,lo,hi,step){const l=el('label',label),e=el('input');e.type='number';e.min=lo;e.max=hi;e.step=step;l.append(e);rockFields.append(l);rf[k]=e;e.onchange=()=>{if(activeRock<0)return;const n=Number(e.value);if(!Number.isFinite(n)||e.value===''){syncRocks(read());return;}c.rocks[activeRock][k]=n;update();};}
 const kindLabel=el('label','Rock type'),kind=el('select');for(const [key,p] of Object.entries(ROCK_STYLES)){const op=el('option',p.name);op.value=key;kind.append(op);}kindLabel.append(kind);rockFields.append(kindLabel);rf.kind=kind;kind.onchange=()=>{if(activeRock>=0){c.rocks[activeRock].kind=kind.value;update();}};
 rockField('x','X from center (ft)',-70,70,.1);rockField('y','Y from center (ft)',-70,70,.1);rockField('length','Length (ft)',.15,15,.1);rockField('width','Width (ft)',.15,15,.1);rockField('height','Thickness / height (ft)',.1,8,.1);rockField('bottom','Base vs waterline (ft)',-10,12,.1);rockField('angle','Rotation (°)',-360,360,5);rockField('seed','Shape variation',1,999999,1);
 const rr=el('div');rr.className='pb-row';const addRock=el('button','Add rock'),copyRock=el('button','Duplicate'),deleteRock=el('button','Delete rock');rr.append(addRock,copyRock,deleteRock);rockPanel.append(rr,el('small','Select or drag a rock in this plan. Negative base height submerges the stone; positive height raises it. Choose no stone border for fully manual edging. Rocks retain their offsets when the pond moves. Refresh the 3D preview.'));right.append(rockPanel);
 function syncRocks(o){if(activeRock>=c.rocks.length)activeRock=c.rocks.length-1;rockList.replaceChildren();const blank=el('option','Select a rock');blank.value='-1';rockList.append(blank);for(const [i,a] of c.rocks.entries()){const op=el('option',(i+1)+'. '+ROCK_STYLES[a.kind].name);op.value=i;rockList.append(op);}rockList.value=String(activeRock);const a=c.rocks[activeRock];for(const [k,e] of Object.entries(rf)){e.disabled=!a;if(a)e.value=a[k];}addRock.disabled=c.rocks.length>=120;copyRock.disabled=!a||addRock.disabled;deleteRock.disabled=!a;drawRocks(o);}
 function drawRocks(o){const b=bounds(o.points),rs=rockPositions(o.points,c.rocks);if(!rockDrag){const extent=rs.reduce((a,p)=>[Math.max(a[0],Math.abs(p.x)+Math.max(p.length,p.width)/2),Math.max(a[1],Math.abs(p.y)+Math.max(p.length,p.width)/2)],[b.length/2,b.width/2]);rockFrame={x:b.x,y:b.y,k:Math.min(143/Math.max(extent[0],1.5),71/Math.max(extent[1],1.5))};}const {x:cx,y:cy,k}=rockFrame,map=p=>[170+(p[0]-cx)*k,95+(p[1]-cy)*k];rockSvg.replaceChildren();const poly=document.createElementNS(ns,'polygon');poly.setAttribute('points',o.points.map(p=>map(p).join(',')).join(' '));poly.setAttribute('fill','#426c68');poly.setAttribute('stroke','#b6d2bb');rockSvg.append(poly);for(const [i,a] of rs.entries()){const [px,py]=map([a.siteX,a.siteY]),g=document.createElementNS(ns,'g'),shape=document.createElementNS(ns,ROCK_STYLES[a.kind].shape==='block'?'rect':'ellipse');g.setAttribute('transform','translate('+px+' '+py+') rotate('+a.angle+')');if(shape.tagName.toLowerCase()==='rect'){shape.setAttribute('x',-a.length*k/2);shape.setAttribute('y',-a.width*k/2);shape.setAttribute('width',a.length*k);shape.setAttribute('height',a.width*k);}else{shape.setAttribute('rx',Math.max(3,a.length*k/2));shape.setAttribute('ry',Math.max(3,a.width*k/2));}shape.setAttribute('fill',ROCK_STYLES[a.kind].color);shape.setAttribute('fill-opacity',a.bottom+a.height<0?.45:.92);shape.setAttribute('stroke',i===activeRock?'#ffe1a3':'#51493f');shape.setAttribute('stroke-width',i===activeRock?'2.5':'1');shape.dataset.rock=i;g.append(shape);rockSvg.append(g);}}
 function rockPoint(e){const p=rockSvg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=rockSvg.getScreenCTM();if(!m||!rockFrame)return null;const q=p.matrixTransform(m.inverse());return [rockFrame.x+(q.x-170)/rockFrame.k,rockFrame.y+(q.y-95)/rockFrame.k];}
 rockSvg.addEventListener('pointerdown',e=>{const i=Number(e.target.dataset?.rock),p=rockPoint(e);if(e.button!==0||!p||!Number.isInteger(i)||!c.rocks[i])return;e.preventDefault();activeRock=i;rockDrag={id:e.pointerId,start:p,x:c.rocks[i].x,y:c.rocks[i].y};rockSvg.setPointerCapture(e.pointerId);update();});
 rockSvg.addEventListener('pointermove',e=>{if(rockDrag?.id!==e.pointerId)return;const p=rockPoint(e);if(!p||!c.rocks[activeRock])return;c.rocks[activeRock].x=cap(rockDrag.x+p[0]-rockDrag.start[0],-70,70,0);c.rocks[activeRock].y=cap(rockDrag.y+p[1]-rockDrag.start[1],-70,70,0);update();});
 for(const event of ['pointerup','pointercancel','lostpointercapture'])rockSvg.addEventListener(event,e=>{if(rockDrag?.id===e.pointerId){rockDrag=null;update();}});
 rockList.onchange=()=>{activeRock=Number(rockList.value);update();};
 addRock.onclick=()=>{if(c.rocks.length>=120)return;const o=read(),b=bounds(o.points),p=o.points[Math.floor(o.points.length/4)];c.rocks.push(normalizeRocks([{kind:'slab',x:p[0]-b.x,y:p[1]-b.y,seed:c.seed+c.rocks.length+1}])[0]);activeRock=c.rocks.length-1;update();};
 copyRock.onclick=()=>{if(activeRock<0||c.rocks.length>=120)return;const a=c.rocks[activeRock];c.rocks.push({...a,x:cap(a.x+.5,-70,70,0),y:cap(a.y+.5,-70,70,0)});activeRock=c.rocks.length-1;update();};
 deleteRock.onclick=()=>{if(activeRock<0)return;c.rocks.splice(activeRock,1);activeRock=Math.min(activeRock,c.rocks.length-1);update();};
 function fill(){for(const [k,e] of Object.entries(inputs)){if(e.type==='checkbox')e.checked=!!c[k];else e.value=k==='x'?x:k==='y'?y:c[k];}inputs.shape.querySelector('option[value="existing"]').disabled=!original;if(!original&&inputs.shape.value==='existing')inputs.shape.value='organic';}
 function read(){const v={rocks:c.rocks,excavation:c.excavation,equipment:c.equipment,accessories:c.accessories,bogs:c.bogs};for(const [k,e] of Object.entries(inputs))v[k]=e.type==='checkbox'?e.checked:e.value;c=normalizePond(v);x=cap(v.x,0,model.width,model.width/2);y=cap(v.y,0,model.depth,model.depth/2);return pondObject(c,x,y,original,targetId||'pond-preview');}
 function fits(o){const p=o.points;return p.every(([a,b])=>a>=0&&b>=0&&a<=model.width&&b<=model.depth)&&validPondOutline(p)&&bogsFit(o.pondDesign.bogs,bounds(p),model.width,model.depth);}
 function update(){const o=read(),q=estimatePond(o.points,c),fmt=n=>Math.round(n).toLocaleString();const raised=c.mode==='raised',hidden=c.mode==='pondless';for(const k of ['wallHeight','wallWidth','freeboard','wallFinish'])inputs[k].closest('label').style.display=raised?'':'none';inputs.reservoirVoid.closest('label').style.display=hidden?'':'none';inputs.depth.closest('label').style.display=raised?'none':'';inputs.pads.closest('label').style.display=hidden?'none':'';inputs.bridge.closest('label').style.display=hidden?'none':'';quantities.textContent='Planning quantities (approx.)\nWater footprint: '+fmt(q.area)+' sq ft\nShoreline: '+fmt(q.perimeter)+' ft\nWater volume: '+fmt(q.gallonsLow)+'–'+fmt(q.gallonsHigh)+' gal\nExcavation: '+q.excavationLow.toFixed(1)+'–'+q.excavationHigh.toFixed(1)+' yd³\nLiner: '+q.linerLength.toFixed(1)+' × '+q.linerWidth.toFixed(1)+' ft ('+fmt(q.linerArea)+' sq ft)\nEdge pieces: ~'+fmt(q.edgePieces)+' | Manual rocks: '+c.rocks.length+' | Cascade run: '+waterfallLayout(o.points,c).run.toFixed(1)+' ft'+(raised?'\nWall face: '+fmt(q.wallFace)+' sq ft | Nominal wall volume: '+q.wallVolume.toFixed(1)+' yd³\nWater depth above grade: '+raisedWaterDepth(c).toFixed(2)+' ft. Flat-grade prism estimate; excludes foundations and slope adjustments.':hidden?'\nGross reservoir: '+fmt(q.reservoirGross)+' gal | Estimated void storage: '+fmt(q.reservoirStorage)+' gal\nReservoir is hidden below gravel; void percentage is user assumed, not a pump sizing result.':q.profile?'\nProfile-based sampled volume; wet area ~'+fmt(q.profile.wet)+' sq ft. Flat-grade approximation.':'\nVolume assumes 50–80% of maximum-depth prism.')+'\nUnderlayment: ~'+fmt(q.underlaymentArea)+' sq ft'+'\nLiner includes 1 ft allowance on each side; excludes falls and overlap. Verify all dimensions on site.';sectionDraw(o);equipmentUI.refresh();accessoryUI.refresh();bogUI.refresh();if(activeVertex>=o.points.length)activeVertex=-1;drawOutline(o);syncRocks(o);apply.disabled=!fits(o)||closed;preview.disabled=!fits(o)||closed;status.textContent=fits(o)?'Changes ready. Refresh preview to see them.':'Pond or bog is outside the site, or pond outline is invalid. Adjust position or dimensions.';}
 function choose(){activeVertex=-1;activeRock=-1;equipmentOverlay=false;targetId=target.value;const old=ponds.find(p=>p.id===targetId);if(old){original=old.points.map(p=>p.slice());const b=bounds(original);x=b.x;y=b.y;c=normalizePond({...old.pondDesign,shape:'existing',length:b.length,width:b.width,depth:old.pondDesign?.depth||old.basinDepth||2,stone:old.pondDesign?.mode==='raised'?old.pondDesign.stone:old.edging?.kind||'none',edgeWidth:old.edging?.width??old.pondDesign?.edgeWidth,edgeHeight:old.edging?.height??old.pondDesign?.edgeHeight,edgePiece:old.edging?.piece??old.pondDesign?.edgePiece,tiers:old.pondDesign?.tiers||0});}else{original=null;c=normalizePond(PRESETS.natural);x=model.width/2;y=model.depth/2;}fill();update();}
 async function show(){const o=read();if(!fits(o))return;const id=++token;session?.dispose();session=null;host.replaceChildren();status.textContent='Building isolated 3D preview…';preview.disabled=true;
 try{const mod=await import('./studio-three.js?v=pond16');if(closed||id!==token)return;const b=bounds(o.points),margin=Math.max(8,c.fallHeight+c.fallWidth+4,waterfallLayout(o.points,c).run+Math.abs(c.fallBend)+c.fallWidth+4,...(equipmentOverlay?c.equipment.items.map(a=>Math.max(Math.abs(a.x)-b.length/2,Math.abs(a.y)-b.width/2,0)+Math.max(a.length,a.width)/2+3):[]),...c.accessories.map(a=>Math.max(Math.abs(a.x)-b.length/2,Math.abs(a.y)-b.width/2,0)+a.size*Math.sqrt(a.count)+3),...c.bogs.map(a=>Math.max(Math.abs(a.x),Math.abs(a.y))+Math.hypot(a.length,a.width)/2+3),...c.rocks.map(a=>Math.max(Math.abs(a.x)-b.length/2,Math.abs(a.y)-b.width/2,0)+Math.max(a.length,a.width)/2+3)),w=Math.max(20,b.length+2*margin),d=Math.max(20,b.width+2*margin);o.points=o.points.map(p=>[p[0]-b.x+w/2,p[1]-b.y+d/2]);const mount=el('div');mount.style.cssText='position:absolute;inset:0';host.append(mount);const result=await mod.openStudio({host:mount,status,model:{version:1,width:w,depth:d,objects:[o]},plants:{},settings:{...settings,detail:'standard',lighting:presentationLight.value==='current'?settings.lighting:{...settings.lighting,style:presentationLight.value,az:265,alt:presentationLight.value==='day'?50:12},background:{...settings.background,preset:'none',density:0,animate:c.flowSpeed>0||c.lifeMotion>0},prototypes:false,pondConstructionView:c.mode==='in-ground'?exView.value:'finished',pondEquipmentOverlay:equipmentOverlay},editing:{mode:'orbit'},helpers:{elevation:()=>0,bedPoints:p=>p.points,surfaceColor:()=> '#6a9fa7',surfaceKind:()=>null,style:()=>'',appearance:()=>null}});if(closed||id!==token){result.dispose();return;}session=result;status.textContent='3D preview ready. Waterfalls and accessories are conceptual.';}catch(e){if(!closed&&id===token)status.textContent='3D preview unavailable: '+(e.message||'WebGL or network error')+'. You can still apply the plan.';}finally{if(!closed&&id===token)preview.disabled=!fits(read());}}
 target.onchange=choose;preview.onclick=show;close.onclick=()=>dialog.close();apply.onclick=()=>{const o=read();if(!fits(o))return;try{onApply(o,targetId);dialog.close();}catch(e){status.textContent=e.message||'Could not apply pond';}};
 dialog.addEventListener('close',()=>{closed=true;token++;session?.dispose();dialog.remove();},{once:true});document.body.append(dialog);dialog.showModal();target.value=targetId;choose();show();
}
