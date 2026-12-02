/* MIT original parking concept generator. Feet, rectangular double-loaded modules.
   Not a traffic, drainage, accessibility, or code compliance calculator. */
(function(g){'use strict';
const defaults={modules:1,stalls:10,stallWidth:9,stallDepth:18,aisle:24,endLane:24,island:6,accessible:2,accessWidth:8,accessAisle:8,angle:0,x:75,y:75,material:'asphalt'};
const ranges={modules:[1,4],stalls:[2,40],stallWidth:[7,15],stallDepth:[12,30],aisle:[12,40],endLane:[12,40],island:[0,15],accessible:[0,6],accessWidth:[8,15],accessAisle:[5,12],angle:[-360,360],x:[0,2000],y:[0,2000]};
const ints=new Set(['modules','stalls','accessible']);
function build(config,uid=()=>String(++sequence)){
 const a={...defaults,...config};for(const [k,[lo,hi]] of Object.entries(ranges)){if(!Number.isFinite(a[k])||a[k]<lo||a[k]>hi||ints.has(k)&&!Number.isInteger(a[k]))throw Error('Invalid '+k);}
 if(!['asphalt','concrete'].includes(a.material))throw Error('Invalid pavement material.');
 const rowD=a.stallDepth,slotW=a.stalls*a.stallWidth+a.accessible*(a.accessWidth+a.accessAisle),inner=slotW+2*a.island,W=inner+2*a.endLane,D=a.modules*(2*rowD+a.aisle),out=[],co=Math.cos(a.angle*Math.PI/180),si=Math.sin(a.angle*Math.PI/180),point=(x,y)=>[a.x+(x-W/2)*co-(y-D/2)*si,a.y+(x-W/2)*si+(y-D/2)*co];
 const polygon=(pts,material,walkway=true)=>out.push({id:uid(),type:'bed',points:pts.map(p=>point(...p)),material,walkway});
 const add=(x,y,w,h,material,walkway=true)=>{if(w<=1e-6||h<=1e-6)return;polygon([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],material,walkway);};
 const line=(x,y,X,Y,w,mat='roadpaintwhite')=>{const d=Math.hypot(X-x,Y-y);if(d<1e-6)return;const u=-(Y-y)*w/(2*d),v=(X-x)*w/(2*d);polygon([[x+u,y+v],[X+u,Y+v],[X-u,Y-v],[x-u,y-v]],mat);};
 const wheelchair=(x,y,size)=>{const p=(u,v)=>[x+u*size,y+v*size],circle=(u,v,r)=>polygon(Array.from({length:12},(_,i)=>p(u+Math.cos(i*Math.PI/6)*r,v+Math.sin(i*Math.PI/6)*r)),'roadpaintwhite'),seg=(a,b,c,d,w=.075)=>line(...p(a,b),...p(c,d),w*size);circle(-.10,-.40,.095);seg(-.10,-.26,-.05,.08);seg(-.05,-.05,.23,-.05);seg(-.05,.08,.26,.08);seg(.26,.08,.40,.33);seg(.40,.33,.52,.33);for(let j=0;j<12;j++){const a=(40+j*22)*Math.PI/180,b=(40+(j+1)*22)*Math.PI/180;seg(-.16+.29*Math.cos(a),.13+.29*Math.sin(a),-.16+.29*Math.cos(b),.13+.29*Math.sin(b),.065);}};
 let regular=0,accessible=0,islands=0;const stroke=.28,x0=a.endLane+a.island;
 const paint=(x,y,w,h,color='roadpaintwhite')=>add(x,y,w,h,color);
 // Full-depth end connections and independent pavement bands avoid counting overlapping pavement.
 add(0,0,a.endLane,D,a.material);add(W-a.endLane,0,a.endLane,D,a.material);
 for(let m=0;m<a.modules;m++){
  const y=m*(2*rowD+a.aisle);add(a.endLane,y+rowD,inner,a.aisle,a.material);
  for(let row=0;row<2;row++){
   const yy=y+row*(rowD+a.aisle),first=m===0&&row===0;
   add(x0,yy,slotW,rowD,a.material);
   if(a.island>0){for(const xx of [a.endLane,x0+slotW]){add(xx,yy,a.island,rowD,'hardwoodmulch',false);islands++;const c=Math.min(.5,a.island/4);add(xx,yy,c,rowD,'parkingcurb');add(xx+a.island-c,yy,c,rowD,'parkingcurb');add(xx+c,yy,a.island-2*c,c,'parkingcurb');add(xx+c,yy+rowD-c,a.island-2*c,c,'parkingcurb');}}
   let x=x0;
   if(first)for(let j=0;j<a.accessible;j++){
    const aw=a.accessWidth,awalk=a.accessAisle;
    // Blue inset and white banding identify illustrative accessible bays/aisles.
    paint(x+.5,yy+rowD*.30,aw-1,rowD*.40,'roadpaintblue');wheelchair(x+aw/2,yy+rowD/2,Math.min(4,aw-1,rowD*.38));
    paint(x,yy,stroke,rowD);paint(x+aw-stroke,yy,stroke,rowD);
    for(let z=1;z<rowD-2;z+=2.5)line(x+aw+.25,yy+z,x+aw+awalk-.25,yy+z+1.25,.22);
    x+=aw+awalk;accessible++;
   }
   const n=first?a.stalls:Math.floor((slotW+.000001)/a.stallWidth);
   for(let j=0;j<=n;j++)paint(Math.min(x+j*a.stallWidth,x0+slotW-stroke),yy,stroke,rowD);
   regular+=n;
  }
 }
 const footprint=[[0,0],[W,0],[W,D],[0,D]].map(p=>point(...p));
 return {objects:out,width:W,depth:D,regular,accessible,islands,pavementArea:W*D-islands*a.island*rowD,footprint};
}
let sequence=0;
function open({model,onApply,uid,initial={}}){
 const dialog=document.createElement('dialog');dialog.style.cssText='width:min(560px,94vw);max-height:90vh;overflow:auto;padding:18px;background:#222b27;color:#e8ede7;border:1px solid #546456;border-radius:10px';
 const title=document.createElement('h2');title.textContent='Parking Lot Builder';dialog.append(title);
 const intro=document.createElement('p');intro.textContent='Generate a rectangular parking layout with editable terrain-following pavement, markings and planting islands. Concept layout only; verify civil, accessibility and fire requirements separately.';dialog.append(intro);
 const a={...defaults,x:model.width/2,y:model.depth/2,...initial},fields={},labels={modules:'Double-loaded parking modules',stalls:'Regular stalls in first row',stallWidth:'Regular stall width (ft)',stallDepth:'Stall depth (ft)',aisle:'Drive aisle (ft)',endLane:'End connection width (ft)',island:'End island width (ft; 0 = none)',accessible:'Accessible bays in first row',accessWidth:'Accessible bay width (ft)',accessAisle:'Access aisle width (ft)',angle:'Rotation (degrees)',x:'Center X (ft)',y:'Center Y (ft)'};
 const grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px';
 for(const [k,[lo,hi]] of Object.entries(ranges)){const lab=document.createElement('label'),i=document.createElement('input');lab.textContent=labels[k];i.type='number';i.min=lo;i.max=hi;i.step=ints.has(k)?1:.5;i.value=a[k];i.style.width='100%';i.setAttribute('aria-label',labels[k]);lab.append(i);grid.append(lab);fields[k]=i;}
 const lab=document.createElement('label'),material=document.createElement('select');lab.textContent='Pavement';for(const [v,n] of [['asphalt','Asphalt'],['concrete','Concrete']])material.append(new Option(n,v));material.value=a.material;lab.append(material);grid.append(lab);dialog.append(grid);
 const canvas=document.createElement('canvas');canvas.width=480;canvas.height=220;canvas.style.cssText='width:100%;margin-top:12px;background:#17201a;border-radius:6px';dialog.append(canvas);
 const summary=document.createElement('p');summary.setAttribute('aria-live','polite');dialog.append(summary);
 const buttons=document.createElement('div');buttons.style.cssText='display:flex;justify-content:flex-end;gap:8px';const cancel=document.createElement('button'),apply=document.createElement('button');cancel.textContent='Cancel';apply.textContent='Insert editable lot';apply.className='primary';buttons.append(cancel,apply);dialog.append(buttons);document.body.append(dialog);
 let current=null;
 function refresh(){try{const cfg=Object.fromEntries(Object.entries(fields).map(([k,i])=>[k,i.value.trim()===''?NaN:Number(i.value)]));cfg.material=material.value;let serial=0;const r=build(cfg,()=>String(++serial));current=r;const inside=r.footprint.every(([x,y])=>x>=0&&y>=0&&x<=model.width&&y<=model.depth);const co=Math.cos(cfg.angle*Math.PI/180),si=Math.sin(cfg.angle*Math.PI/180),local=(x,y)=>[(x-cfg.x)*co+(y-cfg.y)*si,-(x-cfg.x)*si+(y-cfg.y)*co];
 const blocked=model.objects.some(o=>{if(o.type==='plant'||o.type==='hard'||o.type==='house'){const x=o.x+(o.type==='house'?o.w/2:0),y=o.y+(o.type==='house'?o.h/2:0),[u,v]=local(x,y),rad=Math.hypot(o.w,o.h)/2;return Math.abs(u)<r.width/2+rad&&Math.abs(v)<r.depth/2+rad;}return false;});
 const fits=inside&&!blocked&&model.objects.length+r.objects.length<20000;apply.disabled=!fits;summary.textContent=r.regular+' regular + '+r.accessible+' accessible bays · '+r.islands+' islands · '+Math.round(r.width)+' × '+Math.round(r.depth)+' ft · '+Math.round(r.pavementArea).toLocaleString()+' sq ft paved'+(!inside?' · Outside project bounds':blocked?' · Overlaps existing plant/building/object; move the center':!fits?' · Project object limit':'');
 const c=canvas.getContext('2d'),colors={asphalt:'#535657',concrete:'#bfc4c2',hardwoodmulch:'#6b5038',parkingcurb:'#d3d0c3',roadpaintwhite:'#fffdf2',roadpaintblue:'#306ab0'},xs=r.footprint.map(p=>p[0]),ys=r.footprint.map(p=>p[1]),minX=Math.min(...xs),minY=Math.min(...ys),w=Math.max(...xs)-minX,h=Math.max(...ys)-minY,scale=Math.min(450/w,190/h);c.clearRect(0,0,480,220);for(const o of r.objects){c.beginPath();o.points.forEach(([x,y],i)=>{const px=240-w*scale/2+(x-minX)*scale,py=110-h*scale/2+(y-minY)*scale;i?c.lineTo(px,py):c.moveTo(px,py);});c.closePath();c.fillStyle=colors[o.material];c.fill();}
 }catch(e){current=null;apply.disabled=true;summary.textContent=e.message;canvas.getContext('2d').clearRect(0,0,480,220);}}
 for(const i of [...Object.values(fields),material])i.oninput=refresh;
 cancel.onclick=()=>dialog.close();dialog.addEventListener('close',()=>dialog.remove(),{once:true});apply.onclick=()=>{if(!current||apply.disabled)return;try{onApply(current.objects.map(o=>({...o,id:uid()})));dialog.close();}catch(e){summary.textContent=e.message;}};dialog.showModal();refresh();
}
g.StudioParking={defaults,build,open};
})(globalThis);
