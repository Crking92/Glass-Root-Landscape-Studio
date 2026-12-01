/* MIT original, conceptual growing structures; normalized part geometry, dimensions in feet. */
(function(g){'use strict';
const rows=[
 ['greenhouse','Gabled greenhouse',12,20,10,'#9fbdb9'],
 ['hoophouse','Hoop house / high tunnel',20,40,12,'#cad5ca'],
 ['shadehouse','Nursery shade house',16,24,9,'#566857'],
 ['nurserybench','Nursery growing bench',4,8,3,'#77827d'],
 ['pottingbench','Potting bench / work station',5,2.5,5,'#ab8b61'],
 ['metalraisedbed','Corrugated metal raised bed',4,8,1.5,'#aeb9b6']
];
const catalog=Object.fromEntries(rows.map(([k,name,w,h,height,color])=>[k,{name,w,h,height,color,side:'#57635c'}])),kinds=Object.keys(catalog),structures=['greenhouse','hoophouse','shadehouse'];
const frames={aluminum:'#a9b7b7',steel:'#7d8b89',wood:'#9b7852',pvc:'#e3e3d7'},covers={polycarbonate:'#c2dedc',glass:'#b5dcd8',plastic:'#d8e3dc',shadecloth:'#354d3c',insectnet:'#b0b9a7'};
function defaults(k){if(structures.includes(k))return {frame:k==='shadehouse'?'steel':'aluminum',cover:k==='shadehouse'?'shadecloth':k==='hoophouse'?'plastic':'polycarbonate',roof:k==='hoophouse'?'arch':k==='shadehouse'?'flat':'gable',rise:'medium',spacing:6,roofVisible:true,sides:'closed',door:'double',shade:'50'};if(k==='metalraisedbed')return {finish:'galvanized',soil:true};return {frame:k==='pottingbench'?'wood':'steel',shelf:true};}
function options(k){const structure=structures.includes(k);if(structure)return [
 ['Frame material','frame',Object.fromEntries(Object.keys(frames).map(x=>[x,({pvc:'PVC',steel:'Galvanized steel',wood:'Timber',aluminum:'Aluminum'})[x]]))],
 ['Covering','cover', {polycarbonate:'Translucent polycarbonate',glass:'Clear glass',plastic:'Greenhouse plastic',shadecloth:'Shade cloth',insectnet:'Insect netting'}],
 ['Roof shape','roof',k==='hoophouse'?{arch:'Arched hoops'}:k==='shadehouse'?{flat:'Flat',gable:'Gabled'}:{gable:'Gabled',arch:'Arched'}],
 ['Roof rise','rise',{low:'Low',medium:'Medium',high:'High'}],
 ['Frame spacing (ft)','spacing',{3:'3 ft',4:'4 ft',6:'6 ft',8:'8 ft',10:'10 ft'}],
 ['Roof covering','roofVisible',{true:'Show covering',false:'Hide covering'}],
 ['Side / end coverings','sides',{closed:'Enclosed with entry opening',open:'Open sides and ends',partial:'Long sides only'}],
 ['Entry opening','door',{single:'Single width',double:'Double width',open:'Open end'}],
 ['Shade cloth density (visual only)','shade',{30:'30%',50:'50%',70:'70%',90:'90%'}]
 ];if(k==='metalraisedbed')return [['Metal finish','finish',{galvanized:'Galvanized silver',charcoal:'Charcoal',sage:'Sage green'}],['Soil fill','soil',{true:'Filled',false:'Empty'}]];return [['Frame material','frame',{steel:'Galvanized steel',wood:'Timber',aluminum:'Aluminum',pvc:'PVC'}],['Lower shelf','shelf',{true:'Include shelf',false:'No shelf'}]];}
function valid(o){if(o.growing===undefined)return true;const a=o.growing;if(o.type!=='hard'||!kinds.includes(o.kind)||!a||typeof a!=='object'||Array.isArray(a))return false;const schema=new Map(options(o.kind).map(([,k,v])=>[k,v]));return Object.keys(a).every(k=>{const v=schema.get(k);return !!v&&Object.hasOwn(v,String(a[k]))&&(k==='spacing'?typeof a[k]==='number': ['roofVisible','soil','shelf'].includes(k)?typeof a[k]==='boolean':typeof a[k]==='string');});}
function style(o){return {...defaults(o.kind),...(valid({...o,type:'hard'})?o.growing:{})};}
function profile(shape){if(shape.includes('arch'))return Array.from({length:13},(_,i)=>{const t=Math.PI*i/12;return [-.5*Math.cos(t),-.5+Math.sin(t)];});return [[-.5,-.5],[0,.5],[.5,-.5]];}
function vertices(shape){if(!shape.startsWith('grow-'))return null;const path=profile(shape),v=[],tri=(a,b,c)=>v.push(...a,...b,...c),quad=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d);};if(shape.endsWith('-end')){for(let i=1;i<path.length-1;i++)tri([...path[0],0],[...path[i],0],[...path[i+1],0]);return v;}for(let i=1;i<path.length;i++){const [x,y]=path[i-1],[X,Y]=path[i];quad([x,y,-.5],[X,Y,-.5],[X,Y,.5],[x,y,.5]);if(shape.endsWith('-rib')){const a=[x*.96,y*.96-.02],b=[X*.96,Y*.96-.02];quad([x,y,-.5],[...a,-.5],[...b,-.5],[X,Y,-.5]);quad([x,y,.5],[X,Y,.5],[...b,.5],[...a,.5]);quad([...a,-.5],[...a,.5],[...b,.5],[...b,-.5]);}}return v;}
function parts(o,detail=true){const k=o.kind,a=style(o),out=[],frame=frames[a.frame]||frames.steel,dark='#4b5550',soil='#65513c';
const p=(shape,color,x,y,z,w,h,d,opacity=1)=>out.push({shape,color,x,y,z,w,h,d,turn:0,opacity}),b=(...x)=>p('box',...x);
if(structures.includes(k)){
 const flat=a.roof==='flat',rise=flat?.035:({low:.23,medium:.36,high:.48}[a.rise])+(a.roof==='arch'?.12:0),eave=1-rise,roof='grow-'+a.roof,cover=covers[a.cover],opacity=a.cover==='shadecloth'?({30:.30,50:.49,70:.68,90:.87}[a.shade]):({glass:.20,polycarbonate:.43,plastic:.35,insectnet:.20}[a.cover]),n=Math.max(1,Math.min(detail?24:10,Math.ceil(o.h/a.spacing))),tx=Math.min(.06,.15/o.w),tz=Math.min(.08,.15/o.h),ty=Math.min(.07,.15/o.height),span=.96;
 for(let i=0;i<=n;i++){const z=-.48+.96*i/n;for(const x of [-.48,.48])b(frame,x,eave/2,z,tx,eave,tz);if(flat)b(frame,0,eave,z,.98,ty,tz);else p(roof+'-rib',frame,0,eave+rise/2,z,span,rise,tz);}
 for(const x of [-.48,.48]){b(frame,x,eave,0,tx,ty,.98);b(frame,x,.035,0,tx,ty,.98);if(a.sides!=='open')b(cover,x,eave/2,0,.005,eave,.96,opacity);}
 if(!flat)b(frame,0,.985,0,tx,ty,.98);
 if(a.roofVisible){if(flat)b(cover,0,.98,0,.98,.012,.98,opacity);else p(roof,cover,0,eave+rise/2,0,span,rise,.96,opacity);}
 if(a.sides==='closed'){const opening=a.door==='open'?.88:a.door==='double'?Math.min(.72,6/o.w):Math.min(.55,3/o.w),rear=.48,front=-.48;
 b(cover,0,eave/2,rear,.96,eave,.005,opacity);
 for(const x of [-1,1]){const w=(.96-opening)/2;if(w>.001)b(cover,x*(opening/2+w/2),eave/2,front,w,eave,.005,opacity);b(frame,x*opening/2,eave/2,front,tx,eave,tz);}
 if(!flat)for(const z of [front,rear])p(roof+'-end',cover,0,eave+rise/2,z,span,rise,.005,opacity);
 }
}else if(k==='nurserybench'||k==='pottingbench'){const pot=k==='pottingbench',top=pot?.61:.94;for(const x of [-.43,.43])for(const z of [-.43,.43])b(frame,x,top/2,z,.045,top,.045);b(frame,0,top-.045,0,.98,.07,.98);
 if(k==='nurserybench'){if(detail)for(let i=0;i<12;i++)b(dark,-.44+i*.08,top,0,.035,.035,.96);else b(dark,0,top,0,.94,.035,.94);}else{b('#bda47d',0,top,0,1,.045,1);for(const x of [-.43,.43])b(frame,x,.79,.43,.05,.40,.05);b(frame,0,.98,.34,.98,.04,.29);b(frame,0,.78,.47,.95,.04,.045);}
 if(a.shelf)b(frame,0,.22,0,.87,.04,.85);
}else if(k==='metalraisedbed'){const c=({galvanized:'#aeb9b6',charcoal:'#4d5553',sage:'#82977c'})[a.finish];for(const x of [-.48,.48]){b(c,x,.5,0,.035,1,.97);b('#c1c8c2',x,.98,0,.055,.04,1);}for(const z of [-.48,.48]){b(c,0,.5,z,.97,1,.035);b('#c1c8c2',0,.98,z,1,.04,.055);}if(detail)for(const y of [.15,.32,.49,.66,.83]){for(const x of [-.496,.496])b(c,x,y,0,.008,.035,.96);for(const z of [-.496,.496])b(c,0,y,z,.96,.035,.008);}if(a.soil)b(soil,0,.80,0,.92,.06,.92);}
return out;}
function draw(ctx,o,project,is3d=false){ctx.save();const ps=parts(o).sort((a,b)=>a.y-b.y),poly=(pts,c,opacity=1)=>{ctx.save();ctx.globalAlpha*=opacity;ctx.beginPath();pts.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#40504766';ctx.lineWidth=.65;ctx.stroke();ctx.restore();};
 for(const a of ps){const V=vertices(a.shape);if(V){if(!is3d&&a.shape.endsWith('-end'))continue;for(let i=0;i<V.length;i+=9){const pts=[];for(let j=0;j<9;j+=3)pts.push(project((a.x+V[i+j]*a.w)*o.w,(a.z+V[i+j+2]*a.d)*o.h,is3d?(a.y+V[i+j+1]*a.h)*o.height:0));poly(pts,a.color,a.opacity);}continue;}const ring=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([x,z])=>[(a.x+x*a.w)*o.w,(a.z+z*a.d)*o.h]),lo=(a.y-a.h/2)*o.height,hi=(a.y+a.h/2)*o.height,A=ring.map(v=>project(...v,is3d?lo:0)),B=ring.map(v=>project(...v,is3d?hi:0));if(is3d)for(let i=0;i<4;i++){const j=(i+1)%4;poly([A[i],A[j],B[j],B[i]],a.color,a.opacity);}poly(B,a.color,a.opacity);}
 ctx.restore();}
g.StudioGrowing={catalog,kinds,structures,defaults,options,valid,style,parts,vertices,draw};})(globalThis);
