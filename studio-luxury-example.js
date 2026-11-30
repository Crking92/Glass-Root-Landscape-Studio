/* MIT original fictional demonstration, local feet only. */
import {pondObject,validPondOutline} from './studio-pond-builder.js?v=16';
export function buildLuxury({uid,plantById,hardObject},g=globalThis){
 const width=140,depth=156,objects=[],add=o=>{const v={id:uid(),...o};objects.push(v);return v;},rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],bed=(points,material='mulch',extra={})=>add({type:'bed',points,material,...extra}),pave=(points,kind='fitted',material='limestone',piece=2.4)=>bed(points,'gravel',{walkway:true,paving:{kind,material,piece,gap:kind==='stepping'?.55:.035,irregularity:.65}}),hard=(kind,x,y,w,h,height,angle=0,extra={})=>{const o={...hardObject(kind,x,y,w,angle),h,height,...extra};objects.push(o);return o;},struct=(kind,api,key,x,y,w,h,height,config,extra={})=>{const o=hard(kind,x,y,w,h,height,0,extra);o[key]=g[api].normalize({[key]:config});return o;};
 const plant=(id,x,y,scale=1)=>{const s=plantById(id);if(!s||s.id!==id)throw Error('Showcase species unavailable: '+id);return add({type:'plant',species:id,x,y,w:s.w*scale,h:s.w*scale,height:s.h*scale,angle:(objects.length*137.508)%360});};
 add({type:'house',x:43,y:99,w:70,h:40,height:19,architecture:{roof:'crossgable',ridge:'x',front:'south',finish:'limestone',roofFinish:'metal',pitch:6,porch:true,garage:true,windows:true,rearDoor:true,floorHeight:1}});
 bed([[112,156],[134,156],[134,123],[125,116],[113,116]],'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('scoredconcrete'),piece:6}});
 pave([[73,139],[83,139],[83,146],[90,150],[90,156],[81,156],[81,151],[73,147]]);
 pave(rect(43,93,70,6));bed(rect(14,26,31,26),'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('herringbone'),material:'blend',piece:1,angle:45}});bed(rect(16,67,28,23),'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('largeslab'),material:'buff',piece:2}});bed(rect(111,65,19,20),'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('runningbond'),material:'clay',piece:1}});pave([[115,44],[123,43],[126,45],[126,55],[115,55]],'mixed');bed(rect(4,115,10,22),'peagravel',{walkway:true,edging:g.StudioEdging.setSides(g.StudioEdging.defaults('plastic'),4,[1,3])});bed(rect(133,106,3,26),'riverrock',{walkway:true});
 const round=(x,y,r,n=20)=>Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+r*Math.sin(i*2*Math.PI/n)]);
 pave(round(29,59,9),'fitted','sandstone',2.2);
 pave([[45,34],[53,31],[57,37],[57,59],[64,69],[60,73],[51,63],[50,42],[45,41]]);
 pave([[60,73],[64,69],[70,72],[70,77],[62,77]]);
 pave([[108,34],[115,30],[124,34],[128,44],[128,65],[123,65],[123,45],[119,39],[110,39]]);
 pave([[44,81],[55,81],[55,93],[49,93],[49,87],[44,87]]);pave([[111,85],[130,85],[130,94],[113,94],[113,90],[111,90]]);
 const main=struct('deck','StudioDeck','deck',78,85,40,16,1.6,{finish:'cedar',pattern:'diagonal',borderWidth:.45,breaker:true,edges:[{rail:'none'},{rail:'wood',feature:'planter',featureLength:8},{rail:'none'},{rail:'wood',stair:true,stairWidth:6}]});
 const viewing=struct('deck','StudioDeck','deck',78,69,14,6,1.6,{finish:'cedar',edges:[{rail:'wood'},{rail:'wood'},{rail:'none'},{rail:'wood'}]});
 struct('pergola','StudioPergola','pergola',78,85,28,14,10,{frame:'cedar',roof:'louvers',posts:3,braces:'both',base:'limestone',louverAngle:32,cover:'wood'},{assembly:{mount:{deck:main.id,x:0,z:0,angle:0}}});
 struct('crossing','StudioCrossing','crossing',78,74.5,5,5,2,{type:'boardwalk',route:'custom',points:[[0,.5],[0,-.5]],width:4,profile:'span',rail:'wood',finish:'cedar'},{assembly:{start:{deck:main.id,side:0,t:.5},end:{deck:viewing.id,side:2,t:.5}}});
 struct('crossing','StudioCrossing','crossing',86,50,52,6,3,{type:'bridge',route:'straight',width:4.5,profile:'arch',arch:2.4,clearance:.75,rail:'wood',finish:'cedar'});
 struct('pavilion','StudioPavilion','pavilion',29,38,24,18,14,{roof:'gable',frame:'cedar',roofFinish:'charcoal',base:'limestone',truss:'queen',interior:'kitchen',walls:['half','open','open','slat'],columns:3,amenityFinish:'limestone'});
 struct('gazebo','StudioGazebo','gazebo',121,74,14,14,12,{shape:'octagon',roof:'double',cupola:true,bench:true,base:'limestone',edges:['entry','rail','rail','rail','entry','rail','rail','rail']});
 struct('shadesail','StudioSail','sail',30,78,22,18,11,{postFinish:'black',sails:[{shape:'triangle',color:'sand',anchors:[{x:-.45,z:-.4,height:1},{x:.45,z:-.4,height:.8},{x:-.45,z:.43,height:.9}]},{shape:'triangle',color:'green',anchors:[{x:.45,z:.4,height:1},{x:-.35,z:.4,height:.72},{x:.45,z:-.3,height:.85}]}]});
 const accessory=(kind,x,y,count=1,size=1.4)=>({kind,x,y,count,size,seed:Math.abs(Math.round(x*97+y*53))+101});
 const lamp=(kind,x,y,bearing=0,offset=-.4)=>({...accessory(kind,x,y),bearing,offset,color:'#ffd6a0',intensity:1.2,range:9});
 const pond=pondObject({preset:'natural',shape:'organic',length:44,width:32,depth:4,seed:78,irregularity:62,stone:'fieldlimestone',edgeWidth:1.6,edgeHeight:.65,edgePiece:2.8,tiers:5,fallHeight:4.2,fallWidth:6,fallStyle:'stream',fallRun:14,fallBend:3.5,side:'north',waterLook:'clear',bottomGravel:40,bogs:[{kind:'raised',shape:'organic',x:23,y:-12,length:12,width:8,rotation:25,elevation:1.2,media:1.6,water:.12,plants:24,returnSide:'west',spill:3,finish:'limestone',cleanout:true,flow:'upflow'}],excavation:{kind:'double',bankWidth:1,shelfWidth:2.3,secondWidth:2.2,shelfDepth:.23,secondDepth:.48},accessories:[accessory('whiteLily',-6,4,5,1.6),accessory('yellowLily',8,-4,4,1.4),accessory('pickerel',-15,-7,5),accessory('arrow',14,6,5),accessory('rush',-17,5,6),accessory('frogfruit',18,-5,6),accessory('cardinal',-12,-10,4),accessory('wildcelery',-4,-3,5),accessory('hornwort',8,4,4),accessory('squarestem',13,-9,5),lamp('light',-8,5),lamp('light',8,-5),lamp('accentLight',3,-17,270,.3),lamp('concealedLight',-15,-10,45,.15)],rocks:[{kind:'slab',x:-14,y:-8,length:5,width:2.5,height:1,bottom:-.3,angle:30,seed:21},{kind:'limestone',x:16,y:7,length:4,width:3,height:2,bottom:-.4,angle:15,seed:22},{kind:'slab',x:12,y:-10,length:4,width:2,height:.6,bottom:-.3,angle:-25,seed:23}],equipment:{items:[{id:'e1',kind:'skimmer',x:19,y:3,z:-.3},{id:'e2',kind:'subpump',x:19,y:3,z:-1},{id:'e3',kind:'bio',x:2,y:-29,z:3},{id:'e4',kind:'outlet',x:0,y:-28,z:3.5}],pipes:[{id:'p1',from:'e1',to:'e2',diameter:2,route:'x-first'},{id:'p2',from:'e2',to:'e3',diameter:2,route:'x-first'},{id:'p3',from:'e3',to:'e4',diameter:2,route:'x-first'}]}},86,50,null,uid());
 if(!validPondOutline(pond.points))throw Error('Invalid showcase pond');objects.push(pond);
 bed([[16,119],[31,117],[37,124],[35,139],[25,145],[13,138],[11,128]],'soil',{feature:'rain',basinDepth:.6,smooth:true});
 objects.push(pondObject({preset:'raised',length:10,width:6,wallHeight:1.6,tiers:1,fallStyle:'formal',fallWidth:2,fallRun:1,fallHeight:.6,accessories:[accessory('whiteLily',-2,0,2),lamp('light',2,0)]},62,145,null,uid()));
 for(const [x,y,a] of [[117,43,90],[117,90,0],[51,88,0]])hard('bench',x,y,5,2,3,a);
 for(const [x,y] of [[35,82]])hard('table',x,y,6,5,3);
 for(const [x,y,a] of [[19,48,0],[40,48,0],[116,83,0],[126,83,0],[56,95,0],[100,95,0]])hard('planter',x,y,5,2.5,1.7,a);
 for(const [x,y] of [[13,98],[36,145],[105,144],[53,20],[113,22],[61,63],[109,59],[15,104]])hard('boulder',x,y,3.5,2.8,2);
 const line=(kind,pts,height,h,extra={})=>{for(let i=1;i<pts.length;i++){const [a,b]=[pts[i-1],pts[i]],len=Math.hypot(b[0]-a[0],b[1]-a[1]);hard(kind,(a[0]+b[0])/2,(a[1]+b[1])/2,len+.02,h,height,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,extra);}};
 const stone={stone:{material:'limestone',piece:1.6,course:.42,gap:.03}};
 line('fieldstonewall',[[7,111],[10,116],[15,118],[28,115],[35,119]],1.3,1.1,stone);
 line('fieldstoneborder',[[40,151],[45,145],[50,142],[55,140]],.5,.8,stone);
 line('fieldstoneborder',[[96,141],[101,144],[105,148],[109,151]],.5,.8,stone);
 line('fieldstonewall',[[52,22],[56,18],[64,16],[72,16],[79,18]],1.4,1.1,stone);
 for(let x=4;x<136;x+=8)line('woodfence',[[x,3],[Math.min(x+8,136),3]],6,.35);
 for(let y=3;y<103;y+=8)for(const x of [3,137])line('woodfence',[[x,y],[x,Math.min(y+8,103)]],6,.35);
 const zones=[
 [[5,8,43,14],['p0','p1','p2','tz-salvia-farinacea','tz-ratibida-columnifera','tz-glandularia-bipinnatifida'],2.8],
 [[50,5,80,9],['p0','p2','tz-muhlenbergia-reverchonii','tz-gaillardia-pulchella','tz-berlandiera-lyrata','tz-dalea-purpurea'],2.6],
 [[5,23,8,76],['tz-carex-texensis','tz-chasmanthium-latifolium','tz-salvia-roemeriana','tz-ruellia-nudiflora','tz-scutellaria-ovata'],2.15],
 [[130,8,5,92],['p4','tz-carex-cherokeensis','tz-ruellia-nudiflora','p3'],2.1],
 [[16,94,23,18],['p6','p9','tz-lantana-urticoides','tz-melampodium-leucanthum','tz-tetraneuris-scaposa','tz-penstemon-baccharifolius'],2.8],
 [[5,145,35,8],['tz-glandularia-bipinnatifida','tz-callirhoe-involucrata','tz-melampodium-leucanthum','tz-scutellaria-wrightii','p4'],2],
 [[43,141,12,12],['p4','tz-salvia-farinacea','tz-tetraneuris-scaposa','tz-penstemon-triflorus'],2.1],
 [[94,144,15,9],['p6','tz-hesperaloe-parviflora','tz-yucca-rupicola','tz-melampodium-leucanthum'],2.8],
 [[117,105,16,9],['p5','tz-leucophyllum-frutescens','tz-mahonia-trifoliolata','tz-yucca-constricta'],3.5],
 [[46,23,13,9],['p1','tz-asclepias-viridis','tz-asclepias-asperula','tz-asclepias-tuberosa','tz-symphyotrichum-oblongifolium'],2.5],
 [[104,16,22,12],['p0','p2','tz-salvia-azurea','tz-solidago-nemoralis','tz-penstemon-cobaea','tz-engelmannia-peristenia'],2.6],
 [[47,43,3,15],['tz-carex-texensis','tz-salvia-roemeriana','p4'],2],
 [[104,74,5,17],['p3','tz-conoclinium-coelestinum','tz-ruellia-nudiflora','tz-carex-cherokeensis'],2],
 [[17,124,14,13],['tz-carex-cherokeensis','tz-andropogon-glomeratus','tz-conoclinium-coelestinum','tz-verbena-xutha','p4'],2.5,true]
 ];
 for(const [[x,y,w,h],ids,step,rain] of zones){if(!rain){const o=bed(rect(x,y,w,h),x===94||x===117?'crushedlimestone':x===5&&y===23?'cedarmulch':x===43?'darkmulch':'hardwoodmulch');const E=g.StudioEdging;if(x===43)o.edging=E.setSides(E.defaults('blacksteel'),4,[0,1,2]);else if(x===94)o.edging=E.defaults('paverborder');else if(x===117)o.edging=E.setSides(E.defaults('concreteblock'),4,[0,1,2]);else if(x===5&&y===145)o.edging=E.setSides(E.defaults('aluminum'),4,[0,2,3]);}let row=0;for(let py=y+step*.5;py<y+h-step*.25;py+=step,row++){let col=0;for(let px=x+step*.5+(row%2)*step*.32;px<x+w-step*.25;px+=step,col++){const id=ids[(Math.floor(col/2)+Math.floor(row/2)*2)%ids.length],s=plantById(id);if(s.id!==id)throw Error('Missing '+id);plant(id,px,py,Math.min(.9,step*1.08/s.w)*(.9+(col+row)%3*.05));}}}
 for(const [id,x,y,k] of [['p8',16,19,.58],['tz-quercus-laceyi',119,18,.55],['tz-quercus-buckleyi',17,107,.5],['tz-diospyros-texana',12,151,.6],['tz-ungnadia-speciosa',108,149,.65],['p7',40,119,.55],['p7',117,97,.55],['tz-diospyros-texana',37,17,.6],['tz-callicarpa-americana',8,40,.7],['tz-callicarpa-americana',8,48,.7],['tz-malvaviscus-arboreus-var-drummondii',8,57,.7],['tz-ageratina-havanensis',8,67,.7]])plant(id,x,y,k);
 // Independently editable ground-mounted furnishings.
 const furnishing=(kind,x,y,angle=0,finish,fabric,lit=false)=>{const s=g.StudioFurniture.catalog[kind];return hard(kind,x,y,s.w,s.h,s.height,angle,{furniture:{finish:finish||g.StudioFurniture.style({kind}).finish,fabric:fabric||'sand',lit}});};
 furnishing('firepit',29,59,0,'limestone','sand',true);for(const [x,y,a] of [[29,52.8,180],[29,65.2,0],[22.8,59,270],[35.2,59,90]])furnishing('adirondack',x,y,a,'cedar');
 furnishing('outdoorsofa',28,71,0,'darkwood','sage');furnishing('coffeetable',28,74.5,0,'darkwood');furnishing('outdoorarmchair',23.5,74.5,270,'darkwood','sage');furnishing('outdoorarmchair',32.5,74.5,90,'darkwood','sage');
 furnishing('diningtable',29,44,0,'teak');for(const x of [27.2,30.8]){furnishing('diningchair',x,40.8,180,'teak','cream');furnishing('diningchair',x,47.2,0,'teak','cream');}furnishing('grill',40,37,90,'steel');
 furnishing('loungechair',119,49,0,'cedar','navy');furnishing('loungechair',122.5,49,0,'cedar','navy');furnishing('patioumbrella',121,49,0,'charcoal','sand');furnishing('fireplace',38,85,90,'limestone','sand',true);
 for(const [x,y] of [[45,95],[110,95],[112,67],[129,67]])furnishing('gardenpot',x,y,0,'terracotta');for(const [x,y] of [[73,149],[84,153],[54,42],[57,60],[124,43],[124,62],[49,88],[129,89]])furnishing('pathlight',x,y,0,'charcoal','sand',true);
 // Main deck dining and lounge areas, with clear central boardwalk approach.
 const onDeck=(d,kind,x,y,angle=0,finish,fabric)=>{const o=furnishing(kind,x,y,angle,finish,fabric);if(!g.StudioFurniture.attach(o,d))throw Error('Showcase deck furniture does not fit: '+kind);return o;};
 onDeck(main,'outdoorsofa',66,89,180,'darkwood','cream');
 onDeck(main,'coffeetable',66,85,0,'darkwood');
 onDeck(main,'outdoorarmchair',61.8,84,270,'darkwood','cream');
 onDeck(main,'outdoorarmchair',70.2,84,90,'darkwood','cream');
 onDeck(main,'diningtable',88,85,0,'teak');
 for(const x of [86.5,89.5]){onDeck(main,'diningchair',x,81.5,180,'teak','sage');onDeck(main,'diningchair',x,88.5,0,'teak','sage');}
 onDeck(main,'gardenpot',60,90,0,'terracotta');onDeck(main,'gardenpot',96,90,0,'terracotta');
 onDeck(viewing,'adirondack',74,69,180,'cedar');onDeck(viewing,'adirondack',82,69,180,'cedar');
 // Independent demonstration walls: concept garden enclosure and short terrace boundaries.
 hard('segmentalwall',23,112,20,1.1,2.2,0,{retaining:{...g.StudioRetaining.defaults('segmentalwall'),bend:.11,finish:'buff',cap:'light'}});
 hard('smoothwall',119,100,15,.85,1.5,0,{retaining:{...g.StudioRetaining.defaults('smoothwall'),finish:'charcoal',cap:'match'}});
 hard('tumbledwall',62,11,20,.9,1.2,0,{retaining:{...g.StudioRetaining.defaults('tumbledwall'),bend:-.13,cap:'light'}});
 hard('largeblockwall',126,113,10,1.5,1.7,90,{retaining:{...g.StudioRetaining.defaults('largeblockwall'),cap:'none'}});
 // Standalone access concepts near the raised deck.
 const access=(k,x,y,w,h,height,angle,opts={})=>hard(k,x,y,w,h,height,angle,{access:{...g.StudioAccess.defaults(k),...opts}});
 access('limestonestairs',55.5,85,6,5,1.6,-90,{steps:3});
 access('blockstairs',100.5,85,6,5,1.6,90,{steps:3});
 access('concreteramp',78,62,4,8,1.6,0,{});
 // Concept drainage demonstration, not a surveyed or sized system.
 const D=g.StudioDrainage,fixture=(k,x,y,w,h,height,angle=0)=>hard(k,x,y,w,h,height,angle);
 const drainLine=(k,a,b,opts={})=>{const dx=b[0]-a[0],dy=b[1]-a[1],s=D.catalog[k];return hard(k,(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(dx,dy),s.h,s.height,Math.atan2(dy,dx)*180/Math.PI,{drainage:{...D.defaults(k),...opts}});};
 fixture('downspout',113.2,138.5,.35,.45,10);fixture('catchbasin',111,141,1,1,.08);fixture('popupemitter',111,153,.6,.6,.10);
 drainLine('solidpipe',[113.2,138.5],[111,141],{diameter:4});drainLine('solidpipe',[111,141],[111,153],{diameter:4});
 drainLine('channeldrain',[116,142],[132,142]);drainLine('solidpipe',[116,142],[111,141],{diameter:4});
 drainLine('frenchdrain',[135,108],[135,130],{diameter:4,pipe:'corrugated'});fixture('rounddrain',135,108,.6,.6,.07);fixture('popupemitter',135,130,.6,.6,.10);fixture('draincleanout',135,117,.45,.45,.13);
 // Concept irrigation only: two annotated zones, not hydraulically sized.
 const I=g.StudioIrrigation,ir=(k,x,y,opt={},w=null,angle=0)=>{const v=I.catalog[k];return hard(k,x,y,w??v.w,v.h,v.height,angle,{irrigation:{...I.defaults(k),...opt}});};
 const irLine=(k,a,b,opt)=>ir(k,(a[0]+b[0])/2,(a[1]+b[1])/2,opt,Math.hypot(b[0]-a[0],b[1]-a[1]),Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI);
 ir('ircontroller',113,118);ir('irbackflow',115,118);ir('irvalve',118,118,{zone:1});ir('irvalve',118,120,{zone:2});irLine('irmain',[115,118],[118,118],{zone:0});irLine('irmain',[118,118],[118,120],{zone:0});
 irLine('irlateral',[118,118],[126,118],{zone:1});irLine('irlateral',[126,118],[126,134],{zone:1});
 for(const y of [118,126,134])ir('irspray',126,y,{zone:1,radius:8,arc:180,bearing:0});
 irLine('irlateral',[118,120],[118,132],{zone:2});irLine('irdrip',[118,132],[105,132],{zone:2,spacing:12});irLine('irdrip',[105,132],[105,140],{zone:2,spacing:12});
 // Landscape night presentation: accent fixtures are individually editable.
 const L=g.StudioLandscapeLights,light=(k,x,y,opt={},angle=0)=>{const v=L.catalog[k];return hard(k,x,y,v.w,v.h,v.height,angle,{landscapeLight:{...L.defaults(k),...opt}});};
 light('uplight',66,44,{temperature:2700,power:3,range:18,tilt:60,beam:50},135);
 light('wallwasher',83,105,{temperature:3000,power:4,range:20,tilt:55,beam:95},90);
 light('welllight',100,64,{temperature:2700,power:3,range:18,tilt:75});
 light('downlight',31,45,{temperature:2700,power:3,range:18,tilt:-70},0);
 light('steplight',59,86,{temperature:2400,power:1.5,range:6,tilt:-25},180);
 light('bollardlight',117,81,{temperature:2700,power:2,range:8});
 light('decklight',80,79,{temperature:2400,power:1,range:5});
 light('lanternlight',49,135,{temperature:2700,power:2,range:12});
 const model={version:1,width,depth,planBearing:0,boundary:rect(0,0,width,depth),objects};g.StudioAssembly.reconcile(model);g.StudioFurniture.reconcile(model);return model;
}
