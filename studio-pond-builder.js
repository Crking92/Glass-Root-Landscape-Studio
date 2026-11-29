/* Original, dependency-free pond geometry and editor; feet throughout. */
export const PRESETS={
 natural:{name:'Natural limestone',shape:'organic',length:16,width:11,depth:2.5,stone:'fieldlimestone',edgeWidth:1.4,edgeHeight:.55,edgePiece:2,tiers:2,fallHeight:2,fallWidth:3},
 formal:{name:'Formal water garden',shape:'rectangle',length:22,width:13,depth:2.5,stone:'limestone',edgeWidth:1,edgeHeight:.35,edgePiece:2.4,tiers:0,fallHeight:1.5,fallWidth:3},
 sandstone:{name:'Woodland sandstone',shape:'organic',length:14,width:10,depth:2,stone:'fieldsandstone',edgeWidth:1.5,edgeHeight:.5,edgePiece:2.1,tiers:3,fallHeight:2.5,fallWidth:2.5},
 compact:{name:'Compact courtyard pond',shape:'oval',length:8,width:6,depth:1.5,stone:'riverrock',edgeWidth:.65,edgeHeight:.32,edgePiece:.8,tiers:1,fallHeight:1,fallWidth:1.5}
};
const STONES={fieldlimestone:'Jagged limestone slabs',fieldsandstone:'Jagged sandstone slabs',stacklimestone:'Stacked limestone',stacksandstone:'Stacked sandstone',limestone:'Fitted limestone',sandstone:'Fitted sandstone',riverrock:'Rounded river rock',none:'No stone border'};
const cap=(v,a,b,f)=>Number.isFinite(Number(v))&&v!==''?Math.max(a,Math.min(b,Number(v))):f;
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
export function normalizePond(v={}){
 const p=PRESETS[own(PRESETS,v?.preset)?v.preset:'natural'];
 return {preset:own(PRESETS,v?.preset)?v.preset:'natural',shape:['organic','rectangle','oval','kidney','rounded','existing'].includes(v?.shape)?v.shape:p.shape,
 irregularity:cap(v?.irregularity,0,100,55),length:cap(v?.length,3,100,p.length),width:cap(v?.width,3,100,p.width),depth:cap(v?.depth,.3,10,p.depth),stone:own(STONES,v?.stone)?v.stone:p.stone,
 edgeWidth:cap(v?.edgeWidth,.1,3,p.edgeWidth),edgeHeight:cap(v?.edgeHeight,.05,2,p.edgeHeight),edgePiece:cap(v?.edgePiece,.15,8,p.edgePiece),
 tiers:Math.round(cap(v?.tiers,0,5,p.tiers)),fallHeight:cap(v?.fallHeight,.3,6,p.fallHeight),fallWidth:cap(v?.fallWidth,.75,10,p.fallWidth),
 side:['north','east','south','west'].includes(v?.side)?v.side:'north',pads:v?.pads===true,bridge:v?.bridge===true,seed:Math.round(cap(v?.seed,1,999999,42))};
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
export function estimatePond(pts,config){
 const c=normalizePond(config),b=bounds(pts);let area=0,perimeter=0;
 for(let i=0;i<pts.length;i++){const a=pts[i],z=pts[(i+1)%pts.length];area+=a[0]*z[1]-z[0]*a[1];perimeter+=Math.hypot(a[0]-z[0],a[1]-z[1]);}
 area=Math.abs(area)/2;const linerLength=b.length+2*c.depth+2,linerWidth=b.width+2*c.depth+2;
 return {area,perimeter,gallonsLow:area*c.depth*.5*7.48052,gallonsHigh:area*c.depth*.8*7.48052,excavationLow:area*c.depth*.5/27,excavationHigh:area*c.depth*.8/27,linerLength,linerWidth,linerArea:linerLength*linerWidth,edgePieces:c.stone==='none'?0:Math.ceil(perimeter/c.edgePiece)*(c.stone.startsWith('stack')?2:1)};
}
export function pondObject(config,x,y,original,id='pond-preview'){
 const c=normalizePond(config),points=outlineFor(c,x,y,original);
 const o={id,type:'bed',feature:'pond',points,smooth:false,basinDepth:c.depth,pondDesign:c};
 if(c.stone!=='none')o.edging={kind:c.stone,width:c.edgeWidth,height:c.edgeHeight,piece:c.edgePiece};
 return o;
}
function inside(p,pts){let hit=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const a=pts[i],b=pts[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
function random(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
// The same assemblies are used by the full landscape and isolated preview.
// Waterfall ribbons are illustrative geometry, not a hydraulic simulation.
export function addPondDetails(T,{o,points,level,world,geo,mat,addMesh,stoneGeometry}){
 if(!o.pondDesign||points.length<3||!Number.isFinite(level))return 0;
 const c=normalizePond(o.pondDesign),b=bounds(points),rng=random(c.seed),center=world(b.x,b.y),at=(x,y,h)=>{const p=world(x,y);p.y=h;return p;};let count=0;
 const rockColor=c.stone.includes('sandstone')?'#ac8265':c.stone==='riverrock'?'#a29e90':'#c9bfa6';
 const stone=Array.from({length:5},(_,i)=>geo(stoneGeometry?stoneGeometry(T,(c.seed+i*7)%24):new T.IcosahedronGeometry(.5,1)));
 const stoneM=Array.from({length:5},(_,i)=>mat(new T.Color(rockColor).multiplyScalar(.81+i*.075),{roughness:.94,flatShading:true,vertexColors:!!stoneGeometry}));
 const block=geo(new T.BoxGeometry(1,1,1));
 function rock(x,y,h,w,t,d,a,i){addMesh(stone[i%5],stoneM[i%5],at(x,y,h),[w,t,d],a);count++;}
 if(c.tiers){
  const dirs={north:[0,-1],east:[1,0],south:[0,1],west:[-1,0]},[dx,dy]=dirs[c.side],tx=-dy,ty=dx;
  // Find the last point inside the pond along the selected cardinal ray.
  let last=0,reach=Math.hypot(b.length,b.width);
  for(let i=0;i<=160;i++){const d=reach*i/160;if(inside([b.x+dx*d,b.y+dy*d],points))last=d;}
  const rx=b.x+dx*last,ry=b.y+dy*last,fw=Math.min(c.fallWidth,Math.min(b.length,b.width)*.75),step=Math.max(.7,fw*.36),rise=c.fallHeight/c.tiers;
  const angle=Math.atan2(-ty,tx),water=mat('#a8d9d9',{transparent:true,opacity:.62,roughness:.23,metalness:.05,side:T.DoubleSide,depthWrite:false});
  const foam=mat('#e2f3ef',{transparent:true,opacity:.55,roughness:.45,depthWrite:false});
  for(let i=0;i<c.tiers;i++){
   const d=i*step-step*.23,x=rx+dx*d,y=ry+dy*d,h=level+(i+1)*rise;
   rock(x,y,h-.20,fw*1.18,.48,step*1.22,angle,i);
   for(const sign of [-1,1])rock(x+tx*fw*.53*sign,y+ty*fw*.53*sign,h-rise*.48,fw*.43,Math.max(.48,rise*1.22),step*1.38,angle+(rng()-.5)*.5,i+2);
   for(let j=0;j<9;j++){
    const u=(j-4)*fw*.082,sw=fw*.043*(.7+rng()*.55),p=[x+tx*u,y+ty*u],q=[x-dx*step*.84+tx*u,y-dy*step*.84+ty*u],verts=[];
    const corners=[[p[0]-tx*sw,p[1]-ty*sw,h+.035],[p[0]+tx*sw,p[1]+ty*sw,h+.035],[q[0]+tx*sw,q[1]+ty*sw,h-rise+.035],[q[0]-tx*sw,q[1]-ty*sw,h-rise+.035]].map(v=>at(v[0],v[1],v[2]));
    for(const k of [0,1,2,0,2,3])verts.push(...corners[k].toArray());
    const g=geo(new T.BufferGeometry());g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.computeVertexNormals();const m=addMesh(g,water);m.castShadow=false;m.renderOrder=126;count++;
   }
  }
  const ring=geo(new T.TorusGeometry(1,.035,5,32));for(let i=0;i<3;i++){const m=addMesh(ring,foam,at(rx-dx*step*.95,ry-dy*step*.95,level+.025+i*.005),[fw*.24+i*.17,fw*.16+i*.12,1]);m.rotation.x=-Math.PI/2;m.castShadow=false;count++;}
 }
 if(c.pads){const shape=new T.Shape();shape.moveTo(0,0);for(let i=0;i<=30;i++){const a=.25+i*(Math.PI*2-.52)/30;shape.lineTo(Math.cos(a)*.5,Math.sin(a)*.5);}shape.closePath();const g=geo(new T.ShapeGeometry(shape));g.rotateX(-Math.PI/2);
 const green=[mat('#6f9146',{side:T.DoubleSide}),mat('#8d9f53',{side:T.DoubleSide}),mat('#526f37',{side:T.DoubleSide})];
 for(let i=0;i<Math.min(45,Math.ceil(b.length*b.width*.12));i++){const x=b.x+(rng()-.5)*b.length*.76,y=b.y+(rng()-.5)*b.width*.76;if(!inside([x,y],points))continue;const size=.4+rng()*.8;const m=addMesh(g,green[i%3],at(x,y,level+.045),[size,1,size],rng()*6.28);m.castShadow=false;m.renderOrder=127;count++;}
 }
 if(c.bridge){const len=b.width+1.2,w=Math.min(3,b.length*.35),n=Math.min(90,Math.ceil(len/.45)),wood=mat('#987c54',{roughness:.96}),dark=mat('#68523a');const h=Math.max(level+.55,center.y+.4);
 for(let i=0;i<n;i++){addMesh(block,wood,at(b.x,b.y-len/2+(i+.5)*len/n,h),[w,.13,len/n*.94]);count++;}
 for(const sign of [-1,1]){addMesh(block,dark,at(b.x+sign*w*.37,b.y,h-.18),[.20,.30,len]);count++;}
 }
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
 const ponds=model.objects.filter(o=>o.type==='bed'&&o.feature==='pond');let targetId=ponds.some(o=>o.id===selected)?selected:'',original=null,session=null,token=0,closed=false;
 let c=normalizePond(PRESETS.natural),x=model.width/2,y=model.depth/2;
 const target=el('select');target.setAttribute('aria-label','Pond to edit');const add=el('option','New pond');add.value='';target.append(add);for(const [i,o] of ponds.entries()){const b=bounds(o.points),opt=el('option','Pond '+(i+1)+' · '+b.x.toFixed(1)+', '+b.y.toFixed(1)+' ft');opt.value=o.id;target.append(opt);}panel.append(el('small','Create or edit an existing pond'),target);
 const fields=el('div');fields.className='pb-fields';panel.append(fields);const inputs={};
 function select(key,label,choices,fn){const l=el('label',label),e=el('select');for(const [v,name] of Object.entries(choices)){const op=el('option',name);op.value=v;e.append(op);}e.onchange=fn;l.append(e);fields.append(l);inputs[key]=e;}
 function num(key,label,min,max,step){const l=el('label',label),e=el('input');e.type='number';e.min=min;e.max=max;e.step=step;e.oninput=update;l.append(e);fields.append(l);inputs[key]=e;}
 select('preset','Starting template',Object.fromEntries(Object.entries(PRESETS).map(([k,p])=>[k,p.name])),()=>{const p=inputs.preset.value;c=normalizePond({...PRESETS[p],preset:p,seed:c.seed,pads:c.pads,bridge:c.bridge});fill();update();});
 select('shape','Outline',{organic:'Natural irregular',rectangle:'Rectangle',oval:'Oval',kidney:'Kidney / lagoon',rounded:'Rounded rectangle',existing:'Custom / existing outline'},()=>{activeVertex=-1;update();});num('irregularity','Natural irregularity (%)',0,100,5);
 num('length','Length (ft)',3,100,.5);num('width','Width (ft)',3,100,.5);num('depth','Basin depth (ft)',.3,10,.1);
 select('stone','Stone border',STONES,update);num('edgeWidth','Stone width (ft)',.1,3,.1);num('edgeHeight','Stone height (ft)',.05,2,.05);num('edgePiece','Stone length (ft)',.15,8,.1);
 num('tiers','Waterfall tiers',0,5,1);num('fallHeight','Total fall (ft)',.3,6,.1);num('fallWidth','Fall width (ft)',.75,10,.25);select('side','Waterfall side',{north:'North / top',east:'East / right',south:'South / bottom',west:'West / left'},update);num('seed','Variation seed',1,999999,1);
 num('x','Site center X (ft)',0,model.width,.5);num('y','Site center Y (ft)',0,model.depth,.5);
 for(const [k,label] of [['pads','Decorative lily pads'],['bridge','Wood plank crossing']]){const l=el('label'),e=el('input');e.type='checkbox';e.onchange=update;inputs[k]=e;l.append(e,document.createTextNode(label));fields.append(l);}
 const row=el('div');row.className='pb-row';const preview=el('button','Refresh 3D preview'),apply=el('button','Apply to landscape');apply.className='primary';row.append(preview,apply);panel.append(row);
 const quantities=el('div');quantities.style.cssText='font-size:12px;line-height:1.55;white-space:pre-line;border-top:1px solid #526456;padding-top:8px';panel.append(quantities);
 const host=el('div');host.className='pb-preview';right.append(host);
 const outlinePanel=el('details');outlinePanel.open=true;outlinePanel.append(el('summary','Outline editor · drag corners, insert or remove points'));
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 340 190');svg.setAttribute('aria-label','Pond outline editing plan');svg.setAttribute('tabindex','0');svg.style.cssText='display:block;width:100%;max-height:210px;background:#17251e;border:1px solid #586a5d;border-radius:6px;touch-action:none';
 const controls=el('div');controls.className='pb-row';const insert=el('button','Insert after selected'),del=el('button','Remove selected'),vertexNote=el('small');controls.append(insert,del,vertexNote);outlinePanel.append(svg,controls,el('small','Click a corner to select it. Drag to reshape, or use arrow keys on the plan to move it 3 inches. Refresh 3D preview to see changes.'));right.append(outlinePanel);
 let activeVertex=-1,dragVertex=null,frame=null;
 function setCustom(pts){original=pts.map(p=>p.slice());const b=bounds(original);x=b.x;y=b.y;c=normalizePond({...c,shape:'existing',length:b.length,width:b.width});fill();}
 function drawOutline(o){const pts=o.points,b=bounds(pts);if(!dragVertex)frame={x:b.x,y:b.y,k:Math.min(286/Math.max(b.length,3),142/Math.max(b.width,3))};const {x:cx,y:cy,k}=frame;const map=p=>[170+(p[0]-cx)*k,95+(p[1]-cy)*k];svg.replaceChildren();const poly=document.createElementNS(ns,'polygon');poly.setAttribute('points',pts.map(p=>map(p).join(',')).join(' '));poly.setAttribute('fill','#426c68');poly.setAttribute('stroke',validPondOutline(pts)?'#b6d2bb':'#f39a85');poly.setAttribute('stroke-width','2');svg.append(poly);for(const [i,p] of pts.entries()){const [px,py]=map(p),dot=document.createElementNS(ns,'circle');dot.setAttribute('cx',px);dot.setAttribute('cy',py);dot.setAttribute('r',i===activeVertex?5.5:3.6);dot.setAttribute('fill',i===activeVertex?'#f3d39b':'#e2e9d9');dot.setAttribute('stroke','#263b33');dot.dataset.vertex=i;svg.append(dot);}insert.disabled=activeVertex<0||pts.length>=512;del.disabled=activeVertex<0||pts.length<=3;vertexNote.textContent=pts.length+' corners'+(activeVertex>=0?' · selected '+(activeVertex+1):'');}
 function localPoint(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=svg.getScreenCTM();if(!m)return null;const q=p.matrixTransform(m.inverse());return [frame.x+(q.x-170)/frame.k,frame.y+(q.y-95)/frame.k];}
 svg.addEventListener('pointerdown',e=>{if(e.button!==0||!frame)return;const p=localPoint(e);if(!p)return;const o=read(),ds=o.points.map(q=>Math.hypot(q[0]-p[0],q[1]-p[1])*frame.k),i=ds.indexOf(Math.min(...ds));if(ds[i]>13)return;e.preventDefault();activeVertex=i;dragVertex={id:e.pointerId,pts:o.points.map(q=>q.slice()),start:p};svg.setPointerCapture(e.pointerId);svg.focus();drawOutline(o);});
 svg.addEventListener('pointermove',e=>{if(dragVertex?.id!==e.pointerId)return;const p=localPoint(e);if(!p)return;const pts=dragVertex.pts.map(q=>q.slice()),a=pts[activeVertex];a[0]+=p[0]-dragVertex.start[0];a[1]+=p[1]-dragVertex.start[1];const b=bounds(pts);if(b.length<3||b.width<3||b.length>100||b.width>100||!pts.every(q=>q[0]>=0&&q[0]<=model.width&&q[1]>=0&&q[1]<=model.depth))return;setCustom(pts);update();});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(name,e=>{if(dragVertex?.id!==e.pointerId)return;dragVertex=null;update();});
 svg.addEventListener('keydown',e=>{const d={ArrowLeft:[-.25,0],ArrowRight:[.25,0],ArrowUp:[0,-.25],ArrowDown:[0,.25]}[e.key];if(!d||activeVertex<0)return;e.preventDefault();e.stopPropagation();const pts=read().points;pts[activeVertex]=pts[activeVertex].map((v,i)=>v+d[i]);const b=bounds(pts);if(b.length<3||b.width<3||b.length>100||b.width>100||!pts.every(q=>q[0]>=0&&q[0]<=model.width&&q[1]>=0&&q[1]<=model.depth))return;setCustom(pts);update();});
 insert.onclick=()=>{const pts=read().points;if(activeVertex<0||pts.length>=512)return;const a=pts[activeVertex],b=pts[(activeVertex+1)%pts.length];pts.splice(++activeVertex,0,[(a[0]+b[0])/2,(a[1]+b[1])/2]);setCustom(pts);update();};
 del.onclick=()=>{const pts=read().points;if(activeVertex<0||pts.length<=3)return;pts.splice(activeVertex,1);const b=bounds(pts);if(b.length<3||b.width<3)return;activeVertex=Math.min(activeVertex,pts.length-1);setCustom(pts);update();};const status=el('p');status.setAttribute('role','status');right.append(status,el('small','Orbit with drag, zoom with scroll or pinch where supported. Edit fields, then refresh preview. The full site updates only after Apply.'));
 function fill(){for(const [k,e] of Object.entries(inputs)){if(e.type==='checkbox')e.checked=!!c[k];else e.value=k==='x'?x:k==='y'?y:c[k];}inputs.shape.querySelector('option[value="existing"]').disabled=!original;if(!original&&inputs.shape.value==='existing')inputs.shape.value='organic';}
 function read(){const v={};for(const [k,e] of Object.entries(inputs))v[k]=e.type==='checkbox'?e.checked:e.value;c=normalizePond(v);x=cap(v.x,0,model.width,model.width/2);y=cap(v.y,0,model.depth,model.depth/2);return pondObject(c,x,y,original,targetId||'pond-preview');}
 function fits(o){const p=o.points;return p.every(([a,b])=>a>=0&&b>=0&&a<=model.width&&b<=model.depth)&&validPondOutline(p);}
 function update(){const o=read(),q=estimatePond(o.points,c),fmt=n=>Math.round(n).toLocaleString();quantities.textContent='Planning quantities (approx.)\nWater footprint: '+fmt(q.area)+' sq ft\nShoreline: '+fmt(q.perimeter)+' ft\nWater volume: '+fmt(q.gallonsLow)+'–'+fmt(q.gallonsHigh)+' gal\nExcavation: '+q.excavationLow.toFixed(1)+'–'+q.excavationHigh.toFixed(1)+' yd³\nLiner: '+q.linerLength.toFixed(1)+' × '+q.linerWidth.toFixed(1)+' ft ('+fmt(q.linerArea)+' sq ft)\nEdge pieces: ~'+fmt(q.edgePieces)+'\nVolume assumes 50–80% of maximum-depth prism. Liner includes 1 ft allowance on each side; excludes falls and overlap. Verify all dimensions on site.';if(activeVertex>=o.points.length)activeVertex=-1;drawOutline(o);apply.disabled=!fits(o)||closed;preview.disabled=!fits(o)||closed;status.textContent=fits(o)?'Changes ready. Refresh preview to see them.':'Outline is outside the site, crossed, collapsed or exceeds size/point limits. Adjust the corners.';}
 function choose(){activeVertex=-1;targetId=target.value;const old=ponds.find(p=>p.id===targetId);if(old){original=old.points.map(p=>p.slice());const b=bounds(original);x=b.x;y=b.y;c=normalizePond({...old.pondDesign,shape:'existing',length:b.length,width:b.width,depth:old.basinDepth||2,stone:old.edging?.kind||'none',edgeWidth:old.edging?.width,edgeHeight:old.edging?.height,edgePiece:old.edging?.piece,tiers:old.pondDesign?.tiers||0});}else{original=null;c=normalizePond(PRESETS.natural);x=model.width/2;y=model.depth/2;}fill();update();}
 async function show(){const o=read();if(!fits(o))return;const id=++token;session?.dispose();session=null;host.replaceChildren();status.textContent='Building isolated 3D preview…';preview.disabled=true;
 try{const mod=await import('./studio-three.js?v=pond2');if(closed||id!==token)return;const b=bounds(o.points),margin=Math.max(8,c.fallHeight+c.fallWidth+4),w=Math.max(20,b.length+2*margin),d=Math.max(20,b.width+2*margin);o.points=o.points.map(p=>[p[0]-b.x+w/2,p[1]-b.y+d/2]);const mount=el('div');mount.style.cssText='position:absolute;inset:0';host.append(mount);const result=await mod.openStudio({host:mount,status,model:{version:1,width:w,depth:d,objects:[o]},plants:{},settings:{...settings,detail:'standard',prototypes:false},editing:{mode:'orbit'},helpers:{elevation:()=>0,bedPoints:p=>p.points,surfaceColor:()=> '#6a9fa7',surfaceKind:()=>null,style:()=>'',appearance:()=>null}});if(closed||id!==token){result.dispose();return;}session=result;status.textContent='3D preview ready. Waterfalls and accessories are conceptual.';}catch(e){if(!closed&&id===token)status.textContent='3D preview unavailable: '+(e.message||'WebGL or network error')+'. You can still apply the plan.';}finally{if(!closed&&id===token)preview.disabled=!fits(read());}}
 target.onchange=choose;preview.onclick=show;close.onclick=()=>dialog.close();apply.onclick=()=>{const o=read();if(!fits(o))return;try{onApply(o,targetId);dialog.close();}catch(e){status.textContent=e.message||'Could not apply pond';}};
 dialog.addEventListener('close',()=>{closed=true;token++;session?.dispose();dialog.remove();},{once:true});document.body.append(dialog);dialog.showModal();target.value=targetId;choose();show();
}
