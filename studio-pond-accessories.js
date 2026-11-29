/* Original schematic aquatic forms, not a county-native plant recommendation. */
export const ACCESSORIES={
 whiteLily:['White water lily · Nymphaea odorata','Floating-leaved','lily',2,.3,'#f9f5e7'],
 yellowLily:['Yellow water lily · Nymphaea mexicana','Floating-leaved','lily',2,.3,'#f0cf55'],
 lotus:['American lotus · Nelumbo lutea','Floating-leaved','lotus',3,2,'#efe3a5'],
 spatterdock:['Spatterdock · Nuphar lutea','Floating-leaved','lily',2,.4,'#e5bc30'],
 shield:['Watershield · Brasenia schreberi','Floating-leaved','pad',1.5,.1,'#648648'],
 mosquitofern:['Mosquito fern · Azolla microphylla','Free-floating','mat',2,.05,'#82964c'],
 duckweed:['Duckweed · Lemna minor','Free-floating','mat',2,.05,'#9ab752'],
 frogbit:['American frogbit · Limnobium spongia','Free-floating','rosette',1,.15,'#7b9d4c'],
 pickerel:['Pickerelweed · Pontederia cordata','Marginal','spike',2,2.5,'#8b77c3'],
 arrow:['Arrowhead · Sagittaria latifolia','Marginal','arrow',2,2,'#faf4df'],
 bulltongue:['Bulltongue · Sagittaria lancifolia','Marginal','broad',2,3,'#faf4df'],
 rush:['Spikerush · Eleocharis montana','Marginal','rush',1.5,1.5,'#a09265'],
 cattail:['Common cattail · Typha latifolia','Marginal','cattail',2,5,'#805333'],
 cardinal:['Cardinal flower · Lobelia cardinalis','Marginal','spike',1.5,3,'#c93437'],
 canna:['Texas water canna · Canna glauca','Marginal','broad',2.5,4,'#f5d557'],
 giant:['Giant raised-rim lily pad · Victoria form (ornamental)','Ornamental concept','giant',4,.25,'#739747'],
 fountain:['Vertical fountain jet','Decorative','jet',.7,3,'#b5e4e9'],
 bubbler:['Bubbler','Decorative','jet',.8,.65,'#b5e4e9'],
 deck:['Timber viewing platform','Decorative','deck',5,.4,'#987c54'],
 step:['Stone stepping pad','Decorative','step',1.8,.3,'#bcb29a'],
 fish:['Decorative fish','Decorative','fish',.8,.2,'#e3a15e'],
 light:['Submerged light marker','Decorative','light',.4,.2,'#ffdd99']
};
const cap=(v,a,b,f)=>typeof v==='number'&&Number.isFinite(v)?Math.max(a,Math.min(b,v)):f;
export function normalizeAccessories(v){return (Array.isArray(v)?v.slice(0,80):[]).filter(a=>a&&Object.hasOwn(ACCESSORIES,a.kind)).map(a=>{const p=ACCESSORIES[a.kind];return {kind:a.kind,x:cap(a.x,-100,100,0),y:cap(a.y,-100,100,0),size:cap(a.size,.1,15,p[3]),height:cap(a.height,.03,12,p[4]),count:Math.round(cap(a.count,1,30,1)),seed:Math.round(cap(a.seed,1,999999,42))};});}
export function accessoryCenters(a){let s=a.seed>>>0;const rand=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};return Array.from({length:a.count},(_,i)=>{const ang=rand()*Math.PI*2,r=i===0?0:a.size*Math.sqrt(rand())*Math.sqrt(a.count)*.48;return [a.x+Math.cos(ang)*r,a.y+Math.sin(ang)*r];});}
export function addAccessories(T,{items,mode,points,center,level,world,geo,mat,addMesh,inside}){
 const list=normalizeAccessories(items),sphere=geo(new T.SphereGeometry(.5,10,7)),box=geo(new T.BoxGeometry(1,1,1)),cyl=geo(new T.CylinderGeometry(.5,.5,1,12)),leaf=geo(new T.SphereGeometry(.5,12,6)),notch=new T.Shape();notch.moveTo(0,0);for(let i=0;i<=28;i++){const a=.24+i*(Math.PI*2-.48)/28;notch.lineTo(Math.cos(a)*.5,Math.sin(a)*.5);}notch.closePath();const pad=geo(new T.ShapeGeometry(notch));pad.rotateX(-Math.PI/2);const ring=geo(new T.TorusGeometry(.48,.025,5,28)),materials=new Map();const M=color=>{if(!materials.has(color))materials.set(color,mat(color,{roughness:.85,side:T.DoubleSide}));return materials.get(color);};let n=0;const put=(g,c,x,y,z,l,h,w,angle=0)=>{const p=world(x,y);p.y=z;const mesh=addMesh(g,M(c),p,[l,h,w],angle);n++;return mesh;};
 for(const a of list){const def=ACCESSORIES[a.kind],form=def[2],plant=def[1]!=='Decorative',marg=def[1]==='Marginal';if(mode==='pondless'&&plant&&!marg)continue;for(const [rx,ry] of accessoryCenters(a)){if(n>=2400)break;const x=center.x+rx,y=center.y+ry,d=a.size,h=a.height,col=def[5],z=level+.04,ground=world(x,y).y,base=marg?Math.max(ground,level-.25):z,wet=inside([x,y],points);if((plant&&!marg||['fish','jet','light'].includes(form))&&!wet)continue;
 if(['lily','pad','giant','lotus'].includes(form)){const k=form==='lotus'?5:form==='giant'?1:4;for(let j=0;j<k;j++){const ang=j*2.4,off=k===1?0:d*.3,px=x+Math.cos(ang)*off,py=y+Math.sin(ang)*off,sz=d*(k===1?1:.43),e=form==='lotus'?z+h*(.45+j*.1):z;if(!inside([px,py],points))continue;if(form==='lotus')put(cyl,'#657d40',px,py,(z+e)/2,.035,e-z,.035);put(form==='giant'||form==='lotus'?cyl:pad,'#648a48',px,py,e,sz,.035,sz,ang);if(form==='giant'){const m=put(ring,'#8b9c54',px,py,e+h*.35,sz,sz,sz);m.rotation.x=-Math.PI/2;}}
 if(form==='lily'||form==='lotus'){const fy=z+(form==='lotus'?h:.12),sz=d*.19;for(let j=0;j<9;j++){const ang=j*Math.PI*2/9;put(leaf,col,x+Math.cos(ang)*sz*.32,y+Math.sin(ang)*sz*.32,fy,sz*.55,sz*.27,sz*.23,-ang);}put(sphere,'#ddb54a',x,y,fy+.04,sz*.35,sz*.25,sz*.35);}}
 else if(form==='mat'||form==='rosette'){const k=form==='mat'?24:7;for(let j=0;j<k;j++){const ang=j*2.399,rad=d*.42*Math.sqrt(j/k),px=x+Math.cos(ang)*rad,py=y+Math.sin(ang)*rad;if(inside([px,py],points))put(leaf,col,px,py,z,d*(form==='mat'?.12:.28),.035,d*(form==='mat'?.10:.24),ang);}}
 else if(marg){for(let j=0;j<7;j++){const ang=j*2.399,px=x+Math.cos(ang)*d*.3,py=y+Math.sin(ang)*d*.3,hh=h*(.55+j*.065);put(cyl,'#597743',px,py,base+hh/2,.045,hh,.045);if(form==='rush')put(sphere,col,px,py,base+hh,.08,.13,.08);else if(form==='cattail'){put(cyl,col,px,py,base+hh,.15,.45,.15);const m=put(leaf,'#638249',px,py,base+hh*.38,.12,hh*.7,.04,ang);m.rotation.z=.2;}else{const m=put(leaf,'#628c45',px,py,base+hh*.6,d*.25,hh*.5,.10,ang);m.rotation.z=.35; if(form==='spike')for(let k=0;k<5;k++)put(sphere,col,px,py,base+hh+k*.075,.14,.12,.14);else put(sphere,col,px,py,base+hh,.18,.13,.18);}}}
 else if(form==='jet'){put(cyl,'#a6d6df',x,y,z+h/2,Math.max(.04,d*.12),h,Math.max(.04,d*.12));put(sphere,col,x,y,z+h,d*.18,.12,d*.18);}
 else if(form==='deck'){for(let j=0;j<10;j++)put(box,col,x+(j-4.5)*d/10,y,Math.max(z,ground)+h,d/10*.94,.12,d*.7);}
 else if(form==='step')put(cyl,col,x,y,z+h/2,d,h,d*.75);
 else if(form==='fish'){put(sphere,col,x,y,z-.16,d,h,d*.35);put(leaf,col,x-d*.46,y,z-.16,d*.38,h*.6,d*.3);}
 else if(form==='light')put(cyl,col,x,y,z-.12,d,h,d);
 }}return n;
}
export function mountAccessories({host,get,set}){
 const el=(t,v)=>{const e=document.createElement(t);if(v)e.textContent=v;return e;};const p=el('details');p.append(el('summary','Aquatic plants & finishing details'));host.append(p);const type=el('select');for(const group of [...new Set(Object.values(ACCESSORIES).map(a=>a[1]))]){const g=el('optgroup');g.label=group;for(const [k,a] of Object.entries(ACCESSORIES)){if(a[1]!==group)continue;const o=el('option',a[0]);o.value=k;g.append(o);}type.append(g);}const add=el('button','Add plant group / accessory'),list=el('select'),del=el('button','Remove selected');p.append(type,add,list,del);let active=-1;const fields=el('div');fields.className='pb-fields';p.append(fields);const inputs={};for(const [k,label,lo,hi,step] of [['x','X from center (ft)',-100,100,.25],['y','Y from center (ft)',-100,100,.25],['size','Group / object width (ft)',.1,15,.1],['height','Height (ft)',.03,12,.1],['count','Number in group',1,30,1],['seed','Variation',1,999999,1]]){const l=el('label',label),e=el('input');e.type='number';e.min=lo;e.max=hi;e.step=step;l.append(e);fields.append(l);inputs[k]=e;e.onchange=()=>{const a=normalizeAccessories(get());if(a[active]&&e.value!==''&&Number.isFinite(Number(e.value))){a[active][k]=Number(e.value);set(a);}};}p.append(el('small','Concept models only. Names are nursery reference candidates, not verified Hays County natives or stock. Floating forms outside the pond are hidden; place marginals at the desired shelf or edge. Height and size are visual settings. Refresh preview.'));add.onclick=()=>{const a=normalizeAccessories(get());if(a.length>=80)return;a.push({kind:type.value});active=a.length-1;set(a);};del.onclick=()=>{const a=normalizeAccessories(get());if(active<0)return;a.splice(active,1);active=Math.min(active,a.length-1);set(a);};list.onchange=()=>{active=Number(list.value);refresh();};function refresh(){const a=normalizeAccessories(get());if(active>=a.length)active=a.length-1;list.replaceChildren();const blank=el('option','Select group');blank.value='-1';list.append(blank);for(const [i,v] of a.entries()){const o=el('option',(i+1)+' · '+ACCESSORIES[v.kind][0]);o.value=i;list.append(o);}list.value=String(active);for(const [k,e] of Object.entries(inputs)){e.disabled=!a[active];if(a[active])e.value=a[active][k];}add.disabled=a.length>=80;del.disabled=!a[active];}return {refresh};
}
