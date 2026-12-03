/* MIT original generic everyday outdoor objects; dimensions in feet. */
(function(g){'use strict';
const rows=[
['parkflagpole','Municipal flagpole (bare)',1.8,1.8,20,'#b9c2c3'],
['historicmarker','Historic interpretive marker (blank plaque)',2.2,0.65,5,'#675c49'],
['petwastestation','Pet waste bag dispenser and bin',2.1,2,6,'#425b4b'],
['parktrash','Commercial slatted trash receptacle',2.2,2.2,3.2,'#343b38'],
['parkrecycle','Commercial dome-top recycling receptacle',2.2,2.2,3.4,'#35658d'],
['parkfountain','Large circular formal fountain',17,17,7,'#c3b59a'],
['playtower','Play tower with slide (concept)',16,12,11,'#bd945e'],
['playclimber','Freestanding climbing frame (concept)',9,8,7,'#9d7952'],
['playswingbelt','Commercial swing set — four belt seats (concept)',32,9,9,'#59696b'],
['playswingmixed','Commercial swing set — two belt and two adaptive seats (concept)',24,10,9,'#59696b'],
['playroundabout','Inclusive playground roundabout (concept)',8.8,8.8,3.4,'#657f78'],
['playroundaboutcanopy','Inclusive covered playground roundabout (concept)',8.8,8.8,8,'#168f9c'],
['playhexlarge','Multi-pod geometric climbing structure (ages 5–12 concept)',24,21,13,'#ba9450'],
['playhexjunior','Junior geometric climbing structure (ages 2–5 concept)',19.5,16.5,9,'#ba9450'],
['playdoublerocker','Double spring playground rocker (concept)',3.8,2.4,2.7,'#63877c'],
['playmetallophone','Outdoor metallophone (concept)',3.6,1.8,3.4,'#527e91'],
['playdrum','Outdoor standing drum (concept)',2.4,1.7,2.8,'#628c70'],
['playmoundtunnel','Synthetic turf play mound with crawl tunnel (concept)',10,10,3.2,'#d9b329'],
['playtrackride','Two-way overhead playground track ride (concept)',34,5,10,'#168f9c'],
['playagejunior','Playground welcome sign — ages 2–5',1.5,.4,3.5,'#687573'],
['playagesenior','Playground welcome sign — ages 5–12',1.5,.4,3.5,'#687573'],
['parkrestroom','Park restroom / storage masonry enclosure (concept)',16,12,9,'#b9aa87'],
['ironpicketfence','Decorative metal picket fence — white',8,.35,4,'#e4e3da'],
['darkpicketfence','Decorative metal picket fence — charcoal',8,.35,4,'#343b38'],
['brickcapcolumn','Brick column with limestone cap',2.5,2.5,5,'#a56c55'],
['commercialbench','Commercial slatted park bench',6,2.3,3,'#343b38'],
['bikerack','Commercial inverted-U bicycle rack',2.8,0.55,2.8,'#515c5b'],
['waterTower','Elevated municipal water tower',38,38,100,'#b9c5c9'],
['utilitypole','Wood utility pole with crossarm',10,3,35,'#806449'],
['overheadspan','Overhead utility wire span',60,2,30,'#424849'],
['parkinglight','Commercial parking lot light',6,3,24,'#515957'],
['monumentsign','Limestone monument sign',8,2.5,5,'#c8bea8'],
['hvaccabinet','Commercial mechanical cabinet',5,3.5,4,'#929c9b'],
['coirlog','Coir erosion-control log',10,1,1,'#967549'],
['trashcart','Wheeled trash can',2.2,2.6,3.7,'#414a42'],
['recyclingcart','Wheeled recycling bin',2.2,2.6,3.7,'#416b91'],
['roundtrashcan','Round outdoor trash can',2,2,2.8,'#68716b'],
['wheelbarrow','Garden wheelbarrow',2.3,4.8,2.2,'#617c48'],
['gardenwagon','Garden utility wagon',2.3,4.4,2.1,'#65764a'],
['hosereel','Garden hose reel',1.9,1.5,2.0,'#536d42'],
['wateringcan','Watering can',.9,1.7,1.05,'#658878'],
['gardenbucket','Utility bucket',1,1,1.2,'#a77b48'],
['deckbox','Outdoor storage box',4.5,2,2.1,'#786b54'],
['woodgate','Wood privacy gate (open)',4,4,6,'#b3956c'],
['treestakes','Young tree support stakes',3.4,.45,5,'#99805d'],
['hosebib','Outdoor water spigot / riser',.65,.65,1.8,'#89908b'],
['caststonefountain','Formal two-tier cast-stone fountain',4,4,4.5,'#c3b59a'],
['modernfountain','Rectangular architectural fountain',6,2.8,3.1,'#666e6b'],
['modernplanter','Charcoal rectangular architectural planter',5,1.8,1.8,'#424948'],
['slatscreen','Horizontal slat privacy screen',6,.45,6,'#8b7157'],
['tropicalpot','Tropical foliage in decorative pot (generic)',3.4,3.4,4.5,'#b77b5e']
];
const catalog=Object.fromEntries(rows.map(([k,name,w,h,height,color])=>[k,{name,w,h,height,color,side:'#42463e',...(['ironpicketfence','darkpicketfence'].includes(k)?{linear:true}:{})}])),kinds=Object.keys(catalog);
const signGlyphs={"0":"01110 10001 10011 10101 11001 10001 01110","1":"00100 01100 00100 00100 00100 00100 01110","2":"01110 10001 00001 00010 00100 01000 11111","3":"11110 00001 00001 01110 00001 00001 11110","4":"00010 00110 01010 10010 11111 00010 00010","5":"11111 10000 10000 11110 00001 00001 11110","6":"01110 10000 10000 11110 10001 10001 01110","7":"11111 00001 00010 00100 01000 01000 01000","8":"01110 10001 10001 01110 10001 10001 01110","9":"01110 10001 10001 01111 00001 00001 01110","A":"01110 10001 10001 11111 10001 10001 10001","B":"11110 10001 10001 11110 10001 10001 11110","C":"01111 10000 10000 10000 10000 10000 01111","D":"11110 10001 10001 10001 10001 10001 11110","E":"11111 10000 10000 11110 10000 10000 11111","F":"11111 10000 10000 11110 10000 10000 10000","G":"01111 10000 10000 10111 10001 10001 01111","H":"10001 10001 10001 11111 10001 10001 10001","I":"11111 00100 00100 00100 00100 00100 11111","J":"00111 00010 00010 00010 10010 10010 01100","K":"10001 10010 10100 11000 10100 10010 10001","L":"10000 10000 10000 10000 10000 10000 11111","M":"10001 11011 10101 10101 10001 10001 10001","N":"10001 11001 10101 10011 10001 10001 10001","O":"01110 10001 10001 10001 10001 10001 01110","P":"11110 10001 10001 11110 10000 10000 10000","Q":"01110 10001 10001 10001 10101 10010 01101","R":"11110 10001 10001 11110 10100 10010 10001","S":"01111 10000 10000 01110 00001 00001 11110","T":"11111 00100 00100 00100 00100 00100 00100","U":"10001 10001 10001 10001 10001 10001 01110","V":"10001 10001 10001 10001 10001 01010 00100","W":"10001 10001 10001 10101 10101 11011 10001","X":"10001 10001 01010 00100 01010 10001 10001","Y":"10001 10001 01010 00100 00100 00100 00100","Z":"11111 00001 00010 00100 01000 10000 11111","-":"00000 00000 00000 11111 00000 00000 00000","&":"01100 10010 10100 01000 10101 10010 01101",".":"00000 00000 00000 00000 00000 00110 00110","'":"00100 00100 01000 00000 00000 00000 00000"};
const signPanels={charcoal:'#48544e',bronze:'#70533e',green:'#344e42',cream:'#e3d9c4'},signLetters={ivory:'#f5edda',white:'#ffffff',black:'#303632',gold:'#d2b476'};
function signStyle(o){return {title:'',subtitle:'',panel:'charcoal',letters:'ivory',...o.sign};}
const playThemes={original:'Original colors',coastal:'Teal, silver & blue',woodland:'Forest green & tan',bright:'Red, yellow & blue'};
const themeKinds=['playtower','playclimber','playhexlarge','playhexjunior','playswingbelt','playswingmixed','playroundabout','playroundaboutcanopy','playdoublerocker','playmetallophone','playdrum'];
const roleColors={coastal:{frame:'#b8c4c5',accent:'#149eae',panel:'#e2e7e3',slide:'#1561a0',dark:'#252c30',roof:'#245bb0'},woodland:{frame:'#54644e',accent:'#a48757',panel:'#cfc5a8',slide:'#647a4e',dark:'#333e34',roof:'#486545'},bright:{frame:'#69767b',accent:'#e8b331',panel:'#e55342',slide:'#276bb4',dark:'#343841',roof:'#276bb4'}};
const sourceRoles={ '#586964':'frame','#c9a44c':'accent','#4e5957':'dark','#7e9691':'slide','#555c57':'dark','#bba348':'panel','#59696b':'frame','#a0a7a5':'frame','#353d3c':'dark','#517f88':'accent','#647775':'frame','#668c92':'panel','#39494a':'dark','#899694':'frame','#4d8783':'accent','#d1ad4f':'panel','#507e94':'slide','#687573':'frame','#394341':'dark','#528378':'accent','#aa8059':'frame','#5b6764':'frame','#b98d59':'dark','#a5b3a0':'slide','#817052':'roof','#6b7772':'frame','#ae8a5d':'accent','#168f9c':'accent','#245bb0':'roof','#e2e7e3':'panel'};
const swingSeatTypes={belt:'Belt seat',toddler:'Enclosed toddler bucket',harness:'Molded harness seat'};
const swingKinds=['playswingbelt','playswingmixed'];
const swingSeats=o=>o.swingSeats|| (o.kind==='playswingmixed'?['belt','belt','harness','harness']:['belt','belt','belt','belt']);
function valid(o){if(o.swingSeats!==undefined&&!(o.type==='hard'&&swingKinds.includes(o.kind)&&Array.isArray(o.swingSeats)&&o.swingSeats.length===4&&o.swingSeats.every(v=>Object.hasOwn(swingSeatTypes,v))))return false;if(o.playTheme!==undefined&&!(o.type==='hard'&&themeKinds.includes(o.kind)&&Object.hasOwn(playThemes,o.playTheme)))return false;const a=o.sign;return a===undefined||o.type==='hard'&&o.kind==='monumentsign'&&a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>k==='title'||k==='subtitle'?typeof a[k]==='string'&&a[k].length<=32&&/^[A-Za-z0-9 &.'-]*$/.test(a[k]):k==='panel'?Object.hasOwn(signPanels,a[k]):k==='letters'&&Object.hasOwn(signLetters,a[k]));}
// Linked spans are visualization-only; the pole positions and heights are design inputs.
function validUtility(o){const a=o.utilityLink,p=o.wireProfile;
 if(a===undefined&&p===undefined)return true;
 return o.type==='hard'&&o.kind==='overheadspan'&&!!a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>['from','to','sag'].includes(k))&&typeof a.from==='string'&&typeof a.to==='string'&&a.from!==a.to&&Number.isFinite(a.sag)&&a.sag>=0&&a.sag<=20&&(p===undefined||Array.isArray(p)&&p.length===3&&p.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(v=>Array.isArray(v)&&v.length===3&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<=5000))));
}
function siteZ(m,x,y){let z=(x-m.width/2)*(m.grade?.x||0)/100+(y-m.depth/2)*(m.grade?.y||0)/100;for(const o of m.objects){if(o.type!=='terrain')continue;const q=((x-o.x)/(o.w/2))**2+((y-o.y)/(o.h/2))**2;if(q<1)z+=(o.kind==='berm'?1:-1)*o.height*(1-q)**2;}return z;}
function reconcileUtilities(m){const poles=new Map(m.objects.filter(o=>o.type==='hard'&&o.kind==='utilitypole').map(o=>[o.id,o]));for(const o of m.objects){if(o.kind!=='overheadspan'||!o.utilityLink)continue;const {from,to}=o.utilityLink,a=poles.get(from),b=poles.get(to),len=a&&b?Math.hypot(b.x-a.x,b.y-a.y):0;
 if(!a||!b||len<.25){delete o.utilityLink;delete o.wireProfile;continue;}
 const angle=Math.atan2(b.y-a.y,b.x-a.x),co=Math.cos(angle),si=Math.sin(angle);o.x=(a.x+b.x)/2;o.y=(a.y+b.y)/2;o.w=len;o.h=Math.max(.5,a.w,b.w);o.angle=angle*180/Math.PI;const base=siteZ(m,o.x,o.y);
 // Keep wire order consistent even when a pole is rotated by 180 degrees.
 const terminal=(p,k)=>{const ang=(p.angle||0)*Math.PI/180,flip=Math.cos(ang)*(-si)+Math.sin(ang)*co<0?-1:1,dx=k*.42*p.w*Math.cos(ang)*flip,dy=k*.42*p.w*Math.sin(ang)*flip,x=p.x+dx-o.x,y=p.y+dy-o.y;return [co*x+si*y,siteZ(m,p.x,p.y)+.944*p.height-base,-si*x+co*y];};
 o.wireProfile=[-1,0,1].map(k=>[terminal(a,k),terminal(b,k)]);o.height=Math.max(1,...o.wireProfile.flat().map(v=>v[1]));
 }}
function utilityParts(o,detail){const out=[],n=detail?24:12;for(const [a,b] of o.wireProfile){const at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-(o.utilityLink.sag||0)*4*t*(1-t),a[2]+(b[2]-a[2])*t];for(let i=0;i<n;i++){const p=at(i/n),q=at((i+1)/n),dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],d=Math.hypot(dx,dy,dz);if(d<.00001)continue;out.push({shape:'box',color:'#424849',x:(p[0]+q[0])/2/o.w,y:(p[1]+q[1])/2/o.height,z:(p[2]+q[2])/2/o.h,w:(d+.018)/o.w,h:.055/o.height,d:.055/o.h,turn:Math.atan2(dz,dx),pitch:Math.atan2(dy,Math.hypot(dx,dz))});}}return out;}
function signText(o,b){const a=signStyle(o),lines=[a.title,a.subtitle].filter(Boolean);for(const [j,raw] of lines.entries()){const label=raw.toUpperCase(),n=label.length*6-1;if(n<1)continue;const unit=Math.min(.58*o.w/n,.16*o.height/7),cy=lines.length===1?.56:j===0?.65:.47;for(const [i,ch] of [...label].entries()){const rows=signGlyphs[ch]?.split(' ')||[];for(const [y,row] of rows.entries()){for(let x=0;x<5;){if(row[x]!=='1'){x++;continue;}let end=x+1;while(end<5&&row[end]==='1')end++;const mid=(i*6+(x+end-1)/2-(n-1)/2)*unit/o.w;for(const side of [-1,1])b(signLetters[a.letters],side*mid,cy+(3-y)*unit/o.height,side*.471,(end-x)*unit/o.w*.96,unit/o.height*.94,.006);x=end;}}}}}
// Normalized open-ended shell, along local Z. Outer hill, end faces and separate tunnel lining.
function moundVertices(section,detail=true){
 const n=detail?32:16,m=detail?16:8,vertices=[];
 const q=(a,b,c,d)=>vertices.push(...a,...b,...c,...a,...c,...d);
 const at=(j,i,inside)=>{const t=j/m,z=t-.5,theta=Math.PI*i/n,s=Math.sin(Math.PI*t),r=inside?.16:.23+.27*s,h=inside?.67:.79+.21*s;return [r*Math.cos(theta),-.5+h*Math.sin(theta),z];};
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  if(section==='lining')q(at(j,i,true),at(j,i+1,true),at(j+1,i+1,true),at(j+1,i,true));
  else q(at(j,i,false),at(j+1,i,false),at(j+1,i+1,false),at(j,i+1,false));
 }
 if(section==='shell'){for(const j of [0,m])for(let i=0;i<n;i++)q(at(j,i,false),at(j,i+1,false),at(j,i+1,true),at(j,i,true));
 for(const i of [0,n])for(let j=0;j<m;j++)q(at(j,i,false),at(j,i,true),at(j+1,i,true),at(j+1,i,false));}
 return vertices;
}
function parts(o,detail=true){const k=o.kind,a=catalog[k];if(!a)return [];const c=a.color,dark='#303632',metal='#89908b',out=[];
const p=(shape,color,x,y,z,w,h,d,turn=0)=>out.push({shape,color,x,y,z,w,h,d,turn}),b=(...a)=>p('box',...a),cy=(...a)=>p('cylinder',...a),wheel=(x,y,z,w,h,d)=>{p('yardwheel',dark,x,y,z,w,h,d);p('yardwheel',metal,x,y,z,w*1.08,h*.43,d*.43);};
if(k==='trashcart'||k==='recyclingcart'){b(c,0,.46,0,.82,.74,.80);b(c,0,.82,0,.92,.14,.86);b(dark,0,.925,0,.98,.07,.93);b(c,0,.975,0,.94,.035,.90);for(const x of [-.42,.42]){wheel(x,.12,.34,.11,.22,.31);b(dark,x,.77,.38,.065,.18,.08);}b(dark,0,.88,.46,.78,.045,.075);if(detail)for(const x of [-.29,-.15,.15,.29])b(c,x,.44,-.41,.035,.59,.035);b('#a3b1a3',0,.63,-.421,.23,.12,.02);}
else if(k==='ironpicketfence'||k==='darkpicketfence'){
 const post=Math.min(.15/o.w,.09),rail=Math.min(.09/o.height,.07),pick=Math.min(.055/o.w,.045),depth=Math.min(1,.09/o.h),n=Math.min(180,Math.max(2,Math.ceil(o.w/.43)));
 for(const x of [-.5+post/2,.5-post/2]){b(c,x,.47,0,post,.94,1);b(c,x,.955,0,post*1.35,.05,1.1);}
 for(const y of [.18,.79])b(c,0,y,0,1-post,rail,depth);
 for(let j=1;j<n;j++){const x=-.5+j/n;b(c,x,.53,0,pick,.89,depth*.72);b(c,x,.975,0,pick*1.55,.035,depth);}
}
else if(k==='brickcapcolumn'){
 const colors=['#9e5b47','#ac6c54','#b77c62','#965844'],cap='#d2c8ae',n=Math.min(60,Math.max(2,Math.ceil((o.height-.28)/.24))),base=.045,top=.91,step=(top-base)/n;
 b('#b4a995',0,base/2,0,.94,base,.94);
 b('#a49a89',0,(base+top)/2,0,.82,top-base,.82);
 for(let j=0;j<n;j++){const y=base+(j+.5)*step,num=Math.min(10,Math.max(2,Math.round(o.w/.69))),width=.86/num;
 for(let i=0;i<num;i++){const x=-.43+(i+.5)*width,shade=colors[(i+j*3)%4];for(const z of [-.42,.42])b(shade,x,y,z,width*.94,step*.91,.07);}
 const numZ=Math.min(10,Math.max(2,Math.round(o.h/.69))),dz=.78/numZ;
 for(let i=0;i<numZ;i++)for(const x of [-.42,.42])b(colors[(i+j+1)%4],x,y,-.39+(i+.5)*dz,.07,step*.91,dz*.94);
 }
 b(cap,0,.935,0,.98,.05,.98);b('#e0d6bd',0,.98,0,.90,.04,.90);
}
else if(k==='commercialbench'){
 const frame='#343d3b',slat='#78634d',n=detail?7:4;
 for(const x of [-.39,.39]){b(frame,x,.24,-.27,.055,.48,.09);b(frame,x,.24,.28,.055,.48,.09);b(frame,x,.71,-.34,.055,.58,.07);b(frame,x,.48,0,.065,.075,.88);b(frame,x,.72,.05,.07,.06,.70);b(frame,x,.60,.30,.05,.24,.06);}
 for(let i=0;i<n;i++)b(slat,0,.50,-.36+(i+.5)*.78/n,.96,.055,.72/n);
 for(let i=0;i<5;i++)b(i%2?slat:'#8b7358',0,.61+i*.085,-.36,.96,.07,.08);
}
else if(k==='bikerack'){
 const tube=Math.min(.12/o.w,.12/o.height,.18),d=Math.min(.8,.13/o.h);
 for(const x of [-.42,.42]){b(c,x,.43,0,tube,.86,d);b('#777e79',x,.015,0,tube*2,.03,1);}
 b(c,0,.94,0,.84,.12,d);
 for(const x of [-.40,.40])b(c,x,.87,0,tube*1.5,.14,d);
}
else if(k==='parktrash'||k==='parkrecycle'){
 const shell='#343d3b',n=detail?24:14;cy(shell,0,.06,0,.88,.12,.88);cy('#252a29',0,.46,0,.78,.75,.78);
 for(let j=0;j<n;j++){const t=j*2*Math.PI/n;b(shell,.43*Math.cos(t),.47,.43*Math.sin(t),.09,.75,.045,t+Math.PI/2);}
 for(const y of [.15,.82])cy('#505957',0,y,0,.95,.055,.95);
 if(k==='parkrecycle'){cy(c,0,.86,0,.97,.07,.97);cy(c,0,.93,0,.84,.10,.84);cy(c,0,.985,0,.50,.03,.50);b('#242b2d',0,.91,.415,.36,.10,.025);}
 else{cy(shell,0,.91,0,.98,.12,.98);cy('#151918',0,.975,0,.47,.025,.47);}
}
else if(k==='parkfountain'){
 const stone='#c5b79c',water='#79a3aa',rim='#ded3ba';
 cy('#aaa08b',0,.045,0,1,.09,1);p('bowl',stone,0,.17,0,.98,.25,.98);
 cy(water,0,.215,0,.80,.018,.80);p('pedestal',stone,0,.38,0,.22,.32,.22);
 p('bowl',rim,0,.58,0,.38,.20,.38);cy(water,0,.625,0,.29,.012,.29);
 p('pedestal',stone,0,.77,0,.10,.21,.10);cy(rim,0,.90,0,.065,.07,.065);
 for(let j=0;j<(detail?12:6);j++){const t=j*2*Math.PI/(detail?12:6);cy('#a8c9cb',.155*Math.cos(t),.42,.155*Math.sin(t),.009,.40,.009);out.at(-1).opacity=.75;}
 cy('#b8d2d0',0,.965,0,.012,.07,.012);out.at(-1).opacity=.75;
}
else if(k==='playtrackride'){
 // Static visualization of an overhead trolley track, two starting decks and disc seat.
 const post='#b8c4c5',rail='#168f9c',deck='#394341',chain='#353d3c',tube=Math.min(.4,o.w*.035,o.h*.09,o.height*.06);
 const beam=(A,B,t,col,wide=t)=>{const dx=(B[0]-A[0])*o.w,dy=(B[1]-A[1])*o.height,dz=(B[2]-A[2])*o.h,L=Math.hypot(dx,dy,dz);if(L<1e-7)return;b(col,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,L/o.w,t/o.height,wide/o.h,Math.atan2(dz,dx));out.at(-1).pitch=Math.atan2(dy,Math.hypot(dx,dz));};
 const y=x=>.78+.18*Math.pow(Math.abs(x)/.48,2);
 for(const x of [-.44,0,.44]){cy(post,x,y(x)*.47,-.28,tube/o.w,y(x)*.94,tube/o.h);beam([x,y(x)*.9,-.28],[x,y(x),0],tube,post);}
 const n=detail?32:16;for(let j=0;j<n;j++){const a=-.48+j*.96/n,z=a+.96/n;beam([a,y(a),0],[z,y(z),0],tube*.7,rail,tube*1.1);}
 for(const x of [-.44,.44]){const w=Math.min(3.2/o.w,.16),d=Math.min(3.2/o.h,.78);b(deck,x,.14,0,w,.075,d);for(const s of [-1,1])cy(post,x,.06,s*d*.25,tube/o.w,.12,tube/o.h);}
 const x=-.08; b(deck,x,y(x)-.035,0,.04,.065,.11);cy(chain,x,(y(x)-.05+.24)/2,0,.075/o.w,y(x)-.05-.24,.075/o.h);cy(deck,x,.22,0,Math.min(1.1/o.w,.12),.035,Math.min(1.1/o.h,.5));
}
else if(k==='playagejunior'||k==='playagesenior'){
 // Generic gray aluminum sign with original simple seven-segment age numerals, no copied graphics.
 cy('#687573',0,.43,0,.20,.86,.55);b('#343d3e',0,.79,0,.98,.39,.28);b('#e0e5df',0,.79,-.16,.90,.32,.06);
 const digits=k==='playagejunior'?'2-5':'5-12',codes={1:'bc',2:'abdeg',5:'afgcd','-':'g'},seg={a:[0,.095,.14,.018],b:[.07,.048,.018,.09],c:[.07,-.048,.018,.09],d:[0,-.095,.14,.018],e:[-.07,-.048,.018,.09],f:[-.07,.048,.018,.09],g:[0,0,.14,.018]};
 for(let i=0;i<digits.length;i++)for(const s of codes[digits[i]]){const [x,y,w,h]=seg[s];b('#294c52',(i-(digits.length-1)/2)*.20+x,.79+y,-.20,w,h,.025);}
}
else if(k==='playmoundtunnel'){
 p(detail?'play-mound-shell-high':'play-mound-shell-low','#d9b329',0,.5,0,1,1,1);
 p(detail?'play-mound-lining-high':'play-mound-lining-low','#536465',0,.5,0,1,1,1);
}
else if(k==='parkrestroom'){
 // Reusable exterior-only masonry room module, designed to sit under a separate pavilion.
 const block='#b6a785',mortar='#d0c4aa',green='#345a45',trim='#4c5a4b',floor='#8e9086';
 b(floor,0,.025,0,1,.05,1);
 const rows=Math.max(2,Math.min(22,Math.round(o.height/.67))),n=Math.max(2,Math.min(22,Math.round(o.w/1.4))),m=Math.max(2,Math.min(22,Math.round(o.h/1.4)));
 const thick=Math.min(.6/o.h,.09),wall=Math.min(.6/o.w,.09),doorW=Math.min(3.2/o.w,.32),doorH=Math.min(7/o.height,.84);
 b(mortar,0,.515,.47,1,.94,thick);for(const s of [-1,1])b(mortar,s*.47,.515,0,wall,.94,1);
 if(detail)for(let j=0;j<rows;j++){
  const y=.05+(j+.5)*.94/rows;
  for(let i=0;i<n;i++){const x=-.5+(i+.5)/n;b(block,x,y,.485,.95/n,.92*.94/rows,thick*.8);}
  for(let i=0;i<m;i++){const z=-.5+(i+.5)/m;for(const s of [-1,1])b(block,s*.485,y,z,wall*.8,.92*.94/rows,.95/m);}
 }
 const gaps=[-.25,.25];for(const x of gaps){b(green,x,.05+doorH/2,-.482,doorW,doorH,.04);b(trim,x,.05+doorH,-.487,doorW+.025,.025,.035);for(const s of [-1,1])b(trim,x+s*doorW*.51,.05+doorH/2,-.487,.012,doorH,.035);b('#c2c8ba',x+doorW*.32,.05+doorH*.48,-.508,.05/o.w,.07/o.height,.02);b('#e4e2d5',x,.05+doorH+.055,-.50,.06,.055,.014);}
 const edges=[-.5,-.25-doorW/2,-.25+doorW/2,.25-doorW/2,.25+doorW/2,.5];for(let j=0;j<edges.length-1;j++){const a=edges[j],z=edges[j+1],door=j%2===1,y=door?.05+doorH:.05,H=.99-y;if(H>0)b(block,(a+z)/2,y+H/2,-.47,z-a,H,thick);}
 b('#a69b82',0,.985,0,1,.03,1);
}
else if(k==='playdoublerocker'||k==='playmetallophone'||k==='playdrum'){
 // Original static concepts, no proprietary geometry, play dynamics or safety specification.
 const teal='#4d8783',yellow='#d1ad4f',blue='#507e94',steel='#687573',rubber='#394341';
 const beam=(A,B,t,col,wide=t)=>{const dx=(B[0]-A[0])*o.w,dy=(B[1]-A[1])*o.height,dz=(B[2]-A[2])*o.h,L=Math.hypot(dx,dy,dz);if(L<1e-7)return;b(col,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,L/o.w,t/o.height,wide/o.h,Math.atan2(dz,dx));out.at(-1).pitch=Math.atan2(dy,Math.hypot(dx,dz));};
 const tube=Math.min(.14,o.w*.06,o.h*.07,o.height*.06);
 if(k==='playdoublerocker'){
  cy(steel,0,.035,0,.34,.07,.49);cy(steel,0,.52,0,.24,.10,.37);
  const n=detail?36:18,at=t=>[.10*Math.cos(t*Math.PI*8),.08+.40*t,.15*Math.sin(t*Math.PI*8)];for(let j=0;j<n;j++)beam(at(j/n),at((j+1)/n),tube*.68,steel);
  b(teal,0,.55,0,.88,.10,.20);
  for(const s of [-1,1]){const x=s*.34;cy(yellow,x,.65,0,.29,.14,.60);cy(teal,x,.73,0,.24,.035,.51);beam([s*.11,.57,0],[s*.10,.94,0],tube,teal);b(rubber,s*.10,.95,0,.075,.06,.65);b(rubber,s*.25,.44,0,.075,.07,.78);}
 }else if(k==='playmetallophone'){
  for(const x of [-.33,.33]){cy(teal,x,.39,0,.075,.78,.15);cy(steel,x,.035,0,.17,.07,.28);}
  const y=z=>.83-z*.24;
  for(const z of [-.38,.38])b(blue,0,y(z),z,.95,.10,.12);
  for(const x of [-.43,.43])beam([x,y(-.40),-.40],[x,y(.40),.40],tube,blue);
  const n=detail?12:8;
  for(let j=0;j<n;j++){const x=-.38+j*.76/(n-1),d=.70-j*.31/(n-1);beam([x,y(-d/2)+.045,-d/2],[x,y(d/2)+.045,d/2],tube*.65,j%3===0?'#b0b6ad':'#d0c8a0',o.w*.062);}
  for(const s of [-1,1]){const x=s*.32;beam([x,.84,.35],[x,.63,.43],tube*.28,steel);beam([x,.63,.43],[x,.48,.40],tube*.40,steel);cy(rubber,x,.46,.40,.07,.09,.13);}
 }else{
  const A=[-.25,.05,0],B=[.07,.68,0];cy(steel,-.25,.03,0,.28,.06,.43);beam(A,B,tube*1.7,teal);
  cy(steel,.06,.64,0,.38,.06,.40);cy(teal,.06,.68,0,.43,.065,.46);
  const levels=detail?10:7;
  for(let j=0;j<levels;j++){const t=(j+.5)/levels,d=.36+.30*t*t;cy(j%2?teal:'#528378',.06,.68+t*.24,0,d,.25/levels,d*1.25);}
  cy(yellow,.06,.936,0,.70,.055,.88);
  cy('#dce4c2',.06,.975,0,.63,.04,.79);
 }
}
else if(k==='playhexlarge'||k==='playhexjunior'){
 // Original abstract hex-pod playground; no manufacturer geometry or safety specifications.
 const junior=k==='playhexjunior',frame='#586964',gold='#c9a44c',deck='#4e5957',slide='#7e9691',net='#555c57',panel='#bba348';
 const beam=(A,B,t,color,wide=t)=>{const dx=(B[0]-A[0])*o.w,dy=(B[1]-A[1])*o.height,dz=(B[2]-A[2])*o.h,L=Math.hypot(dx,dy,dz);if(L<1e-7)return;b(color,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,L/o.w,t/o.height,wide/o.h,Math.atan2(dz,dx));out.at(-1).pitch=Math.atan2(dy,Math.hypot(dx,dz));};
 const tube=Math.min(.20,o.w*.018,o.h*.018,o.height*.03),pods=junior?[[-.20,-.08,.27,.145],[.12,.12,.43,.15]]:[[-.23,-.12,.33,.145],[.10,-.16,.50,.15],[.10,.19,.40,.145]];
 function ring(cx,cz,r,y){return Array.from({length:6},(_,j)=>{const a=j*Math.PI/3;return [cx+r*Math.cos(a),y,cz+r*Math.sin(a)];});}
 for(const [i,[cx,cz,y,r]] of pods.entries()){
  const base=ring(cx,cz,r,y),top=ring(cx,cz,r*.98,Math.min(.96,y+.36));
  // Hexagonal floor filled by narrow clipped strips rather than a circular disk.
  const strips=detail?9:5;for(let j=0;j<strips;j++){const z=-r*.866+(j+.5)*r*1.732/strips,half=r-Math.abs(z)/Math.sqrt(3);b(deck,cx,y,cz+z,half*2,.032,r*1.732/strips+.001);}
  for(let j=0;j<6;j++){
   const A=base[j],B=base[(j+1)%6],C=top[j],D=top[(j+1)%6];
   beam([A[0],.025,A[2]],C,tube,frame);beam(A,B,tube,frame);beam(C,D,tube*1.25,o.playTheme==='coastal'?frame:gold);
   // Keep alternating open entries; other sides feature geometric rails or cable grids.
   if((j+i)%3===0){beam([A[0],y+.045,A[2]],D,tube*.57,gold);beam([B[0],y+.045,B[2]],C,tube*.57,gold);if(o.playTheme==='coastal'){const mid=(U,V,t)=>U.map((v,a)=>v+(V[a]-v)*t);for(let row=0;row<4;row++){const t=.06+row*.12;beam(mid(A,C,t),mid(B,D,t),o.height*.10,panel,tube*.65);}}}
   else if((j+i)%3===1){const mid=(U,V,t)=>U.map((v,a)=>v+(V[a]-v)*t);for(const f of [.25,.5,.75])beam(mid(A,B,f),mid(C,D,f),tube*.36,net);for(const f of [.33,.66])beam(mid(A,C,f),mid(B,D,f),tube*.34,net);}
  }
  if((!junior&&i===1)||(junior&&i===1)){const peak=[cx,.98,cz];for(const j of [0,2,4])beam(top[j],peak,tube*1.15,gold);for(let j=0;j<6;j++)beam(top[j],top[(j+1)%6],tube,gold);}
 }
 // Inter-pod elevated walkways.
 for(let j=1;j<pods.length;j++){
  const [x,z,y,r]=pods[j-1],[X,Z,Y,R]=pods[j],dx=X-x,dz=Z-z,L=Math.hypot(dx,dz),nx=-dz/L,nz=dx/L;
  const A=[x+dx/L*r*.7,y,z+dz/L*r*.7],B=[X-dx/L*R*.7,Y,Z-dz/L*R*.7],ww=Math.min(o.w,o.h)*.14;
  beam(A,B,.16,deck,ww);for(const s of [-1,1]){const shift=(v,h)=>[v[0]+nx*s*.055,v[1]+h,v[2]+nz*s*.055];beam(shift(A,.15),shift(B,.15),tube,gold);for(const t of [0,.5,1]){const V=A.map((v,k)=>v+t*(B[k]-v));beam(shift(V,0),shift(V,.15),tube*.6,frame);}}
 }
 function chute(A,B){const n=detail?12:7,at=t=>[A[0]+(B[0]-A[0])*t,.045+(A[1]-.045)*(1-t)*(1-t),A[2]+(B[2]-A[2])*t];const dx=(B[0]-A[0])*o.w,dz=(B[2]-A[2])*o.h,L=Math.hypot(dx,dz),nx=-dz/L,nz=dx/L,width=Math.min(2.5,o.w*.13,o.h*.15);for(let j=0;j<n;j++){const U=at(j/n),V=at((j+1)/n);beam(U,V,.15,slide,width);for(const sign of [-1,1]){const q=P=>[P[0]+sign*nx*width*.49/o.w,P[1]+.18/o.height,P[2]+sign*nz*width*.49/o.h];beam(q(U),q(V),.32,slide,.15);}}}
 chute([-.33,pods[0][2],-.15],[-.46,.045,-.37]);
 const last=pods.at(-1);chute([last[0]+.10,last[2],last[1]+.04],[.46,.045,.35]);
 // Inclined rung ladder and open climbing net on different sides.
 const ladderA=[-.25,.05,.43],ladderB=[-.16,pods[0][2],.03];
 for(const sign of [-1,1]){const shift=v=>[v[0]+sign*.046,v[1],v[2]];beam(shift(ladderA),shift(ladderB),tube,frame);}
 for(let j=0;j<7;j++){const t=j/6,V=ladderA.map((v,i)=>v+t*(ladderB[i]-v));beam([V[0]-.046,V[1],V[2]],[V[0]+.046,V[1],V[2]],tube*.65,gold);}
}
else if(k==='playswingbelt'||k==='playswingmixed'){
 // Original static visualization; not a manufacturer model, fall-zone or safety specification.
 const frame='#59696b',chain='#a0a7a5',seat='#353d3c',accent='#517f88';
 const beam=(A,B,t,color)=>{const dx=(B[0]-A[0])*o.w,dy=(B[1]-A[1])*o.height,dz=(B[2]-A[2])*o.h,L=Math.hypot(dx,dy,dz);b(color,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,L/o.w,t/o.height,t/o.h,Math.atan2(dz,dx));out.at(-1).pitch=Math.atan2(dy,Math.hypot(dx,dz));};
 const tube=Math.min(.27,o.w*.022,o.h*.045,o.height*.045);
 for(const x of [-.46,0,.46])for(const z of [-.43,.43]){beam([x,.025,z],[x,.94,0],tube,frame);cy('#8b9390',x,.012,z,tube*1.7/o.w,.024,tube*1.7/o.h);}
 b(frame,0,.96,0,.96,tube*1.35/o.height,tube*1.35/o.h);
 for(const [i,x] of [-.34,-.12,.12,.34].entries()){
  if(o.swingSeats){
   const type=swingSeats(o)[i],toddler=type==='toddler',harness=type==='harness',sw=Math.min(toddler?.875:harness?1.75:26/12,o.w*.15),sd=Math.min(toddler?.75:harness?1.45:7/12,o.h*.24),seatY=.18,xx=sw/o.w,zz=sd/o.h,th=Math.min(.07,o.height*.015),color=harness?accent:seat;
   for(const s of [-1,1]){
    const dx=s*xx*.44,lo=seatY+(toddler?.14:harness?.12:.025),hi=.93;
    beam([x+dx,lo,0],[x+dx,hi,0],Math.min(.045,o.w*.006),chain);
    cy('#505c5d',x+dx,.937,0,.14/o.w,.045,.14/o.h);
   }
   if(type==='belt'){
    for(let j=0;j<9;j++){const u=(j-4)/4;b(seat,x+u*xx*.44,seatY+.035*u*u,0,xx/8,th/o.height,zz);}
   }else if(toddler){
    b(seat,x,seatY,0,xx,th/o.height,zz);
    b(seat,x,seatY+.09,-zz*.42,xx,.18,.10*zz);
    for(const s of [-1,1])b(seat,x+s*xx*.44,seatY+.065,0,xx*.12,.13,zz);
    b(seat,x,seatY+.145,zz*.43,xx,.045,zz*.12);
    b(seat,x,seatY+.075,zz*.41,xx*.16,.15,zz*.15);
    for(const s of [-1,1])b(seat,x+s*xx*.45,seatY+.17,0,xx*.16,.04,zz*.72);
   }else{
    b(color,x,seatY,0,xx,th/o.height,zz);
    b(color,x,seatY+.16,-zz*.42,xx,.32,zz*.12);
    for(const s of [-1,1]){b(color,x+s*xx*.44,seatY+.09,0,xx*.13,.18,zz);beam([x+s*xx*.38,seatY+.30,-zz*.35],[x+s*xx*.30,seatY+.13,zz*.40],Math.min(.13,o.height*.025),color);}
    b(seat,x,seatY+.13,zz*.40,xx*.72,.055,zz*.13);
    b(seat,x,seatY+.065,zz*.30,xx*.16,.13,zz*.20);
   }
   continue;
  }
  const adaptive=k==='playswingmixed'&&i>=2,sw=Math.min(adaptive?2.1:1.8,o.w*.16),sd=Math.min(adaptive?1.65:.68,o.h*.25),y=.18,half=sw*.43/o.w,base=adaptive?accent:seat;
  for(const sign of [-1,1]){const xx=x+half*sign;cy(chain,xx,.57,0,.055/o.w,.73,.055/o.h);cy('#505c5d',xx,.937,0,.14/o.w,.045,.14/o.h);}
  if(adaptive){b(base,x,y,0,sw/o.w,.11/o.height,sd/o.h);b(base,x,y+.15,-sd*.42/o.h,sw/o.w,.30,.15/o.h);for(const s of [-1,1])b(base,x+s*sw*.46/o.w,y+.065,0,.13/o.w,.14,sd/o.h);b(seat,x,y+.055,sd*.36/o.h,sw*.8/o.w,.06/o.height,.09/o.h);}
  else {for(let j=0;j<7;j++){let u=(j-3)/3;b(seat,x+u*sw*.43/o.w,y+.035*u*u,0,sw/6/o.w,.065/o.height,sd/o.h);}}
 }
}
else if(k==='playroundaboutcanopy'){
 // Original static covered spinner: deck, three curved frames, low enclosure, blue cap.
 const steel='#b8c4c5',accent='#168f9c',roof='#245bb0',panel='#e2e7e3',deck='#39494a';
 const beam=(A,B,t,col,wide=t)=>{const dx=(B[0]-A[0])*o.w,dy=(B[1]-A[1])*o.height,dz=(B[2]-A[2])*o.h,L=Math.hypot(dx,dy,dz);if(L<1e-7)return;b(col,(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2,L/o.w,t/o.height,wide/o.h,Math.atan2(dz,dx));out.at(-1).pitch=Math.atan2(dy,Math.hypot(dx,dz));};
 const tube=Math.min(.18,o.w*.035,o.h*.035,o.height*.035);
 cy(steel,0,.025,0,.98,.05,.98);cy(deck,0,.071,0,.94,.045,.94);
 const n=detail?16:8;
 for(let j=0;j<6;j++){const a=j*Math.PI/3,at=t=>{const r=.44-.30*t*t;return [r*Math.cos(a),.09+.77*t,r*Math.sin(a)]};for(let i=0;i<n;i++)beam(at(i/n),at((i+1)/n),tube,accent);}
 for(let j=0;j<6;j++){if(j===1||j===4)continue;const a=(j+.5)*Math.PI/3,r=.385;b(panel,r*Math.cos(a),.245,r*Math.sin(a),.32,.28,.04,a+Math.PI/2);b(accent,r*Math.cos(a),.40,r*Math.sin(a),.32,.035,.04,a+Math.PI/2);}
 for(let j=0;j<4;j++){const t=(j+.5)/4,r=.62*Math.sqrt(1-t*t);cy(roof,0,.87+.11*t,0,r,.115/4,r);}
 cy(roof,0,.986,0,.19,.028,.19);
}
else if(k==='playroundabout'){
 const steel='#647775',panel='#668c92',rubber='#39494a';
 cy('#646a67',0,.055,0,.96,.11,.96);cy(rubber,0,.145,0,.94,.07,.94);
 cy('#899694',0,.5,0,.10,.85,.10);
 const n=detail?24:12;
 for(let i=0;i<n;i++){const a=2*Math.PI*i/n,x=.44*Math.cos(a),z=.44*Math.sin(a);b(steel,x,.82,z,.88*Math.PI/n,.05,.035,a+Math.PI/2);}
 for(let j=0;j<6;j++){const a=j*Math.PI/3,x=.38*Math.cos(a),z=.38*Math.sin(a);cy(steel,x,.46,z,.035,.70,.035);b(panel,x,.46,z,.26,.30,.035,a+Math.PI/2);b(steel,x*.52,.66,z*.52,.40,.045,.035,a);}
 cy('#899694',0,.94,0,.14,.09,.14);
}
else if(k==='playtower'){
 const wood='#aa8059',steel='#5b6764',deck='#b98d59',slide='#a5b3a0',roof='#817052';
 for(const x of [-.32,.02])for(const z of [-.25,.25])b(wood,x,.41,z,.045,.82,.055);
 b(deck,-.15,.42,0,.42,.055,.60);
 for(const z of [-.27,.27]){b(steel,-.15,.61,z,.43,.035,.035);for(let j=0;j<6;j++)b(steel,-.34+j*.075,.52,z,.016,.18,.025);}
 b(roof,-.15,.88,0,.48,.055,.67);b(roof,-.15,.95,0,.34,.08,.47);
 // Stepped smooth-appearance slide approximation, descending along X; no engineering claims.
 for(let i=0;i<14;i++){const t=(i+.5)/14,x=.06+t*.41,y=.43*(1-t)*(1-t)+.035;b(slide,x,y,0,.043,.035,.22);for(const z of [-.115,.115])b(slide,x,y+.035,z,.043,.065,.028);}
 for(let i=0;i<7;i++){const t=(i+.5)/7;b(deck,-.37-.10*t,.42*(1-t),-.39,.10,.035,.18);}
}
else if(k==='playclimber'){
 const steel='#6b7772',wood='#ae8a5d';for(const x of [-.43,.43])for(const z of [-.40,.40])b(wood,x,.5,z,.065,1,.07);
 for(const z of [-.40,.40]){b(steel,0,.96,z,.91,.05,.045);for(let j=0;j<7;j++)b(steel,0,.15+j*.115,z,.85,.027,.035);}
 for(let j=0;j<7;j++)b(steel,-.42+j*.14,.96,0,.03,.035,.83);
}
else if(k==='parkflagpole'){
 const wide=v=>Math.min(1,v/o.w),deep=v=>Math.min(1,v/o.h);
 cy('#b9b4a7',0,.008,0,1,.016,1);cy('#949e9f',0,.03,0,wide(.7),.045,deep(.7));
 for(let i=0;i<8;i++){const d=.27-.12*i/7;cy(c,0,.045+(i+.5)*.114,0,wide(d),.115,deep(d));}
 cy('#c8b37a',0,.977,0,wide(.26),.034,deep(.26));
}
else if(k==='historicmarker'){
 b('#756e58',0,.035,0,.65,.07,.94);b('#514f45',0,.43,0,.12,.86,.35);
 b('#6d604c',0,.79,0,.94,.39,.38);b('#a5946d',0,.79,.215,.85,.34,.08);
 b('#6d604c',0,.94,.27,.16,.09,.025);
}
else if(k==='petwastestation'){
 b('#65706a',0,.025,0,.75,.05,.78);b('#3e4942',0,.48,-.28,.09,.96,.12);
 b(c,0,.75,-.18,.65,.27,.37);b('#26332c',0,.68,.035,.30,.045,.025);
 b('#e4e6da',0,.81,.015,.43,.10,.025);
 cy(c,0,.24,.08,.85,.42,.80);cy('#28362c',0,.47,.08,.91,.06,.85);
 cy('#171d19',0,.505,.08,.48,.012,.43);
}
else if(k==='waterTower'){
 const steel='#bac6ca',shade='#879ba4',white='#dbe4e5';
 const beam=(a,b,t=.021)=>{const dx=(b[0]-a[0])*o.w,dy=(b[1]-a[1])*o.height,dz=(b[2]-a[2])*o.h; p('box',shade,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,Math.hypot(dx,dy,dz)/o.w,t*o.w/o.height,t*o.w/o.h,Math.atan2(dz,dx));out.at(-1).pitch=Math.atan2(dy,Math.hypot(dx,dz));};
 for(const x of [-.28,.28])for(const z of [-.28,.28]){beam([x,0,z],[x*.77,.73,z*.77],.045);b(shade,x,.013,z,.11,.026,.11);}
 for(const y of [.18,.36,.54]){const k=.28*(1-.23*y/.73);for(const x of [-k,k])b(shade,x,y,0,.022,.012,2*k);for(const z of [-k,k])b(shade,0,y,z,2*k,.012,.022);}
 if(detail)for(const [lo,hi] of [[.02,.18],[.18,.36],[.36,.54],[.54,.72]]){const l=.28*(1-.23*lo/.73),h=.28*(1-.23*hi/.73);for(const side of [-1,1]){beam([side*l,lo,-l],[side*h,hi,h]);beam([side*l,lo,l],[side*h,hi,-h]);beam([-l,lo,side*l],[h,hi,side*h]);beam([l,lo,side*l],[-h,hi,side*h]);}}
 cy(shade,0,.355,0,.055,.71,.055);
 p('water-tank',white,0,.84,0,1,.30,1);cy(steel,0,.71,0,.38,.025,.38);cy(steel,0,.993,0,.10,.014,.10);
 if(detail){for(const x of [-.035,.035])b(shade,x,.39,.26,.012,.77,.012);for(let j=0;j<26;j++)b(shade,0,.025+j*.027,.26,.077,.005,.012);}
}
else if(k==='utilitypole'){
 cy(c,0,.475,0,.085,.95,.27);b(c,0,.86,0,.94,.025,.28);
 for(const x of [-.42,0,.42]){cy('#b1b9b0',x,.902,0,.045,.065,.20);cy('#626e68',x,.936,0,.035,.016,.14);}
 cy('#b3b9b6',0,.78,.16,.20,.13,.40);
}
else if(k==='overheadspan'){
 if(o.utilityLink&&o.wireProfile&&validUtility(o))return utilityParts(o,detail);
 for(const z of [-.34,0,.34]){const n=detail?12:6;for(let i=0;i<n;i++){const t=(i+.5)/n; b(c,t-.5,.98-.055*4*t*(1-t),z,1/n+.002,.0015,.035);}}
}
else if(k==='parkinglight'){
 if(g.StudioLandscapeLights?.kinds.includes(k))return g.StudioLandscapeLights.parts(o);
 cy(c,0,.46,0,.09,.92,.17);cy('#adaeaa',0,.025,0,.20,.05,.40);b(c,0,.935,0,.75,.023,.16);
 for(const x of [-.34,.34]){b(c,x,.968,0,.30,.043,.78);b('#e3e7d9',x,.943,0,.25,.008,.62);}
}
else if(k==='monumentsign'){
 b('#b8ad97',0,.075,0,1,.15,1);b(c,0,.49,0,.91,.70,.87);b('#dbd1bb',0,.90,0,1,.10,1);
 for(const x of [-.40,.40])b('#d0c4ad',x,.52,0,.13,.74,.97);
 for(const z of [-.445,.445])b(signPanels[signStyle(o).panel],0,.56,z,.65,.42,.04);
 if(detail||o.sign?.title||o.sign?.subtitle)signText(o,b);
}
else if(k==='hvaccabinet'){
 b(c,0,.46,0,.96,.90,.96);b('#b4bdbb',0,.94,0,1,.08,1);
 for(const z of [-.49,.49])for(let j=0;j<8;j++)b('#4f5b59',0,.20+j*.072,z,.77,.024,.022);
 for(const x of [-.25,.25]){cy('#4a5353',x,.984,0,.36,.025,.66);for(let j=0;j<5;j++)b('#9ba5a3',x,.999,-.25+j*.12,.30,.002,.035);}
}
else if(k==='coirlog'){
 p('yardwheel',c,0,.5,0,1,1,1);
 for(let j=1;j<10;j++)p('yardwheel','#68573b',j/10-.5,.5,0,.014,1.025,1.025);
}
else if(k==='roundtrashcan'){cy(c,0,.44,0,.87,.86,.87);for(const y of [.12,.43,.79])cy(metal,0,y,0,.91,.025,.91);cy(dark,0,.91,0,.98,.075,.98);cy(c,0,.965,0,.89,.055,.89);b(dark,0,.995,0,.33,.03,.13);for(const x of [-.47,.47])b(dark,x,.72,0,.075,.07,.23);}
else if(k==='wheelbarrow'){b(c,0,.59,-.13,.73,.09,.48);for(const x of [-.39,.39])b(c,x,.74,-.13,.09,.25,.57);for(const z of [-.43,.15])b(c,0,.74,z,.8,.25,.08);for(const x of [-.29,.29]){b(metal,x,.28,.14,.055,.50,.065);b(metal,x,.43,.22,.065,.06,.56);b(dark,x,.43,.46,.09,.09,.08);}wheel(0,.20,-.33,.17,.39,.22);}
else if(k==='gardenwagon'){b(c,0,.45,0,.88,.10,.68);for(const x of [-.44,.44])b(c,x,.65,0,.055,.32,.70);for(const z of [-.34,.34])b(c,0,.65,z,.92,.32,.045);for(const x of [-.45,.45])for(const z of [-.25,.25])wheel(x,.18,z,.11,.33,.18);b(dark,0,.38,-.42,.07,.06,.20);b(dark,0,.63,-.48,.06,.50,.04);}
else if(k==='hosereel'){for(const x of [-.39,.39]){b(metal,x,.39,0,.08,.70,.65);p('yardwheel',dark,x,.58,0,.08,.78,.88);}p('yardwheel',c,0,.58,0,.72,.67,.76);if(detail)for(let i=0;i<5;i++)p('yardwheel','#708c50',-.26+i*.13,.58,0,.035,.69,.78);b(dark,0,.91,0,.85,.06,.12);b(metal,.46,.62,0,.07,.05,.35);}
else if(k==='wateringcan'){cy(c,0,.35,.02,.79,.65,.52);cy(dark,0,.68,.02,.42,.03,.28);b(c,0,.73,.36,.14,.06,.22);b(c,0,.88,.32,.14,.25,.08);b(c,0,.96,.15,.14,.06,.31);b(c,0,.54,-.32,.15,.09,.36);b(c,0,.65,-.47,.18,.14,.06);}
else if(k==='gardenbucket'){cy(c,0,.40,0,.82,.78,.82);cy(c,0,.81,0,.96,.07,.96);cy(dark,0,.85,0,.80,.018,.80);for(const x of [-.43,.43])b(metal,x,.90,0,.04,.19,.04);b(metal,0,.985,0,.86,.03,.035);}
else if(k==='deckbox'){b(c,0,.47,0,.96,.90,.94);b(dark,0,.89,0,.98,.035,.96);b(c,0,.95,0,1,.09,1);if(detail)for(let i=0;i<8;i++)b('#5e5445',-.41+i*.117,.49,-.475,.012,.68,.012);b(dark,0,.80,-.49,.19,.06,.035);}
else if(k==='woodgate'){
 // Four-foot nominal opening, leaf swung 90 degrees inward. Local +Z is the fence line.
 for(const x of [-.455,.455])b('#94744d',x,.49,.455,.085,.98,.085);
 for(let j=0;j<8;j++)b(c,-.455,.5,.39-j*.109,.055,1,.105);
 for(const y of [.24,.72])b('#886a47',-.41,y,-.025,.04,.09,.88);
 for(const y of [.26,.74])b(dark,-.455,y,.38,.09,.045,.07);
 b(dark,-.40,.55,-.435,.045,.05,.08);
}
else if(k==='treestakes'){
 for(const x of [-.46,.46]){b(c,x,.48,0,.035,.96,.44);b('#665b40',x,.94,0,.04,.06,.49);}
 b('#55584a',0,.70,0,.92,.035,.16);b('#55584a',0,.76,0,.92,.035,.16);
}
else if(k==='hosebib'){
 cy(metal,0,.43,0,.15,.86,.15);b(metal,0,.83,-.18,.20,.10,.52);b(metal,0,.76,-.39,.20,.16,.18);
 b('#455f66',0,.93,-.04,.57,.06,.13);b('#455f66',0,.93,-.04,.13,.06,.45);
}
else if(k==='tropicalpot'){
 // Original broad-leaf foliage, integrated into its container.
 p('pot-shell',c,0,.20,0,.64,.40,.64);
 cy('#65513b',0,.365,0,.49,.018,.49);
 const colors=['#416d40','#527b45','#68924f','#7da35c','#335e3d'];
 for(let i=0;i<(detail?12:8);i++){
  const a=i*2.3999632297,outer=i<8,r=outer?.20:.115,y=outer?.67:.78;
  p('tropical-leaf',colors[i%colors.length],Math.cos(a)*r,y,Math.sin(a)*r,outer?.27:.22,outer?.56:.43,outer?.55:.37,a-Math.PI/2);
 }
 cy('#466d3e',0,.47,0,.035,.23,.035);
}
else if(k==='modernfountain'){
 // Original rectangular recirculating concept: open basin, dark cap, central
 // raised spillway and a static translucent water sheet. No hydraulic claims.
 const stone='#777f7b',cap='#bdbfb5',dark='#3d4442',water='#7199a3';
 b(dark,0,.035,0,1,.07,1);b(stone,0,.115,0,.98,.15,.98);
 for(const x of [-.46,.46])b(stone,x,.24,0,.08,.34,.98);
 for(const z of [-.46,.46])b(stone,0,.24,z,.84,.34,.08);
 for(const x of [-.46,.46])b(cap,x,.42,0,.08,.06,1);
 for(const z of [-.46,.46])b(cap,0,.42,z,.84,.06,.08);
 b(water,0,.36,0,.84,.018,.83);
 b(dark,0,.655,-.29,.65,.62,.23);b(cap,0,.975,-.29,.69,.05,.27);
 b('#a2c6ce',0,.65,-.159,.43,.57,.018);out.at(-1).opacity=.75;
 b('#a2c6ce',0,.945,-.20,.43,.012,.105);out.at(-1).opacity=.75;
}
else if(k==='modernplanter'){
 const c='#424948',rim='#69716d';
 b(c,0,.06,0,.94,.12,.92);for(const x of [-.46,.46])b(c,x,.51,0,.08,.90,1);
 for(const z of [-.46,.46])b(c,0,.51,z,.84,.90,.08);
 b('#514b3d',0,.91,0,.84,.03,.84);
 for(const x of [-.46,.46])b(rim,x,.97,0,.08,.06,1);
 for(const z of [-.46,.46])b(rim,0,.97,z,.84,.06,.08);
}
else if(k==='slatscreen'){
 const n=detail?13:9;
 for(let j=0;j<n;j++)b(j%3===0?'#a48665':'#8b7157',0,(j+.5)/n,0,.94,.78/n,.46);
 for(const x of [-.47,.47])b('#404745',x,.5,0,.055,1,1);
}
else if(k==='caststonefountain'){
 // Original generic classical fountain: plinth, turned pedestal, two hollow bowls,
 // finial, and a lightweight static water representation. All sizes normalized.
 const stone='#c3b59a',shadow='#a99b82',rim='#d0c3a9',water='#779ba2';
 const round=(shape,color,y,w,h)=>p(shape,color,0,y,0,w,h,w);
 round('cylinder',shadow,.035,.48,.07);
 round('cylinder',rim,.085,.42,.035);
 round('pedestal',stone,.205,.41,.21);
 round('bowl',stone,.395,1,.23);
 round('cylinder',water,.47,.77,.012);
 round('pedestal',stone,.56,.28,.25);
 round('bowl',rim,.735,.59,.16);
 round('cylinder',water,.787,.455,.009);
 round('pedestal',stone,.857,.125,.10);
 round('cylinder',stone,.914,.105,.03);
 round('cylinder',rim,.946,.075,.035);
 // Water spilling from the upper tier into the lower tier, no animation loop.
 for(let j=0;j<(detail?8:4);j++){
  const a=j*Math.PI*2/(detail?8:4);
  p('cylinder','#9cbfc3',.286*Math.cos(a),.637,.286*Math.sin(a),.009,.31,.009);
  out.at(-1).opacity=.78;
 }
 p('cylinder','#b2cdd0',0,.982,0,.016,.036,.016);out.at(-1).opacity=.78;
}
const theme=themeKinds.includes(k)?roleColors[o.playTheme]:null;if(theme)for(const v of out){const role=sourceRoles[v.color];if(role)v.color=theme[role];}return out;}
function draw(ctx,o,project,is3d=false){ctx.save();
 if(o.kind==='playmoundtunnel'){
  const pts=Array.from({length:33},(_,i)=>{const t=i/32;return [.23+.27*Math.sin(Math.PI*t),t-.5];});
  const ring=[...pts,...pts.slice().reverse().map(([x,z])=>[-x,z])];ctx.beginPath();ring.forEach(([x,z],i)=>{const q=project(x*o.w,z*o.h,0);i?ctx.lineTo(...q):ctx.moveTo(...q);});ctx.closePath();ctx.fillStyle='#d9b329';ctx.fill();ctx.strokeStyle='#8b7927';ctx.stroke();
  if(is3d){const mesh=moundVertices('shell',false);for(let i=0;i<mesh.length;i+=9){ctx.beginPath();for(let j=0;j<3;j++){const [x,y,z]=mesh.slice(i+j*3,i+j*3+3),q=project(x*o.w,z*o.h,(y+.5)*o.height);j?ctx.lineTo(...q):ctx.moveTo(...q);}ctx.closePath();ctx.fill();}}
  ctx.setLineDash([3,3]);ctx.strokeStyle='#526261';for(const x of [-.16,.16]){ctx.beginPath();ctx.moveTo(...project(x*o.w,-o.h/2,0));ctx.lineTo(...project(x*o.w,o.h/2,0));ctx.stroke();}ctx.restore();return;
 }
for(const a of parts(o).sort((a,b)=>a.y-b.y)){const co=Math.cos(a.turn),si=Math.sin(a.turn),ring=(['cylinder','bowl','pedestal','pot-shell','water-tank'].includes(a.shape)?Array.from({length:16},(_,i)=>[.5*Math.cos(i*Math.PI/8),.5*Math.sin(i*Math.PI/8)]):a.shape==='tropical-leaf'?[[0,-.5],[-.35,-.25],[-.5,.04],[-.28,.32],[0,.5],[.28,.32],[.5,.04],[.35,-.25]]:[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]).map(([x,z])=>[a.x*o.w+x*a.w*o.w*co-z*a.d*o.h*si,a.z*o.h+x*a.w*o.w*si+z*a.d*o.h*co]);const poly=pts=>{ctx.beginPath();pts.forEach((v,i)=>i?ctx.lineTo(...v):ctx.moveTo(...v));ctx.closePath();ctx.fillStyle=a.color;ctx.fill();ctx.strokeStyle='#39372b66';ctx.lineWidth=.65;ctx.stroke();};const lo=(a.y-a.h/2)*o.height,hi=(a.y+a.h/2)*o.height,A=ring.map(v=>project(...v,is3d?lo:0)),B=ring.map(v=>project(...v,is3d?hi:0));if(is3d)for(let i=0;i<A.length;i++){const j=(i+1)%A.length;poly([A[i],A[j],B[j],B[i]]);}poly(B);}ctx.restore();}
g.StudioYardObjects={catalog,kinds,parts,draw,signStyle,signPanels,signLetters,valid,validUtility,reconcileUtilities,playThemes,themeKinds,moundVertices,swingKinds,swingSeats,swingSeatTypes};})(globalThis);
