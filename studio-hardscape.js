import './studio-fieldstone.js?v=4';
import './studio-wall-runs.js?v=1';
import './studio-paving.js?v=4-brick-patterns';
import './studio-fences.js?v=3';
import './studio-habitat.js?v=1';
import './studio-eco-objects.js?v=1';
import './studio-rustic.js?v=1';
import './studio-deck.js?v=5';
import './studio-pergola.js?v=2';
import './studio-gazebo.js?v=1';
import './studio-pavilion.js?v=3-fabric';
import './studio-sail.js?v=1';
import './studio-crossing.js?v=2';
import './studio-assembly.js?v=1';
import './studio-furniture.js?v=2';
import './studio-retaining.js?v=2-brick';
import './studio-access.js?v=2-curbramp';
import './studio-drainage.js?v=rainwater-pipe-1';
import './studio-irrigation.js?v=2-municipal-irrigation';
import './studio-landscape-lights.js?v=4-commercial';
import './studio-yard-objects.js?v=18-swing-seats';
import './studio-growing.js?v=3';
// Procedural hardscape kit. Local dimensions are normalized to the saved w, h, height.
const shadeFrameColors={cedar:'#a77c4f',darkwood:'#68533e',white:'#e2e3d7',steel:'#4e5656'};
const shadeCoverColors={sand:'#d5c4a0',charcoal:'#4e5656',terracotta:'#a56d50',green:'#617b65',silver:'#aeb8b5'};
export function shadeStyle(o){const defaults={pergola:{roof:'slats',rise:.10},pavilion:{roof:'gable',rise:.27},gazebo:{roof:'hip',rise:.30},shadesail:{roof:'fabric',rise:.20}}[o.kind]||{roof:'flat',rise:.12};const a=o.shade||{},allowed={pergola:['slats','flat','gable','hip'],pavilion:['gable','hip','flat','slats'],gazebo:['hip','flat'],shadesail:['fabric']}[o.kind]||['flat'];const num=(x,d,lo,hi)=>Number.isFinite(x)?Math.max(lo,Math.min(hi,x)):d;return {roof:allowed.includes(a.roof)?a.roof:defaults.roof,frame:Object.hasOwn(shadeFrameColors,a.frame)?a.frame:'cedar',cover:Object.hasOwn(shadeCoverColors,a.cover)?a.cover:'sand',posts:[4,6,8].includes(a.posts)&&o.kind!=='shadesail'?a.posts:4,postSize:num(a.postSize,.5,.15,2),spacing:num(a.spacing,1.5,.5,6),rise:num(a.rise,defaults.rise,.04,.40),deck:a.deck===true,rails:o.kind==='gazebo'&&a.rails!==false};}
export function naturalStoneGeometry(T,variant=0,finish='rough'){
 const rough=finish==='rough',ring=[[-.5,-.36],[-.36,-.5],[.36,-.5],[.5,-.36],[.5,.36],[.36,.5],[-.36,.5],[-.5,.36]],verts=[],positions=[],colors=[],rnd=k=>{const n=Math.sin(k*127.1+(variant+1)*311.7)*43758.5453;return n-Math.floor(n);};
 const levels=rough?[[-.5,.90],[-.43,.97],[-.29,1],[-.08,.99],[.16,1],[.36,.98],[.5,.88]]:[[-.5,.98],[-.48,1],[.48,1],[.5,.98]];
 for(let j=0;j<levels.length;j++){const [y,scale]=levels[j];verts.push(ring.map(([x,z],k)=>{const a=rough?.045:.008,b=rough?.055:.008;return [x*scale+(rnd(j*23+k*3)-.5)*a,y+(j===0||j===4?0:(rnd(j*29+k)-.5)*b),z*scale+(rnd(j*37+k*3+1)-.5)*a];}));}
 function tri(a,b,c,shade){positions.push(...a,...b,...c);for(let k=0;k<3;k++)colors.push(shade,shade,shade);}
 for(let j=0;j<verts.length-1;j++)for(let k=0;k<8;k++){const n=(k+1)%8,a=verts[j][k],b=verts[j][n],c=verts[j+1][n],d=verts[j+1][k],v=(rough?.82:.94)+rnd(j*9+k)*(rough?.25:.08);tri(a,b,d,v);tri(b,c,d,v*(rough?.96:1));}
 for(let k=0;k<8;k++){const n=(k+1)%8;tri([0,.5,0],verts.at(-1)[n],verts.at(-1)[k],.97+rnd(k+100)*.06);tri([0,-.5,0],verts[0][k],verts[0][n],.76);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeBoundingBox();const size=g.boundingBox.getSize(new T.Vector3()),center=g.boundingBox.getCenter(new T.Vector3());g.translate(-center.x,-center.y,-center.z);g.scale(1/size.x,1/size.y,1/size.z);g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();const uv=[],pos=g.attributes.position,n=g.attributes.normal;for(let k=0;k<pos.count;k++){const x=pos.getX(k),y=pos.getY(k),z=pos.getZ(k),ax=Math.abs(n.getX(k)),ay=Math.abs(n.getY(k)),az=Math.abs(n.getZ(k));uv.push((ax>az?z:x)+.5,(ay>Math.max(ax,az)?z:y)+.5);}g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return g;
}
// Build faceted polygon prisms. Each cell has a bevel and its own rock tone.
function fieldPrisms(T,cells,place,thickness,vertical=false){const pos=[],colors=[],uv=[];for(const [index,cell] of cells.entries()){const poly=cell.poly;if(poly.length<3)continue;const center=poly.reduce((s,p)=>[s[0]+p[0]/poly.length,s[1]+p[1]/poly.length],[0,0]),color=new T.Color(cell.color),n=poly.length;
 const thick=cell.thickness??thickness,off=cell.offset??0,rough=cell.relief===true,levels=cell.paving?[[-.5,.96],[-.36,1],[.28,1],[.5,.985]]:rough?[[-.5,.82],[-.38,.96],[-.12,1],[.26,.96],[.5,.83]]:[[-.5,.88],[-.33,1],[.33,1],[.5,.88]],jitter=(j,k)=>rough?Math.sin((k+1)*13.17+(j+1)*7.3+(index+1)*2.7)*(cell.paving?.006:.065):0;
 const rings=levels.map(([z,k],j)=>poly.map(([x,y],i)=>{const s=k+jitter(j,i);return place(center[0]+(x-center[0])*s,center[1]+(y-center[1])*s,(z+jitter(j+5,i))*thick+off);}));
 function tri(a,b,c,k){for(const v of vertical?[a,b,c]:[a,c,b]){pos.push(...v);colors.push(color.r*k,color.g*k,color.b*k);uv.push(v[0]*.7,(vertical?v[1]:v[2])*.7);}}
 for(let j=0;j<rings.length-1;j++)for(let k=0;k<n;k++){const l=(k+1)%n,shade=.87+.12*((k*7+index*3+j)%11)/10;tri(rings[j][k],rings[j+1][k],rings[j][l],shade);tri(rings[j][l],rings[j+1][k],rings[j+1][l],shade);}
 const last=rings.at(-1),first=rings[0],ct=place(center[0],center[1],thick*(rough?.47:.5)+off),cb=place(center[0],center[1],-thick*.5+off);for(let k=0;k<n;k++){const l=(k+1)%n;tri(ct,last[k],last[l],1);tri(cb,first[l],first[k],.78);}
 }const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();g.computeBoundingSphere();return g;}
export function jaggedGeometry(T,variant){const F=globalThis.StudioFieldstone;return fieldPrisms(T,[{poly:F.ring('edge-'+variant),color:'#ffffff',relief:true}],(x,z,y)=>[x,y,z],1);}
export function stoneStyle(o){const a=o.stone||{},num=(v,d,lo,hi)=>Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):d;return {finish:a.finish==='sawn'?'sawn':'rough',course:num(a.course,.5,.15,2),piece:num(a.piece,1.3,.25,8),cap:a.cap!==false,layout:a.layout==='irregular'?'irregular':'coursed'};}
export function rusticLogGeometry(T,variant,wildness){return globalThis.StudioRustic.geometry(T,variant,wildness);}
export function hardParts(o,detail=true){
 if(globalThis.StudioGrowing.kinds.includes(o.kind))return globalThis.StudioGrowing.parts(o,detail);
 if(globalThis.StudioYardObjects.kinds.includes(o.kind))return globalThis.StudioYardObjects.parts(o,detail);
 if(globalThis.StudioLandscapeLights.kinds.includes(o.kind))return globalThis.StudioLandscapeLights.parts(o,detail);
 if(globalThis.StudioIrrigation.kinds.includes(o.kind))return globalThis.StudioIrrigation.parts(o,detail);
 if(globalThis.StudioDrainage.kinds.includes(o.kind))return globalThis.StudioDrainage.parts(o,detail);
 if(globalThis.StudioAccess.kinds.includes(o.kind))return globalThis.StudioAccess.parts(o,detail);
 if(globalThis.StudioRetaining.kinds.includes(o.kind))return globalThis.StudioRetaining.parts(o,detail);
 if(globalThis.StudioFurniture.kinds.includes(o.kind))return globalThis.StudioFurniture.parts(o,detail);
 const out=[],kind=o.kind,seed=[...String(o.id)].reduce((s,c)=>Math.imul(s,31)+c.charCodeAt(0)|0,7);let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
 const part=(shape,color,x,y,z,w,h,d)=>out.push({shape,color,x,y,z,w,h,d});
 const b=(c,x,y,z,w,h,d)=>part('box',c,x,y,z,w,h,d);
 const rock=()=> 'rock'+Math.floor(r()*4),wood=['#a77c4f','#9e754c','#b18b5c','#896342','#bd976c'],stone=['#bdb29c','#d0c5ae','#b2a78f','#c7bea8','#a99e87'],pick=a=>a[Math.floor(r()*a.length)],dark='#68533e',metal='#505653';
 if(globalThis.StudioRustic.kinds.includes(kind)){const R=globalThis.StudioRustic;for(const a of R.parts(o))part('rustic-'+a.wildness+'-'+a.variant,'#c8b89e',a.x,.50,0,a.l,1,1);return out;}
 if(['pergola','pavilion','gazebo','shadesail'].includes(kind)){
  const v=shadeStyle(o),frame=shadeFrameColors[v.frame],cover=shadeCoverColors[v.cover],rise=v.rise,postH=1-rise,px=Math.min(.20,v.postSize/o.w),pz=Math.min(.20,v.postSize/o.h),deckH=v.deck?.06:0;
  const oct=kind==='gazebo',ring=oct?Array.from({length:8},(_,i)=>[.46*Math.cos((i+.5)*Math.PI/4),.46*Math.sin((i+.5)*Math.PI/4)]):Array.from({length:v.posts/2},(_,i)=>[-.45+i*.90/(v.posts/2-1)]).flatMap(x=>[[x,-.44],[x,.44]]);
  const beam=(x,z,X,Z,y,h,thick,color)=>{const dx=(X-x)*o.w,dz=(Z-z)*o.h,len=Math.hypot(dx,dz);if(len<1e-6)return;part('box',color,(x+X)/2,y,(z+Z)/2,len/o.w,h,Math.min(.3,thick/o.h));out.at(-1).turn=Math.atan2(dz,dx);};
  if(v.deck)part(oct?'octdeck':'box',shadeFrameColors.cedar,0,.03,0,1,.06,1);
  for(const [x,z] of ring){const top=v.roof==='fabric'?postH+rise*((x*z>0)?1:.35):postH;b(frame,x,(top+deckH)/2,z,px,Math.max(.01,top-deckH),pz);}
  if(oct){for(let i=0;i<8;i++){const [x,z]=ring[i],[X,Z]=ring[(i+1)%8];beam(x,z,X,Z,postH-.025,.05,v.postSize*.8,frame);if(v.rails&&i!==1){for(const y of [.14,.31])beam(x,z,X,Z,y,.028,v.postSize*.45,frame);if(detail)for(let j=1;j<=4;j++){const t=j/5;b(frame,x+(X-x)*t,.225,z+(Z-z)*t,px*.40,.16,pz*.40);}}}}
  else if(v.roof!=='fabric'){for(const z of [-.44,.44])b(frame,0,postH-.035,z,1,.07,pz*1.3);for(const x of [-.45,.45])b(frame,x,postH-.035,0,px*1.3,.07,1);}
  if(v.roof==='slats'){const n=detail?Math.min(64,Math.max(3,Math.ceil(o.w/v.spacing))):5;for(let i=0;i<n;i++)b(frame,-.46+i*.92/(n-1),postH+rise*.5,0,Math.min(.65/n,.25/o.w),rise,1);if(detail)for(const z of [-.28,0,.28])b(frame,0,.99,z,1,.02,pz*.55);}
  else if(v.roof==='flat')part(oct?'octdeck':'box',cover,0,postH+rise*.5,0,1,rise,1);
  else if(v.roof==='fabric')part('sailroof',cover,0,postH+rise*.5,0,1,rise,1);
  else part(oct?'octroof':v.roof==='gable'?'roof':'hiproof',cover,0,postH+rise*.5,0,1,rise,1);
  return out;
 }
 if(['limestoneblock','sandstoneblock','limestoneborder','sandstoneborder','wall','sandstonewall','limestoneslab','sandstoneslab'].includes(kind)){
 const a=stoneStyle(o),sand=kind.startsWith('sandstone'),palette=sand?['#b99470','#c8a580','#ad8864','#d3b58e','#aa8061']:['#c9c0a9','#d8cfb6','#b8b099','#cfc5ae','#b2a992'],shape=()=> 'stone-'+a.finish+'-'+Math.floor(r()*4),isBlock=kind.endsWith('block')||kind.endsWith('slab'),border=kind.endsWith('border'),cap=!isBlock&&!border&&a.cap;
 if(isBlock||!detail){part(shape(),pick(palette),0,.5,0,1,1,1);return out;}
 const capH=cap?Math.min(.16,.18/o.height):0,body=1-capH,rows=border?1:Math.min(16,Math.max(1,Math.ceil(o.height*body/a.course))),cols=Math.min(140,Math.max(1,Math.ceil(o.w/a.piece)));
 const uneven=a.layout==='irregular',weights=Array.from({length:rows},()=>uneven?.75+r()*.5:1),sum=weights.reduce((a,b)=>a+b,0);let y=0;for(let row=0;row<rows;row++){const rh=body*weights[row]/sum,cuts=[-.5];for(let j=1;j<=cols;j++){const x=(j-(row%2)*.5+(uneven?(r()-.5)*.62:0))/cols-.5;if(x>-.5&&x<.5&&x-cuts.at(-1)>.12/cols)cuts.push(x);}cuts.push(.5);for(let j=0;j<cuts.length-1;j++){const l=cuts[j],rr=cuts[j+1],w=rr-l;part(shape(),pick(palette),(l+rr)/2,y+rh/2,0,w*(uneven?.978:.995),rh*(uneven?.985:.995),uneven?.94+r()*.06:1);}y+=rh;}
 if(cap){const n=Math.min(100,Math.max(1,Math.ceil(o.w/(a.piece*1.35))));for(let k=0;k<n;k++)part(shape(),pick(palette),(k+.5)/n-.5,1-capH/2,0,.992/n,capH,1);}
 return out;
 }
 if(kind==='boulder'||kind==='stepping'){part(Number.isInteger(o.rockVariant)&&o.rockVariant>=0&&o.rockVariant<16?'rock'+o.rockVariant:rock(),pick(stone),0,.5,0,1,1,1);return out;}
 if(!detail&&!['birdbath','galvanizedcistern'].includes(kind)){b(kind==='wall'?stone[0]:wood[0],0,.5,0,1,1,1);return out;}
 if(kind==='bench'){for(const x of [-.36,.36]){for(const z of [-.31,.31])b(metal,x,.23,z,.055,.46,.09);b(metal,x,.44,0,.055,.075,.85);b(metal,x,.71,-.35,.045,.50,.09);}for(let i=0;i<5;i++)b(pick(wood),0,.49,-.34+i*.15,1,.065,.135);for(let i=0;i<4;i++)b(pick(wood),0,.65+i*.10,-.37,1,.085,.08);}
 else if(kind==='table'){for(const x of [-.37,.37]){for(const z of [-.16,.16])b(dark,x,.45,z,.075,.90,.09);b(dark,x,.44,0,.085,.10,1);}for(let i=0;i<6;i++)b(pick(wood),0,.96,-.22+i*.088,1,.08,.082);for(const z of [-.40,.40])for(let i=0;i<2;i++)b(pick(wood),0,.49,z+(i-.5)*.10,1,.08,.095);}
 else if(kind==='planter'){const t=Math.min(.08,.28/o.w),d=Math.min(.12,.28/o.h);for(const z of [-.5+d/2,.5-d/2])for(let row=0;row<3;row++)b(pick(wood),0,(row+.5)/3,z,1,.323,d);for(const x of [-.5+t/2,.5-t/2])for(let row=0;row<3;row++)b(pick(wood),x,(row+.5)/3,0,t,.323,1-2*d);b('#72553b',0,.82,0,1-2*t,.10,1-2*d);for(const x of [-.5+t/2,.5-t/2])for(const z of [-.5+d/2,.5-d/2])b(dark,x,.5,z,t,1,d);}
 else if(kind==='birdbath'){part('cylinder',stone[0],0,.065,0,.65,.13,.65);part('pedestal',stone[1],0,.43,0,.38,.68,.38);part('bowl',stone[0],0,.86,0,1,.28,1);part('cylinder','#759ea3',0,.948,0,.78,.014,.78);}
 else if(kind==='woodfence'){const n=Math.min(144,Math.max(2,Math.ceil(o.w/.48))),posts=Math.min(50,Math.max(2,Math.ceil(o.w/7)+1)),pw=Math.min(.15,.28/o.w);for(let i=0;i<n;i++)b(pick(wood),(i+.5)/n-.5,.5,0,.97/n,1,.57);for(const y of [.24,.70])b(dark,0,y,-.32,1,.09,.30);for(let i=0;i<posts;i++)b(dark,-.5+pw/2+i*(1-pw)/(posts-1),.49,0,pw,.98,1);}
 else if(kind==='wall'){const rows=Math.min(10,Math.max(1,Math.ceil(o.height/.55))),cols=Math.min(100,Math.max(1,Math.ceil(o.w/1.45)));b('#8c8272',0,.49,0,1,.96,.92);for(let row=0;row<rows;row++){const cuts=[-.5];for(let j=1;j<=cols;j++){const x=(j-(row%2)*.5)/cols-.5;if(x>-.5&&x<.5)cuts.push(x);}cuts.push(.5);for(let j=0;j<cuts.length-1;j++){const a=cuts[j],c=cuts[j+1],w=c-a;b(pick(stone),(a+c)/2,(row+.5)*.93/rows,0,w*.98,.91/rows,1);}}b(stone[1],0,.965,0,1,.07,1);}

 else if(kind==='acunit'){b('#777f83',0,.47,0,.94,.90,.94);b('#9aa1a2',0,.955,0,1,.09,1);b('#3f4749',0,.045,0,.97,.09,.97);for(const side of [-1,1]){b('#394345',0,.50,side*.477,.86,.73,.024);b('#394345',side*.477,.50,0,.024,.73,.86);const n=detail?18:7;for(let j=0;j<n;j++){const t=-.405+.81*j/(n-1);b('#889294',t,.50,side*.493,.016,.75,.018);b('#889294',side*.493,.50,t,.018,.75,.016);}}part('cylinder','#444e51',0,1.005,0,.72,.02,.72);for(let j=0;j<6;j++){b('#899294',0,1.018,0,.69,.013,.016);out.at(-1).turn=j*Math.PI/6;}}
 else if(kind==='utilitylid'){part('cylinder','#638c77',0,.46,0,1,.92,1);part('cylinder','#7ba18c',0,.94,0,.88,.12,.88);for(const x of [-.26,.26])b('#526f61',x,1.04,0,.09,.04,.21);}
 else if(kind==='utilitycontrol'){b('#747b78',0,.33,0,.13,.66,.20);b('#b3bab9',0,.78,0,.94,.42,.90);b('#727b7e',0,.78,.465,.85,.34,.06);part('cylinder','#ab3830',0,.98,0,.22,.12,.30);b('#303b3d',-.24,.80,.51,.11,.05,.04);}
 else if(kind==='trellis'){for(const x of [-.46,.46])b(dark,x,.5,0,.08,1,1);for(let i=0;i<7;i++)b(pick(wood),-.36+i*.12,.56,0,.035,.80,.38);for(let i=0;i<7;i++)b(pick(wood),0,.22+i*.12,0,.94,.026,.50);b(wood[2],0,.96,0,1,.08,1);}
 else if(kind==='galvanizedcistern'){
  // Original concept tank: ribbed galvanized shell, rolled rim, lid, hatch and outlet.
  part('cistern-cylinder','#aebbc0',0,.47,0,.95,.88,.95);
  for(let i=0;i<(detail?24:10);i++){const n=detail?24:10,y=.07+i*.80/(n-1);part('cistern-cylinder',i%2?'#9aa9ae':'#bcc7ca',0,y,0,.98,.014,.98);}
  part('cistern-cylinder','#89999e',0,.035,0,1,.055,1);
  part('cistern-cylinder','#c4ced0',0,.925,0,1,.036,1);
  part('cistern-cylinder','#b8c4c7',0,.952,0,.96,.027,.96);
  part('cistern-cylinder','#7b8c91',.12,.978,-.10,.21,.038,.21);
  part('cistern-cylinder','#d1d8d9',.12,.993,-.10,.18,.014,.18);
  b('#7c8b8e',0,.12,.475,.06,.045,.05);
 }else if(kind==='rainbarrel'){part('cylinder','#536c61',0,.48,0,.96,.90,.96);for(const y of [.13,.39,.69,.89])part('cylinder','#354940',0,y,0,1,.045,1);part('cylinder','#394e43',0,.96,0,1,.08,1);part('cylinder',metal,0,.13,.49,.10,.06,.16);b(metal,0,.18,.47,.13,.025,.09);}
 else if(kind==='compostbin'){const t=.065;for(const x of [-.46,.46])for(const z of [-.46,.46])b(dark,x,.5,z,.08,1,.08);for(let i=0;i<7;i++){const y=(i+.5)/7;for(const z of [-.46,.46])b(pick(wood),0,y,z,1,.107,t);for(const x of [-.46,.46])b(pick(wood),x,y,0,t,.107,.88);}b('#61513b',0,.72,0,.84,.08,.84);}
 else if(kind==='nestbox'){b(dark,0,.36,0,.17,.72,.17);b(wood[1],0,.80,-.08,.78,.30,.58);b('#30302a',0,.81,.29,.65,.25,.02);part('roof',dark,0,.965,0,1,.07,1);part('nestfront',wood[2],0,.81,.40,.78,.28,.06);b(dark,0,.675,.43,.25,.025,.22);}
 else if(kind==='gardensign'){for(const x of [-.36,.36])b(dark,x,.42,0,.08,.84,.40);b(wood[1],0,.79,0,1,.38,1);b('#46644f',0,.79,.51,.88,.30,.035);for(let i=0;i<3;i++)b('#dfd9ba',.06,.86-i*.055,.535,.54-i*.06,.015,.012);b('#a8b989',-.32,.79,.535,.12,.15,.015);}
 else if(kind==='shed'){b('#b5b7a6',0,.37,0,.96,.74,.96);const n=Math.min(22,Math.max(3,Math.ceil(o.w/.7)));for(let i=0;i<n;i++)b(i%2?'#a4ad98':'#afb8a3',-.45+i*.90/(n-1),.37,.487,.91/n,.73,.026);part('roof','#59645c',0,.87,0,1,.26,1);b('#ddd9ca',0,.31,.485,.48,.62,.03);b('#787d70',0,.30,.497,.43,.60,.006);b(dark,.15,.30,.5,.025,.022,.009);for(const x of [-.30,.30])b('#4f686e',x,.55,-.489,.22,.20,.022);}
 else b(wood[0],0,.5,0,1,1,1);
 return out;
}
export function localPlacement(o,p){const a=-(o.angle||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a),x=p.x*o.w,z=p.z*o.h;return {x:o.x+c*x+s*z,y:o.y-s*x+c*z,z:p.y*o.height,scale:[p.w*o.w,p.h*o.height,p.d*o.h],angle:a-(p.turn||0),pitch:p.pitch||0};}
export function steppedSections(o,elevation){
 if(!['woodfence','wall','sandstonewall','limestoneborder','sandstoneborder','fieldstoneborder','fieldstonewall'].includes(o.kind))return [o];
 const n=Math.min(48,Math.max(1,Math.ceil(o.w/(o.kind==='woodfence'?6:4)))),a=(o.angle||0)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 const z=t=>elevation(o.x+c*t,o.y+s*t);
 let lo=Infinity,hi=-Infinity;for(let i=0;i<=n*4;i++){const v=z(o.w*(i/(n*4)-.5));lo=Math.min(lo,v);hi=Math.max(hi,v);}
 if(hi-lo<.04)return [o];
 const sections=[];for(let i=0;i<n;i++){const w=o.w/n,t=(i+.5)*w-o.w/2,x=o.x+c*t,y=o.y+s*t,center=z(t);let bottom=center;
 for(let j=0;j<=4;j++)bottom=Math.min(bottom,z(t+w*(j/4-.5)));
 sections.push({...o,id:o.id+'-section-'+i,x,y,w,foundation:Math.max(0,center-bottom)});}
 return sections;
}
// Only free-standing, local-space parts; lights, gates, attached furniture and structures are excluded.
const movableKinds=new Set(['bench','birdbath','trashcart','recyclingcart','roundtrashcan','wheelbarrow','gardenwagon','hosereel','wateringcan','gardenbucket','deckbox','adirondack','loungechair','outdoorsofa','outdoorarmchair','diningchair','diningtable','coffeetable','patioumbrella','gardenpot','grill','boulder','stepping','limestoneblock','sandstoneblock','limestoneslab','sandstoneslab']);
const stoneLayerKinds=new Set(['boulder','stepping','limestoneblock','sandstoneblock','limestoneslab','sandstoneslab','fieldstone','buriedslab','rockoutcrop','rockpile']);
const detachedHardscape=o=>o?.type==='hard'&&!o.deckMount&&!o.assembly&&!o.wallGroup&&!o.wallPath;
export function movableHardscape(o){return detachedHardscape(o)&&movableKinds.has(o.kind);}
const stoneLayerObject=o=>detachedHardscape(o)&&stoneLayerKinds.has(o.kind);
const layerObject=o=>movableHardscape(o)||stoneLayerObject(o);
export function hardscapeTransforms(previous,next){
 const header=m=>JSON.stringify([m.width,m.depth,m.grade||null,m.boundary||null]);
 if(header(previous)!==header(next))return null;
 const a=previous.objects.filter(o=>o.type!=='plant'),b=next.objects.filter(o=>o.type!=='plant'),moves=[];
 if(a.length!==b.length)return null;
 for(let i=0;i<a.length;i++){const p=a[i],q=b[i];if(JSON.stringify(p)===JSON.stringify(q))continue;
  if(!movableHardscape(p)||!movableHardscape(q)||p.id!==q.id||!Number.isFinite(q.x)||!Number.isFinite(q.y))return null;
  const {x:px,y:py,angle:pa,w:pw,h:ph,height:pt,...restP}=p,{x:qx,y:qy,angle:qa,w:qw,h:qh,height:qt,...restQ}=q;
  if(JSON.stringify(restP)!==JSON.stringify(restQ)||![qw,qh,qt].every(v=>Number.isFinite(v)&&v>0)||qa!==undefined&&!Number.isFinite(qa))return null;
  // Keep both possible detail paths identical; the global part budget must not change.
  if([pw,ph,pt,pa].some((v,i)=>v!==[qw,qh,qt,qa][i])&&[true,false].some(detail=>JSON.stringify(hardParts(p,detail))!==JSON.stringify(hardParts(q,detail))))return null;
  moves.push(q);
 }return moves;
}
// Allow creation/removal only when retained non-plant objects are unchanged and in the same order.
export function hardscapeMembership(previous,next){
 const header=m=>JSON.stringify([m.width,m.depth,m.grade||null,m.boundary||null]);
 if(header(previous)!==header(next))return null;
 const a=previous.objects.filter(o=>o.type!=='plant'),b=next.objects.filter(o=>o.type!=='plant'),A=new Map(a.map(o=>[o.id,o])),B=new Map(b.map(o=>[o.id,o]));
 if(A.size!==a.length||B.size!==b.length)return null;
 const removed=a.filter(o=>!B.has(o.id)),added=b.filter(o=>!A.has(o.id));
 if(!removed.length&&!added.length||[...removed,...added].some(o=>!layerObject(o)))return null;
 if(JSON.stringify(a.filter(o=>B.has(o.id)))!==JSON.stringify(b.filter(o=>A.has(o.id))))return null;
 return {added:added.length,removed:removed.length};
}
// Irregular stone geometry is draped onto terrain; regenerate its layer rather than translating baked vertices.
export function stoneLayerEdits(previous,next){
 const header=m=>JSON.stringify([m.width,m.depth,m.grade||null,m.boundary||null]);
 if(header(previous)!==header(next))return null;
 const a=previous.objects.filter(o=>o.type!=='plant'),b=next.objects.filter(o=>o.type!=='plant');
 if(a.length!==b.length)return null;let changed=0;
 for(let i=0;i<a.length;i++){const p=a[i],q=b[i];if(JSON.stringify(p)===JSON.stringify(q))continue;
  if(!stoneLayerObject(p)||!stoneLayerObject(q)||p.id!==q.id||p.kind!==q.kind||![q.x,q.y,q.w,q.h,q.height,q.angle??0].every(Number.isFinite)||Math.min(q.w,q.h,q.height)<=0)return null;
  const {x:px,y:py,w:pw,h:ph,height:pt,angle:pa,stone:ps,rockVariant:pv,...restP}=p,{x:qx,y:qy,w:qw,h:qh,height:qt,angle:qa,stone:qs,rockVariant:qv,...restQ}=q;
  if(JSON.stringify(restP)!==JSON.stringify(restQ))return null;
  changed++;
 }return changed?{changed}:null;
}
// Wall sections and fence geometry follow terrain. Rebuild the existing hardscape layer as a unit.
const wallLayerKinds=new Set(['woodfence','splitrail','cedarposts','ranchwire','hogpanel','wovenbranch','wirearch','boxtrellis','rusticlogborder','limestoneborder','sandstoneborder','wall','sandstonewall','fieldstoneborder','fieldstonewall','segmentalwall','smoothwall','tumbledwall','largeblockwall']);
const wallLayerObject=o=>o?.type==='hard'&&wallLayerKinds.has(o.kind)&&!o.deckMount&&!o.assembly&&[o.x,o.y,o.w,o.h,o.height,o.angle??0].every(Number.isFinite)&&Math.min(o.w,o.h,o.height)>0;
export function wallLayerEdits(previous,next){
 const header=m=>JSON.stringify([m.width,m.depth,m.grade||null,m.boundary||null]);
 if(header(previous)!==header(next))return null;
 const a=previous.objects.filter(o=>o.type!=='plant'),b=next.objects.filter(o=>o.type!=='plant');
 if(new Set(a.map(o=>o.id)).size!==a.length||new Set(b.map(o=>o.id)).size!==b.length)return null;
 const before=a.filter(wallLayerObject),after=b.filter(wallLayerObject);
 if(JSON.stringify(before)===JSON.stringify(after))return null;
 if(JSON.stringify(a.filter(o=>!wallLayerObject(o)))!==JSON.stringify(b.filter(o=>!wallLayerObject(o))))return null;
 // Validate the whole visible wall-run membership, not merely the edited section.
 if(!globalThis.StudioWallRuns?.valid({objects:a})||!globalThis.StudioWallRuns.valid({objects:b}))return null;
 if(after.some(o=>!globalThis.StudioFences.valid(o)||!globalThis.StudioRetaining.valid(o)))return null;
 const A=new Map(before.map(o=>[o.id,o])),B=new Map(after.map(o=>[o.id,o]));
 return {added:after.filter(o=>!A.has(o.id)).length,removed:before.filter(o=>!B.has(o.id)).length,changed:after.filter(o=>A.has(o.id)&&JSON.stringify(A.get(o.id))!==JSON.stringify(o)).length};
}
// Connected structures and ordinary deck furniture share the replaceable hardscape layer.
const structureLayerKinds=new Set(['deck','crossing','pergola','gazebo','pavilion','shadesail']);
const structureLayerObject=o=>o?.type==='hard'&& !o.wallGroup&&!o.wallPath&& (structureLayerKinds.has(o.kind)||globalThis.StudioFurniture?.mountable(o)&&!globalThis.StudioLandscapeLights?.kinds.includes(o.kind));
export function structureLayerEdits(previous,next){
 const header=m=>JSON.stringify([m.width,m.depth,m.grade||null,m.boundary||null]);
 if(header(previous)!==header(next))return null;
 const a=previous.objects.filter(o=>o.type!=='plant'),b=next.objects.filter(o=>o.type!=='plant'),A=new Map(a.map(o=>[o.id,o])),B=new Map(b.map(o=>[o.id,o]));
 if(A.size!==a.length||B.size!==b.length)return null;
 const before=a.filter(structureLayerObject),after=b.filter(structureLayerObject);
 if(JSON.stringify(before)===JSON.stringify(after)||JSON.stringify(a.filter(o=>!structureLayerObject(o)))!==JSON.stringify(b.filter(o=>!structureLayerObject(o))))return null;
 const G=globalThis,assembly=G.StudioAssembly,furniture=G.StudioFurniture,validators=[G.StudioDeck,G.StudioCrossing,G.StudioPergola,G.StudioGazebo,G.StudioPavilion,G.StudioSail,assembly,furniture];
 if(validators.some(v=>!v?.valid)||!furniture.mountValid)return null;
 function validSnapshot(objects,eligible){
  const m={objects};
  for(const o of eligible){
   if(![o.x,o.y,o.w,o.h,o.height,o.angle??0].every(Number.isFinite)||Math.min(o.w,o.h,o.height)<=0||validators.some(v=>!v.valid(o))||!furniture.mountValid(o))return false;
   if(o.deckMount){const d=furniture.findDeck(m,o);if(!d||!furniture.fits(d,o,o.deckMount))return false;}
   if(o.assembly?.mount&&!assembly.mount(m,o))return false;
   for(const k of ['start','end'])if(o.assembly?.[k]&&!assembly.anchor(m,o.assembly[k]))return false;
  }
  return true;
 }
 if(!validSnapshot(a,before)||!validSnapshot(b,after))return null;
 // Light emitters are built outside this layer. Even unchanged fixture records may depend on deck height.
 for(const o of b)if(o.type==='hard'&&G.StudioLandscapeLights?.kinds.includes(o.kind)&&o.deckMount&&JSON.stringify(A.get(o.deckMount.deck))!==JSON.stringify(B.get(o.deckMount.deck)))return null;
 return {added:after.filter(o=>!A.has(o.id)).length,removed:before.filter(o=>!B.has(o.id)).length,changed:after.filter(o=>A.has(o.id)&&JSON.stringify(A.get(o.id))!==JSON.stringify(o)).length};
}
// Dry surface edits may retain unchanged feature surfaces when their rendering budgets can be replayed.
const isSurface=o=>o?.type==='bed'||o?.type==='path';
export const isDrySurface=o=>isSurface(o)&&!o.feature&&!o.basinDepth&&!o.pondDesign&&!o.seasonalState;
export function drySurfaceSite(m){return !m.objects.some(o=>isSurface(o)&&!isDrySurface(o));}
export function drySurfaceEdits(previous,next){
 const header=m=>JSON.stringify([m.width,m.depth,m.grade||null,m.boundary||null]);
 if(header(previous)!==header(next))return null;
 const a=previous.objects.filter(o=>o.type!=='plant'),b=next.objects.filter(o=>o.type!=='plant');
 if(new Set(a.map(o=>o.id)).size!==a.length||new Set(b.map(o=>o.id)).size!==b.length)return null;
 const before=a.filter(isDrySurface),after=b.filter(isDrySurface);
 if(JSON.stringify(before)===JSON.stringify(after)||JSON.stringify(a.filter(o=>!isDrySurface(o)))!==JSON.stringify(b.filter(o=>!isDrySurface(o))))return null;
 const valid=o=>o.type==='bed'?Array.isArray(o.points)&&o.points.length>=3&&o.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)):[o.x,o.y,o.w,o.h].every(Number.isFinite)&&o.w>0&&o.h>0;
 if(!after.every(valid))return null;
 const paved=items=>items.filter(o=>o.paving);
 return {pavingChanged:JSON.stringify(paved(before))!==JSON.stringify(paved(after))};
}
// [remaining drape faces, fallback count, dry ponds, edge masks, transparent order] snapshots.
export function replayFeatureBudget(current,before,after){
 if(![current,before,after].every(v=>Array.isArray(v)&&v.length===5&&v.every(n=>Number.isFinite(n)&&n>=0)))return null;
 const cost=before[0]-after[0],fallback=after[1]-before[1];
 if(cost<0||fallback<0||current[3]!==before[3]||current[4]!==before[4])return null;
 // A previously coarse feature may become detailed with a changed budget; preserve its exact input.
 // Otherwise leave strictly positive headroom across multiple passes, or replay its exact initial input.
 if(current[0]!==before[0]&&(fallback||current[0]<=cost))return null;
 return [current[0]-cost,current[1]+fallback,current[2]+after[2]-before[2],after[3],after[4]];
}
// Own the layer's allocations; shared primitives and structure textures remain session-owned.
export function makeHardscapeLayer(T,{model,bedPoints,geo,mat,releaseGeometry,releaseMaterial,...options}){
 const group=new T.Group(),ownedGeometry=new Set(),ownedMaterial=new Set();
 const dispose=()=>{group.removeFromParent();group.traverse(o=>{if(o.isInstancedMesh)o.dispose();});for(const g of ownedGeometry)releaseGeometry(g);for(const m of ownedMaterial)releaseMaterial(m);ownedGeometry.clear();ownedMaterial.clear();group.clear();};
 try{
  const kit=makeHardscapeRenderer(T,{...options,model,scene:group,geo:g=>{ownedGeometry.add(g);return geo(g);},mat:(color,extra)=>{const m=mat(color,extra);ownedMaterial.add(m);return m;}});
  const count=model.objects.filter(o=>o.type==='hard').length;
  for(const o of model.objects)if(o.type==='hard'&&!['solidpipe','frenchdrain','irdrip','irmain','irlateral'].includes(o.kind))kit.add(o,count<=1500);
  for(const o of model.objects)if(o.paving&&['bed','path'].includes(o.type))kit.addPaving(o,o.type==='bed'?bedPoints(o):[[o.x,o.y],[o.x+o.w,o.y],[o.x+o.w,o.y+o.h],[o.x,o.y+o.h]]);
  const parts=kit.finish();return {group,kit,count,parts,dispose};
 }catch(e){dispose();throw e;}
}
export function makeHardscapeRenderer(T,{mat,geo,world,box,cylinder,scene,shadowOn,structureTexture,structureModule,model,batchOpaque=true}){
 const movableRefs=new Map(),meshes=new Map(),geos=new Map([['box',box],['cylinder',cylinder]]),mats=new Map(),buckets=new Map(),legacyKeys=new Set(),fieldBuckets=new Map();let fieldOriginal=0,fieldBatches=0;const fieldMaterialIds=new Map();
 function fieldMesh(g,m){fieldOriginal++;if(!batchOpaque){const mesh=new T.Mesh(geo(g),m);mesh.castShadow=shadowOn;mesh.receiveShadow=true;scene.add(mesh);fieldBatches++;return;}if(!fieldMaterialIds.has(m))fieldMaterialIds.set(m,fieldMaterialIds.size);const c=g.boundingSphere.center,key=fieldMaterialIds.get(m)+'|'+Math.floor(c.x/32)+'|'+Math.floor(c.z/32);if(!fieldBuckets.has(key))fieldBuckets.set(key,[]);const list=fieldBuckets.get(key);let b=list.at(-1);const n=g.attributes.position.count;if(!b||b.n+n>180000){b={m,geometries:[],n:0};list.push(b);}b.geometries.push(g);b.n+=n;}
 function finishFields(){for(const list of fieldBuckets.values())for(const b of list){let g;if(b.geometries.length===1)g=b.geometries[0];else{g=new T.BufferGeometry();for(const name of ['position','normal','color','uv']){const itemSize=b.geometries[0].attributes[name].itemSize,arr=new Float32Array(b.n*itemSize);let offset=0;for(const source of b.geometries){const a=source.attributes[name].array;arr.set(a,offset);offset+=a.length;}g.setAttribute(name,new T.BufferAttribute(arr,itemSize));}g.computeBoundingSphere();for(const source of b.geometries)source.dispose();}const mesh=new T.Mesh(geo(g),b.m);mesh.castShadow=shadowOn;mesh.receiveShadow=true;scene.add(mesh);fieldBatches++;}fieldBuckets.clear();}
 function geometry(shape){if(geos.has(shape))return geos.get(shape);let g;
 if(shape.startsWith('grow-')){g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(globalThis.StudioGrowing.vertices(shape),3));g.computeVertexNormals();}
 else if(shape.startsWith('play-mound-')){const [, ,section,quality]=shape.split('-');g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(globalThis.StudioYardObjects.moundVertices(section,quality==='high'),3));g.computeVertexNormals();}
 else if(shape==='cistern-cylinder'){g=new T.CylinderGeometry(.5,.5,1,48);}
 else if(shape==='yardwheel'){g=new T.CylinderGeometry(.5,.5,1,16);g.rotateZ(Math.PI/2);}
 else if(shape.startsWith('rustic-')){const [,wild,v]=shape.split('-');g=rusticLogGeometry(T,+v,+wild);}
 else if(shape.startsWith('stone-')){const [,finish,variant]=shape.split('-');g=naturalStoneGeometry(T,Number(variant),finish);}
 else if(shape==='access-ramp'){g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(globalThis.StudioAccess.wedgeVertices(),3));g.setIndex(globalThis.StudioAccess.wedgeIndices);g=g.toNonIndexed();g.computeVertexNormals();}
 else if(shape==='wall-split'||shape==='wall-tumbled'){const q=shape==='wall-split'?.055:.11,s=new T.Shape();[[-.5+q,-.5],[.5-q,-.5],[.5,-.5+q],[.5,.5-q],[.5-q,.5],[-.5+q,.5],[-.5,.5-q],[-.5,-.5+q]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();g=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,steps:1});g.translate(0,0,-.5);g.rotateX(Math.PI/2);}
 else if(shape.startsWith('woodbox')){g=structureModule.woodGeometry(T,shape.slice(-1));}
 else if(shape.startsWith('rock')){g=new T.IcosahedronGeometry(.5,2);const a=g.attributes.position,seed=Number(shape.slice(4))+1,lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),n=.89+.13*Math.sin(x*12.7+y*8.5+z*15.3+seed*3.7)+.045*Math.cos(x*31+y*24-z*29+seed),v=[x*n+Math.sin(y*8+seed)*.045,Math.max(-.36,y*n)*.87,z*n+Math.cos(x*7+seed)*.04];for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],v[j]);hi[j]=Math.max(hi[j],v[j]);}a.setXYZ(i,...v);}for(let i=0;i<a.count;i++)a.setXYZ(i,...[a.getX(i),a.getY(i),a.getZ(i)].map((v,j)=>(v-lo[j])/(hi[j]-lo[j])-.5));g.computeVertexNormals();}
 else if(shape==='water-tank'){const pts=[[0,-.5],[.12,-.49],[.23,-.45],[.35,-.34],[.44,-.20],[.49,-.02],[.50,.14],[.47,.28],[.39,.39],[.27,.46],[.12,.495],[0,.5]];g=new T.LatheGeometry(pts.map(([x,y])=>new T.Vector2(x,y)),32);}
 else if(shape==='bowl'||shape==='pedestal'){const points=shape==='bowl'?[[0,0],[.28,0],[.34,.23],[.43,.57],[.5,.84],[.5,1],[.43,1],[.39,.74],[.29,.5],[0,.5]]:[[0,0],[.5,0],[.5,.12],[.29,.19],[.23,.43],[.32,.69],[.45,.85],[.45,1],[0,1]];g=new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y-.5)),24);}
 else if(shape==='octroof'){g=new T.CylinderGeometry(0,.5/Math.cos(Math.PI/8),1,8,1,false,Math.PI/8);}
 else if(shape==='umbrella-cone'){g=new T.ConeGeometry(.5,1,24);}
 else if(shape==='tropical-leaf'){
  // Broad tapered blade with arched center and a folded midrib.
  const vertices=[],steps=12,at=(t,u)=>{
   const spread=.5*Math.pow(Math.sin(Math.PI*t),.85),rise=-.5+Math.sin(t*Math.PI*.70)*.98;
   return [u*spread,rise-.11*Math.abs(u)*Math.sin(Math.PI*t),t-.5];
  };
  for(let i=0;i<steps;i++)for(let j=0;j<4;j++){
   const t=i/steps,t2=(i+1)/steps,u=j/2-1,u2=(j+1)/2-1,A=at(t,u),B=at(t2,u),C=at(t2,u2),D=at(t,u2);
   vertices.push(...A,...B,...C,...A,...C,...D);
  }
  g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.computeVertexNormals();
 }
 else if(shape==='pot-shell'){g=new T.LatheGeometry([[.28,-.5],[.33,-.46],[.44,.34],[.5,.38],[.5,.5],[.42,.5],[.40,.36],[.24,-.36],[0,-.36],[0,-.5]].map(([x,y])=>new T.Vector2(x,y)),24);}
 else if(shape==='octdeck'){g=new T.CylinderGeometry(.5/Math.cos(Math.PI/8),.5/Math.cos(Math.PI/8),1,8,1,false,Math.PI/8);}
 else if(shape==='hiproof'){const A=[-.5,-.5,-.5],B=[.5,-.5,-.5],C=[.5,-.5,.5],D=[-.5,-.5,.5],E=[-.23,.5,0],F=[.23,.5,0];g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([A,B,F,A,F,E,D,E,F,D,F,C,A,D,E,B,F,C,A,D,C,A,C,B].flat(),3));g.computeVertexNormals();}
 else if(shape==='sailroof'){g=new T.PlaneGeometry(1,1,12,12);g.rotateX(-Math.PI/2);const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i);a.setY(i,.15+1.2*x*z-.25*(1-4*x*x)*(1-4*z*z));}g.computeVertexNormals();}
 else if(shape==='nestfront'){const face=new T.Shape();face.moveTo(-.5,-.5);face.lineTo(.5,-.5);face.lineTo(.5,.5);face.lineTo(-.5,.5);face.closePath();const hole=new T.Path();hole.absarc(0,.13,.18,0,Math.PI*2,true);face.holes.push(hole);g=new T.ExtrudeGeometry(face,{depth:1,bevelEnabled:false,curveSegments:12});g.translate(0,0,-.5);}
 else if(shape==='roof'){const A=[-.5,-.5,-.5],B=[.5,-.5,-.5],C=[.5,-.5,.5],D=[-.5,-.5,.5],E=[-.5,.5,0],F=[.5,.5,0];g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([A,B,F,A,F,E,D,E,F,D,F,C,A,D,E,B,F,C,A,D,C,A,C,B].flat(),3));g.computeVertexNormals();}
 else g=new T.BoxGeometry(1,1,1);
 g=geo(g);geos.set(shape,g);return g;}
 let detailedParts=0,steppedCount=0,fieldParts=0;const fieldMaterials=new Map();function addField(o){const F=globalThis.StudioFieldstone,a=F.style(o),vertical=false,cells=F.plan(o),limit=16000;if(!cells.length)return;const sections=fieldParts+cells.length>limit?[{poly:[[-o.w/2,-(vertical?o.height:o.h)/2],[o.w/2,-(vertical?o.height:o.h)/2],[o.w/2,(vertical?o.height:o.h)/2],[-o.w/2,(vertical?o.height:o.h)/2]],color:F.palettes[a.material][0]}]:cells;const angle=(o.angle||0)*Math.PI/180,co=Math.cos(angle),si=Math.sin(angle),base=world(o.x,o.y),place=(u,v,z)=>{const localZ=vertical?z:v,X=o.x+u*co-localZ*si,Y=o.y+u*si+localZ*co,at=world(X,Y);return [at.x,vertical?base.y+v+o.height/2:at.y+z+o.height/2+.035,at.z];},g=fieldPrisms(T,sections,place,vertical?o.h:o.height,vertical);if(!fieldMaterials.has(a.material)){const tex=structureTexture?.(a.material+'-layered');fieldMaterials.set(a.material,mat('#ffffff',{...(tex||{}),vertexColors:true,flatShading:true,side:T.DoubleSide}));}fieldMesh(g,fieldMaterials.get(a.material));fieldParts+=sections.length;}
function addPaving(o,points){const P=globalThis.StudioPaving;if(!P||!o.paving)return;const a=o.paving,cells=P.pieces(o,points).slice(0,Math.max(0,16000-fieldParts));if(!cells.length)return;const g=fieldPrisms(T,cells,(x,y,z)=>{const at=world(x,y);return [at.x,at.y+z+.12,at.z];},.12,false);if(!fieldMaterials.has(a.material)){const tex=P.manufactured(a.kind)?null:structureTexture?.(a.material+'-layered');fieldMaterials.set(a.material,mat('#ffffff',{...(tex||{}),vertexColors:true,flatShading:true,side:T.DoubleSide}));}fieldMesh(g,fieldMaterials.get(a.material));fieldParts+=cells.length;}
let fenceParts=0,fenceMaterial=null;function addFence(o,detail){const F=globalThis.StudioFences,parts=F.pieces(o,detail&&fenceParts<16000),remaining=Math.max(0,30000-fenceParts);if(!parts.length||!remaining)return;const a=(o.angle||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),place=(x,z,y)=>world(o.x+x*co-z*si,o.y+x*si+z*co,y),chosen=parts.slice(0,remaining),g=geo(F.geometry(T,chosen,place));if(!fenceMaterial)fenceMaterial=mat('#ffffff',{vertexColors:true,flatShading:true,side:T.DoubleSide,roughness:.99});const mesh=new T.Mesh(g,fenceMaterial);mesh.castShadow=shadowOn;mesh.receiveShadow=true;scene.add(mesh);fenceParts+=chosen.length;}
let habitatParts=0,habitatMaterial=null;function addHabitat(o,detail){const H=globalThis.StudioHabitat,parts=H.pieces(o,detail&&habitatParts<10000),remaining=Math.max(0,20000-habitatParts);if(!parts.length||!remaining)return;const a=(o.angle||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),base=world(o.x,o.y),place=(x,z,y)=>new T.Vector3(base.x+x*co-z*si,base.y+y,base.z+x*si+z*co),chosen=parts.slice(0,remaining),g=geo(H.geometry(T,chosen,place));if(!habitatMaterial)habitatMaterial=mat('#ffffff',{vertexColors:true,flatShading:true,side:T.DoubleSide,roughness:1});const mesh=new T.Mesh(g,habitatMaterial);mesh.castShadow=shadowOn;mesh.receiveShadow=true;scene.add(mesh);habitatParts+=chosen.length;}
let ecoParts=0,ecoMaterial=null;function addEco(o,detail){const E=globalThis.StudioEcoObjects,H=globalThis.StudioHabitat,remaining=Math.max(0,18000-ecoParts);if(!remaining)return;const a=(o.angle||0)*Math.PI/180,co=Math.cos(a),si=Math.sin(a),base=world(o.x,o.y),place=(x,z,y)=>new T.Vector3(base.x+x*co-z*si,base.y+y,base.z+x*si+z*co),parts=o.kind==='wildlifebasin'?[]:E.pieces(o,detail&&ecoParts<9000).slice(0,remaining);if(o.kind!=='wildlifebasin'&&!parts.length)return;const g=geo(o.kind==='wildlifebasin'?E.basinGeometry(T,o,place):H.geometry(T,parts,place));if(!ecoMaterial)ecoMaterial=mat('#ffffff',{vertexColors:true,flatShading:true,side:T.DoubleSide,roughness:.91});const mesh=new T.Mesh(g,ecoMaterial);mesh.castShadow=shadowOn;mesh.receiveShadow=true;scene.add(mesh);ecoParts+=parts.length||1;}
// Keep structural material recipes and transforms unchanged; collect compatible opaque instances across nearby structures.
const structureBuckets=new Map();let structureOriginal=0,structureBatches=0,structureInstances=0;
function emitStructure(g,recipe,color,extra,base,matrices){
 if(!matrices.length)return;structureOriginal++;structureInstances+=matrices.length;
 if(!batchOpaque){const m=new T.InstancedMesh(g,mat(color,extra),matrices.length);matrices.forEach((v,i)=>m.setMatrixAt(i,v));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();m.castShadow=shadowOn;m.receiveShadow=true;scene.add(m);structureBatches++;return;}
 const key=g.uuid+'|'+recipe+'|'+Math.floor(base.x/64)+'|'+Math.floor(base.z/64);let b=structureBuckets.get(key);if(!b){b={g,extra,items:[]};structureBuckets.set(key,b);}for(const matrix of matrices)b.items.push({matrix,color});
}
function finishStructures(){const tint=new T.Color();for(const b of structureBuckets.values())for(let from=0;from<b.items.length;from+=4096){const items=b.items.slice(from,from+4096),m=new T.InstancedMesh(b.g,mat('#ffffff',b.extra),items.length);items.forEach(({matrix,color},i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,tint.set(color));});m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.computeBoundingSphere();m.castShadow=shadowOn;m.receiveShadow=true;scene.add(m);structureBatches++;}structureBuckets.clear();}
let pergolaParts=0;function addPergola(o){const P=o.kind==='crossing'?globalThis.StudioCrossing:o.kind==='shadesail'?globalThis.StudioSail:o.kind==='pavilion'?globalThis.StudioPavilion:o.kind==='gazebo'?globalThis.StudioGazebo:globalThis.StudioPergola,base=world(o.x,o.y),mount=model&&globalThis.StudioAssembly.mount(model,o),angle=(o.angle||0)*Math.PI/180,qSite=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-angle),groups=new Map();if(mount)base.y=world(mount.deck.x,mount.deck.y).y+mount.deck.height;const ends=model?globalThis.StudioAssembly.endpoints(model,o,(x,z)=>world(x,z).y-base.y):{},layout=o.kind==='crossing'?P.layout(o,(x,z)=>world(o.x+x*Math.cos(angle)-z*Math.sin(angle),o.y+x*Math.sin(angle)+z*Math.cos(angle)).y-base.y,ends):P.layout(o);if(layout.faces&&pergolaParts<12000){const byColor=new Map();for(const face of layout.faces){if(!byColor.has(face.color))byColor.set(face.color,[]);byColor.get(face.color).push(...face.points.flat());}for(const [color,pos] of byColor){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();const m=new T.Mesh(geo(g),mat(color,{side:T.DoubleSide,roughness:.92}));m.position.copy(base);m.quaternion.copy(qSite);m.castShadow=shadowOn;m.receiveShadow=true;scene.add(m);}}for(const p of layout.parts.slice(0,Math.max(0,12000-pergolaParts))){const a=P.normalize(o),wood=(['gazebo','pavilion'].includes(o.kind)||a.timber==='grain')&&structureModule&&['cedar','darkwood','gray'].includes(a.frame)&&['frame','post','rafter','brace','privacy','truss'].includes(p.role),key=p.color+'|'+(wood?'wood':'plain');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(p);}for(const [key,parts] of groups){const [color,finish]=key.split('|'),g=finish==='wood'?geometry('woodboxx'):box,extra={...(finish==='wood'?structureTexture?.('wood')||{}:{}),roughness:.88},matrices=[],d=new T.Object3D();parts.forEach((p,i)=>{const a=new T.Vector3(...p.a),b=new T.Vector3(...p.b),v=b.clone().sub(a),length=v.length();d.position.copy(a.add(b).multiplyScalar(.5).applyQuaternion(qSite).add(base));d.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),v.normalize());d.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),p.roll)).premultiply(qSite);d.scale.set(length,p.h,p.d);d.updateMatrix();matrices.push(d.matrix.clone());});emitStructure(g,'beam-'+finish,color,extra,base,matrices);pergolaParts+=parts.length;}}let deckParts=0;function addDeck(o,grade=null){const D=globalThis.StudioDeck;if(deckParts>=8000)return;const a=D.normalize(o),base=world(o.x,o.y),angle=(o.angle||0)*Math.PI/180,g=geo(D.geometry(T,o)),m=mat('#ffffff',{vertexColors:true,side:T.DoubleSide,roughness:.85}),mesh=new T.Mesh(g,m);if(grade!==null)base.y=grade;mesh.position.copy(base);mesh.rotation.y=-angle;mesh.castShadow=shadowOn;mesh.receiveShadow=true;scene.add(mesh);deckParts++;const groups=new Map();for(const p of D.edgeParts(o).slice(0,Math.max(0,8000-deckParts))){if(!groups.has(p.color))groups.set(p.color,[]);groups.get(p.color).push(p);}for(const [color,parts] of groups){const matrices=[],dummy=new T.Object3D();parts.forEach((p,i)=>{dummy.position.set(base.x+p.x*Math.cos(angle)-p.z*Math.sin(angle),base.y+p.y,base.z+p.x*Math.sin(angle)+p.z*Math.cos(angle));dummy.scale.set(p.w,p.h,p.d);dummy.rotation.y=p.angle-angle;dummy.updateMatrix();matrices.push(dummy.matrix.clone());});emitStructure(box,'deck-edge',color,{roughness:.85},base,matrices);deckParts+=parts.length;}for(const t of D.tiers(o)){const x=o.x+t.x*Math.cos(angle)-t.y*Math.sin(angle),y=o.y+t.x*Math.sin(angle)+t.y*Math.cos(angle);addDeck({...t,x,y,angle:(o.angle||0)+t.angle},base.y);}const posts=D.supports(o).slice(0,Math.max(0,8000-deckParts));if(!posts.length)return;const matrices=[],dummy=new T.Object3D();for(let i=0;i<posts.length;i++){const [x,y]=posts[i],p=world(o.x+x*Math.cos(angle)-y*Math.sin(angle),o.y+x*Math.sin(angle)+y*Math.cos(angle)),h=Math.max(.01,base.y+o.height-a.thickness-p.y);dummy.position.set(p.x,p.y+h/2,p.z);dummy.scale.set(.45,h,.45);dummy.rotation.y=-angle;dummy.updateMatrix();matrices.push(dummy.matrix.clone());}emitStructure(box,'deck-support',D.colors[a.finish],{roughness:.9},base,matrices);deckParts+=posts.length;}
function describePart(o,p){const placed=localPlacement(o,p),finish=p.shape.startsWith('rustic-')?'rustic-bark':p.shape.startsWith('stone-')?(o.kind.startsWith('sandstone')?'sandstone-layered':'limestone-layered')+(p.shape.includes('-sawn-')?'-sawn':''):structureModule?structureModule.hardFinish(o.kind,p):'plain',shape=finish==='wood'&&p.shape==='box'?'woodbox'+structureModule.grainAxis(placed.scale):p.shape,opacity=p.opacity??1,legacyKey=shape+'|'+p.color+'|'+finish+'|'+opacity,instanceColor=batchOpaque&&opacity===1,key=instanceColor?shape+'|instance-color|'+finish+'|1':legacyKey;if(o.foundation>0&&p.y-p.h/2<.025){placed.z-=o.foundation/2;placed.scale[1]+=o.foundation;}return {placed,finish,shape,opacity,legacyKey,instanceColor,key};}
function add(original,detail){if(original.kind==='crossing'||original.kind==='shadesail'&&original.sail||original.kind==='pavilion'&&original.pavilion||original.kind==='gazebo'&&original.gazebo||original.kind==='pergola'&&original.pergola){addPergola(original);return;}if(original.kind==='deck'){addDeck(original);return;}if(globalThis.StudioEcoObjects.kinds.includes(original.kind)){addEco(original,detail);return;}if(globalThis.StudioHabitat.kinds.includes(original.kind)){addHabitat(original,detail);return;}if(globalThis.StudioFences.kinds.includes(original.kind)){addFence(original,detail);return;}if(globalThis.StudioFieldstone.kinds.includes(original.kind)){const sections=steppedSections(original,(x,y)=>world(x,y).y);if(sections.length>1)steppedCount++;for(const o of sections)addField(o);return;}const sections=steppedSections(original,(x,y)=>world(x,y).y);if(sections.length>1)steppedCount++;for(const o of sections){let parts=hardParts(o,detail&&detailedParts<30000);if(detail&&detailedParts+parts.length>30000)parts=hardParts(o,false);detailedParts+=parts.length;for(const p of parts){const {placed,finish,shape,opacity,legacyKey,instanceColor,key}=describePart(o,p);legacyKeys.add(legacyKey);let b=buckets.get(key);if(!b){b={shape,color:instanceColor?'#ffffff':p.color,finish,opacity,instanceColor,items:[]};buckets.set(key,b);}b.items.push({o,p:placed,color:p.color,raw:movableHardscape(o)?p:null});}}}
 function finish(){finishFields();finishStructures();const dummy=new T.Object3D(),instanceTint=new T.Color();let count=0;for(const [key,b] of buckets){const mk=b.color+'|'+b.finish+'|'+b.opacity;let material=mats.get(mk);if(!material){const texture=['plain','rustic-bark'].includes(b.finish)?null:structureTexture?.(b.finish);material=mat(b.color,{...(texture||{}),vertexColors:b.finish.includes('-layered')||b.finish==='rustic-bark',flatShading:true,side:T.DoubleSide,roughness:.98,transparent:b.opacity<1,opacity:b.opacity,depthWrite:b.opacity>=1});mats.set(mk,material);}const mesh=new T.InstancedMesh(geometry(b.shape),material,b.items.length);for(let i=0;i<b.items.length;i++){const {o,p}=b.items[i],base=world(o.x,o.y);if(model&&o.deckMount)base.y=globalThis.StudioFurniture.base(model,o,(x,y)=>world(x,y).y);if(globalThis.StudioRetaining.kinds.includes(o.kind))base.y=world(p.x,p.y).y;dummy.position.set(base.x+p.x-o.x,base.y+p.z,base.z+p.y-o.y);dummy.rotation.set(0,p.angle,p.pitch||0,'YXZ');dummy.scale.set(...p.scale);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);if(movableHardscape(o)){if(!movableRefs.has(o.id))movableRefs.set(o.id,[]);movableRefs.get(o.id).push({mesh,index:i,raw:b.items[i].raw,key});}if(b.instanceColor)mesh.setColorAt(i,instanceTint.set(b.items[i].color));}mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.computeBoundingSphere();mesh.castShadow=shadowOn&&b.opacity>=1;mesh.receiveShadow=true;scene.add(mesh);meshes.set(key,mesh);count+=b.items.length;}buckets.clear();return count+fieldParts+fenceParts+habitatParts+ecoParts+deckParts+pergolaParts;}
 function transformObjects(objects){
  // Preflight every part before writing a single instance. Material/geometry bucket changes require a rebuild.
  const pending=[];for(const o of objects){const refs=movableRefs.get(o.id);if(!movableHardscape(o)||!refs?.length)return false;const base=world(o.x,o.y);for(const ref of refs){if(!ref.raw)return false;const {placed:p,key}=describePart(o,ref.raw);if(key!==ref.key||![p.x,p.y,p.z,p.angle,...p.scale,base.x,base.y,base.z].every(Number.isFinite))return false;pending.push({ref,p,base,o});}}
  const dirty=new Set(),dummy=new T.Object3D();for(const {ref,p,base,o} of pending){dummy.position.set(base.x+p.x-o.x,base.y+p.z,base.z+p.y-o.y);dummy.rotation.set(0,p.angle,p.pitch||0,'YXZ');dummy.scale.set(...p.scale);dummy.updateMatrix();ref.mesh.setMatrixAt(ref.index,dummy.matrix);dirty.add(ref.mesh);}for(const mesh of dirty){mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();if(mesh.boundingBox)mesh.computeBoundingBox();}return true;
 }
 return {add,addPaving,finish,transformObjects,get steppedCount(){return steppedCount;},get fieldParts(){return fieldParts;},get batching(){return {legacy:legacyKeys.size+fieldOriginal+structureOriginal,actual:meshes.size+fieldBatches+structureBatches,genericLegacy:legacyKeys.size,genericActual:meshes.size,fieldOriginal,fieldBatches,structureOriginal,structureBatches,structureInstances,enabled:batchOpaque};}};
}
