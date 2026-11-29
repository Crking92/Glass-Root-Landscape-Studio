/* Anonymous conceptual acreage examples. Local coordinates only. */
(function(g){'use strict';
function build({uid,plantById,hardObject}){const objects=[],add=o=>objects.push({id:uid(),...o}),bed=(points,material,extra={})=>add({type:'bed',points,material,...extra}),path=(x,y,w,h,material='dg')=>add({type:'path',x,y,w,h,material}),hard=(k,x,y,w=null,angle=0,extra={})=>objects.push({...hardObject(k,x,y,w,angle),...extra}),plant=(id,x,y,scale=1,angle=0)=>{const s=plantById(id);if(!s||s.id!==id)throw Error('Example plant missing: '+id);add({type:'plant',species:id,x,y,w:s.w*scale,h:s.w*scale,height:s.h*scale,angle});};
add({type:'house',x:68,y:17,w:52,h:36,height:13,architecture:{roof:'gable',finish:'limestone',roofFinish:'metal',porch:true,garage:false}});
path(126,0,14,55,'gravel');path(92,53,8,19,'dg');path(65,55,23,11,'gravel');
bed([[58,8],[118,8],[122,15],[60,15]],'mulch');
bed([[49,20],[65,18],[65,49],[48,54],[43,37]],'mulch');
bed([[12,26],[38,22],[44,47],[36,63],[13,58]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
bed([[146,15],[190,13],[190,67],[166,75],[146,56]],'grass',{groundHabitat:{coverage:'patchy',mowing:'reduced'}});
bed([[11,83],[29,78],[35,98],[29,139],[10,146]],'leaflitter',{groundHabitat:{coverage:'dense'}});
bed([[46,89],[89,84],[140,91],[158,113],[149,153],[110,171],[62,164],[42,141]],'grass',{groundHabitat:{coverage:'patchy',mowing:'none'}});
bed([[10,165],[40,165],[55,193],[49,209],[11,209]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
bed([[157,166],[188,160],[190,204],[157,205],[145,188]],'grass',{groundHabitat:{coverage:'patchy',mowing:'none'}});
bed([[153,81],[176,83],[188,102],[181,120],[158,114],[150,99]],'soil',{feature:'rain',basinDepth:.45,smooth:true});
bed([[119,179],[138,176],[148,188],[142,204],[124,207],[111,194]],'soil',{feature:'pond',basinDepth:.75,seasonalState:'filled',smooth:true});
bed([[68,73],[87,68],[113,69],[137,78],[132,85],[109,78],[87,77],[71,81]],'dg',{walkway:true});
bed([[68,73],[48,76],[35,93],[35,144],[52,171],[75,182],[73,189],[46,177],[28,147],[28,90],[44,69],[68,66]],'dg',{walkway:true});
bed([[75,182],[106,181],[111,189],[107,195],[101,189],[75,190]],'dg',{walkway:true});
bed([[137,78],[151,84],[165,112],[162,145],[146,171],[119,186],[114,179],[140,165],[155,142],[157,114],[145,91],[132,85]],'dg',{walkway:true});
path(78,90,5,68,'dg');path(83,124,43,5,'dg');
hard('bench',65,173,null,12);hard('bench',150,136,null,90);
hard('wildlifebasin',53,60,null,18,{ecoObject:{stone:'limestone',water:'filled'}});
hard('rockpile',164,182,null,25,{stone:{material:'limestone',fragments:15}});
hard('brushpile',19,192,null,35,{habitat:{density:35,decay:1}});
hard('hollowlog',25,123,null,72,{habitat:{decay:2,density:3}});
hard('rootedstump',21,97,null,5);
hard('deadhedge',178,139,25,90,{ecoObject:{density:15}});
hard('dormantstems',115,151,null,0,{ecoObject:{density:38,seedheads:true}});
hard('splitrail',38,6,56,0,{fence:{spacing:8,wildness:1,rails:2}});
hard('splitrail',165,6,40,0,{fence:{spacing:8,wildness:1,rails:2}});
for(const [id,x,y,k] of [['p8',23,43,.9],['tz-quercus-buckleyi',23,111,.8],['p8',29,183,.9],['tz-diospyros-texana',45,202,.8],['tz-diospyros-texana',180,33,.75],['p7',59,9,.55],['p7',153,32,.75],['tz-ilex-decidua',174,91,.55],['tz-forestiera-pubescens',18,70,.7],['tz-ageratina-havanensis',19,53,.8],['tz-ageratina-havanensis',26,51,.8],['tz-ageratina-havanensis',31,48,.8]])plant(id,x,y,k);
const clusters=[
 ['p6',[[51,25],[49,31],[49,38],[53,46],[74,11],[83,11],[104,11],[113,11]]],
 ['p9',[[58,58],[64,62],[68,64],[145,60],[151,65],[155,70]]],
 ['tz-salvia-farinacea',[[52,53],[56,52],[59,51],[63,53],[87,11],[91,11],[95,11],[98,11],[103,8],[146,75],[149,73],[152,72]]],
 ['p4',[[60,9],[66,10],[70,12],[111,13],[115,12],[52,22],[55,24],[58,27],[54,41],[58,44],[62,47]]],
 ['p1',[[46,62],[40,65],[66,88],[69,92],[93,91],[137,94],[144,98],[151,105],[151,134],[145,147],[139,155],[132,161],[102,166],[96,167],[64,154],[50,143],[156,95],[160,103],[167,109],[176,108]]],
 ['p0',[[52,100],[54,103],[58,102],[67,111],[70,114],[62,123],[65,126],[69,133],[57,140],[61,145],[89,100],[94,103],[105,111],[110,114],[118,105],[123,109],[131,118],[135,115],[136,139],[133,143],[127,148],[119,158],[104,156],[99,149],[88,142],[89,135]]],
 ['p2',[[48,111],[51,114],[55,118],[59,128],[62,130],[67,142],[70,145],[89,112],[94,114],[99,115],[105,117],[116,118],[125,119],[139,125],[145,130],[130,133],[122,138],[117,141],[109,144],[95,160],[92,157],[86,155]]],
 ['tz-ratibida-columnifera',[[57,106],[59,109],[61,110],[66,117],[68,119],[87,96],[91,98],[107,104],[110,106],[126,112],[128,114],[140,137],[143,140],[127,154],[130,156],[98,148]]],
 ['tz-asclepias-asperula',[[63,96],[65,99],[95,107],[98,109],[127,102],[130,104],[140,151],[142,153]]],
 ['tz-asclepias-viridis',[[53,135],[55,137],[105,154],[108,157],[117,135],[120,137]]],
 ['tz-symphyotrichum-oblongifolium',[[43,50],[45,53],[48,55],[147,56],[150,58],[154,58],[168,151],[170,155]]],
 ['tz-ruellia-nudiflora',[[21,55],[23,58],[25,60],[14,117],[16,120],[20,126],[13,181],[16,184],[35,194]]],
 ['tz-carex-texensis',[[14,93],[16,95],[15,98],[26,131],[27,135],[14,199],[17,202]]]
];for(const [id,pts] of clusters)for(let j=0;j<pts.length;j++)plant(id,...pts[j],.85+(j%4)*.08,(j*137.5)%360);
return {version:1,width:200,depth:218,boundary:[[1,1],[199,1],[199,217],[1,217]],objects};}
/* Anonymous, approximate existing-conditions scene. Front/street at bottom in local plan.
   No georeference, source imagery, survey, personal details, or verified species inventory. */
function buildStarter({uid,plantById,hardObject}){
 const width=150,depth=290,objects=[],add=o=>objects.push({id:uid(),...o});
 const surface=(points,material,extra={})=>add({type:'bed',points,material,...extra});
 // Wooded setting and irregular cleared ground, before drawing structures and access.
 surface([[0,0],[150,0],[150,174],[133,190],[108,158],[104,143],[47,143],[34,171],[0,193]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
 surface([[0,193],[24,183],[39,200],[36,222],[28,244],[28,266],[27,290],[0,290]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
 surface([[112,178],[133,190],[150,178],[150,290],[103,290],[99,267],[117,242],[108,220]],'grass',{groundHabitat:{coverage:'patchy'}});
 surface([[40,146],[102,145],[113,165],[110,187],[99,204],[77,220],[45,216],[33,195],[35,170]],'soil');
 // Photo-based front meadow, patchy cover rather than a manicured lawn.
 surface([[64,219],[84,205],[102,200],[118,203],[133,219],[146,245],[150,290],[51,290],[59,264],[65,239]],'grass',{groundHabitat:{coverage:'sparse'}});
 surface([[82,195],[101,193],[113,204],[111,219],[93,227],[80,218]],'grass',{groundHabitat:{coverage:'patchy'}});
 // Front bed interiors follow the existing stone outlines; these are surface proxies, not measured cover.
 surface([[114,217],[113,224],[109,233],[102,240],[94,240],[87,236],[83,230],[82,224],[86,216]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
 surface([[82,242],[79,247],[72,248],[66,246],[63,241],[64,236],[69,231],[75,231],[80,235]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
 // Keep the established furniture under the oak on an irregular, low-cover clearing.
 surface([[96,225],[105,224],[109,229],[106,235],[100,236],[96,232]],'soil');
 // Enclosed rear garden: approximate photo interpretation, not a survey.
 surface([[48,92],[104,92],[104,144],[98,148],[53,148],[46,144]],'grass',{groundHabitat:{coverage:'dense'}});
 // Worn and sparse patches within the low mixed ground cover.
 surface([[68,125],[73,124],[77,128],[75,132],[68,132]],'soil');
 surface([[72,138],[80,137],[84,140],[80,144],[72,143]],'grass',{groundHabitat:{coverage:'sparse'}});
 surface([[65,114],[71,113],[74,116],[72,120],[66,119]],'grass',{groundHabitat:{coverage:'patchy'}});
 surface([[81,128],[86,125],[91,127],[89,131],[84,133]],'leaflitter',{groundHabitat:{coverage:'sparse'}});
 surface([[101,94],[93,94],[89,100],[86,104],[84,110],[85,115],[88,119],[92,122],[97,122],[101,121]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
 surface([[47,104],[53,103],[59,106],[63,111],[65,116],[64,122],[60,125],[54,126],[47,127]],'leaflitter',{groundHabitat:{coverage:'patchy'}});
 surface([[48,133],[56,130],[62,133],[65,139],[59,144],[49,145]],'soil');
 surface([[53,143],[64,141],[66,146],[63,148],[53,148]],'gravel');
 surface([[102,156],[105.5,156],[105.5,146],[102,146]],'soil',{walkway:true});
 surface([[52,148],[98,148],[98,157.9],[52,157.9]],'gravel');
 surface([[90.6,87],[95.4,87],[95,90],[91,90]],'gravel',{walkway:true});
 surface([[91,90],[95,90],[96,96],[94,99],[91,98],[90.5,95]],'gravel',{walkway:true});
 surface([[84,94],[89,93],[90,96],[87,99],[83,98]],'grass',{groundHabitat:{coverage:'patchy'}});
 surface([[97,92],[102,92],[102,97],[99,99],[96.5,96]],'grass',{groundHabitat:{coverage:'patchy'}});
 // Rectangular single-story house; front faces the street in local coordinates.
 add({type:'house',x:49,y:158,w:52,h:32,height:18,architecture:{roof:'crossgable',ridge:'x',front:'south',finish:'verticalsiding',roofFinish:'charcoal',pitch:4,floorHeight:4,rearDoor:true,garage:false,porch:false,windows:true,rearFacade:'photoAsymmetric'}});
 // One editable polygon combines the driveway, curved transition and widened parking apron.
 surface([[35,290],[36,278],[39,264],[44,251],[48,238],[49,224],[47,211],[48,202],[54,197],[67,195],[77,199],[79,207],[75,217],[65,226],[62,241],[58,254],[53,268],[50,279],[49,290]],'gravel',{walkway:true,smooth:false});
 // Existing walking trails: house-side access and separate woodland routes; independently editable.
 // Approximate 3-ft width; no future trail routes or aerial imagery included.
 const trailRoutes=[[[76,201],[91,199],[100,197],[104,193],[104,186],[104,176],[104,165]],[[112,165],[119,160],[122,151],[122,140],[119,133],[114,125],[112,115],[113,104],[112,94],[108,85],[101,77],[96,68],[92,57]],[[104,165],[104,161],[103.5,158],[103.5,154],[103.5,148],[102,141],[99,135],[96,130],[93,126]],[[103.5,148],[103.5,135],[103.5,125],[103.5,117],[103.5,108],[103.5,100],[100,96],[96,94],[93,92],[93,90],[93,88]]];
 const trailPolygon=(pts,w)=>{const normals=pts.slice(1).map((p,i)=>{const dx=p[0]-pts[i][0],dy=p[1]-pts[i][1],d=Math.hypot(dx,dy);return [-dy/d,dx/d];}),left=[],right=[];
  for(let i=0;i<pts.length;i++){const a=normals[Math.max(0,i-1)],b=normals[Math.min(normals.length-1,i)],nx=a[0]+b[0],ny=a[1]+b[1],n=Math.hypot(nx,ny),ux=nx/n,uy=ny/n,off=w/2/(ux*b[0]+uy*b[1]);left.push([pts[i][0]+ux*off,pts[i][1]+uy*off]);right.push([pts[i][0]-ux*off,pts[i][1]-uy*off]);}
  return [...left,...right.reverse()];};
 const curve=pts=>{for(let pass=0;pass<2;pass++){const q=[pts[0]];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];q.push([.75*a[0]+.25*b[0],.75*a[1]+.25*b[1]],[.25*a[0]+.75*b[0],.25*a[1]+.75*b[1]]);}q.push(pts.at(-1));pts=q;}return pts;};
 for(const pts of trailRoutes)surface(trailPolygon(curve(pts),3),'soil',{walkway:true,smooth:false});
 // Independent editable deck platforms, flush with the provisional raised floor.
 const deck=(x,y,w,h,edges,finish='cedar')=>{const o={...hardObject('deck',x,y,w,0),h,height:4};o.deck=g.StudioDeck.normalize({deck:{shape:'rectangle',finish,edges}});objects.push(o);};
 // Rear: long rectangle, open house edge, wider centered stair facing the yard.
 deck(75,153,46,10,[{rail:'wood',stair:true,stairWidth:9,offset:.30,railHeight:3,tread:.92},{rail:'wood'},{rail:'none'},{rail:'wood'}],'treated');
 // Front: minimal screen-door landing, exit to west toward the driveway.
 deck(75,192,4.5,4,[{rail:'none'},{rail:'wood'},{rail:'wood'},{rail:'wood',stair:true,stairWidth:3,offset:.5}],'hardwood');
 // Existing low stone edges: generalized local plan, open runs stay open.
 // Heights are visual placeholders; no implied surveyed terrain or soil volume.
 const stoneRuns=[
  {"height":0.65,"points":[[114,217],[113,224],[109,233],[102,240],[94,240],[87,236],[83,230],[82,224],[86,216]]},
  {"height":0.65,"points":[[82,242],[79,247],[72,248],[66,246],[63,241],[64,236],[69,231],[75,231],[80,235],[82,242]]},
  {"height":0.65,"houseSide":true,"points":[[101.65,180],[101.65,187],[101.65,192],[96,193],[91,193],[86,196],[82,196],[80,194]]},
  {"height":1,"points":[[127,151],[126,143],[124,133],[119,127],[113,122],[110,114],[107,101],[103,90],[98,82],[97,74],[96,65]]},
  {"height":1,"points":[[115,157],[116,153],[117,141],[115,130],[110,125],[106,120],[104,108],[101,97],[96,89],[90,80],[89,71]]},
  {"height":0.65,"points":[[98,144],[95,141],[90,140],[86,141],[83,145]]},
  {"height":0.7,"points":[[101,121],[97,122],[92,122],[88,119],[85,115],[84,110],[86,104],[89,100]]},
  {"height":0.65,"points":[[47,104],[53,103],[59,106],[63,111],[65,116],[64,122],[60,125],[54,126],[47,127]]},
  {"height":0.65,"points":[[48,133],[53,131],[59,131],[63,134],[65,139]]},
  {"height":0.6,"points":[[48,148],[52,147],[58,147],[64,148]]},
  {"height":0.45,"points":[[52,148],[52,157.5]]},
  {"height":0.4,"points":[[98,148],[98,157.5]]}
 ];
 for(const run of stoneRuns)for(let i=1;i<run.points.length;i++){
  const [ax,ay]=run.points[i-1],[bx,by]=run.points[i],len=Math.hypot(bx-ax,by-ay);
  const o=hardObject(run.height>.7?'fieldstonewall':'fieldstoneborder',(ax+bx)/2,(ay+by)/2,len+.08,Math.atan2(by-ay,bx-ax)*180/Math.PI);
  const visibleFront=ay>=180&&by>=180,visibleSide=ax>=110&&bx>=110&&ay>=133&&by>=133,refined=visibleFront||visibleSide||(ax>=45&&ax<=106&&bx>=45&&bx<=106&&ay>=92&&ay<=158&&by>=92&&by<=158);
  const n=(Math.sin(ax*3.7+ay*1.9+bx)*.5+.5);
  const narrowHouseEdge=run.houseSide&&i<=3;
  objects.push({...o,h:narrowHouseEdge?.75:refined?1.15+n*.70:.85,height:refined?run.height*(.85+n*.45):run.height,stone:{material:'limestone',piece:narrowHouseEdge?1.4:refined?1.65+n*1.25:1.25,course:refined?.50+n*.24:.45,gap:.025}});
 }
 // Exposed limestone patches and larger partially embedded stones, approximate photo interpretation.
 const outcrops=[[75,119,4.6,3.2,.18,24],[72.8,117.8,1.7,1.2,.09,45],[78,127,4,2.7,.15,115],[79.8,126.1,1.3,.9,.08,80],[68,137,3.8,2.5,.2,47],[83,136,3,2,.15,12],[51,106,3.4,2.6,.28,70],[91,211,5.8,3.4,.22,27],[111,202,4.4,3,.25,54],[121,216,6.5,3.1,.3,115],[94,251,6,3.8,.18,20],[119,263,5.2,4,.24,68],[85,278,5.6,3.2,.2,8],[104,271,3.5,2.8,.35,38],[129,183,5.2,3.2,.32,95],[116,172,3.5,2.5,.21,24],[130,148,4.8,3.1,.38,120]];
 for(const [x,y,w,h,height,angle] of outcrops)objects.push({...hardObject('buriedslab',x,y,w,angle),h,height,stone:{material:'limestone',burial:(y<148&&x>45&&x<104)||y>=200?Math.round(35+30*(.5+.5*Math.sin(x*2.1+y))):50}});
 // Permanent deadwood and rocks, without temporary garden clutter.
 objects.push({...hardObject('habitatlog',89,141,5.5,28),h:1.4,height:1.3,log:{wildness:2,piece:5.5}});
 for(const [x,y,w,h,height,angle] of [[91,143,2.5,1.8,.9,20],[87,142,2.9,1.9,1,75],[51,105,2.2,1.5,.8,35],[49,109,2,1.4,.7,80]])objects.push({...hardObject('fieldstone',x,y,w,angle),h,height,stone:{material:'limestone'}});
 // Three chairs and a small table below the front oak; generic furniture proxies.
 for(const [kind,x,y,w,h,height,angle] of [['diningtable',103,228,3,3,2.5,0],['diningchair',100,228,1.9,2.1,3.1,90],['diningchair',105.7,228,1.9,2.1,3.1,-90],['loungechair',100,233,2.4,5.7,2.4,25]])objects.push({...hardObject(kind,x,y,w,angle),h,height,furniture:{finish:'steel',fabric:'sand'}});
 // Side-trail shed: generic editable proxy; location and ownership require confirmation.
 objects.push({...hardObject('shed',136,134,10,0),h:8,height:7});
 // Representative canopy proxies, not identified or individually surveyed trees.
 const oak=plantById('p8');
 if(!oak||oak.id!=='p8')throw Error('Missing canopy proxy');
 const canopies=[
 [13,271,20,22],[12,246,25,24],[15,219,28,26],[19,191,31,28],[14,164,26,25],
 [22,137,33,28],[13,109,26,25],[25,81,34,30],[15,50,25,23],[22,23,31,29],
 [43,117,30,27],[62,87,28,26],[47,77,29,27],[72,57,32,29],[49,34,26,25],[79,22,29,26],
 [103,29,30,29],[124,17,23,23],[137,45,28,25],[110,62,30,27],[136,84,27,24],
 [91,87,26,24],[114,110,33,30],[137,118,24,24],[109,125,25,25],
 [119,145,29,27],[137,160,25,23],[121,178,27,25],[137,201,26,24],
 [100,225,35,26],[125,249,31,29],[137,268,25,24],
 [17,150,17,19],[37,132,20,20],[98,109,42,25],[105,98,19,20]
 ];
 for(const [i,[x,y,w,height]] of canopies.entries())add({type:'plant',species:oak.id,x,y,w,h:w,height,angle:(x===98&&y===109)?65:(i*137.5)%360,...((x===98&&y===109)||(x===100&&y===225)?{treeForm:'leaningSpread'}:{})});
 // Photo-derived additional front and side vegetation structure; provisional species proxies only.
 const juniper=plantById('tz-juniperus-ashei');if(!juniper||juniper.id!=='tz-juniperus-ashei')throw Error('Missing juniper proxy');
 for(const [i,[x,y,w,height]] of [[73,240,12,12],[28,222,11,10],[32,235,9,9],[121,194,12,13],[132,173,12,15],[132,151,11,12],[139,209,12,13],[54,117,16,16]].entries())add({type:'plant',species:i===0?oak.id:juniper.id,x,y,w,h:w,height,angle:(i*137.5)%360,...(x===54&&y===117?{treeForm:'lowBranched'}:{})});
 // Existing welded metal panel enclosure; entries beside the house and near the upper-right corner of the rear enclosure.
 // Two approximate 4-ft entrances, both pictured as tubular mesh gates.
 const fenceRuns=[[[101,158],[101.5,158]],[[105.5,158],[106,158],[106,90],[95,90]],[[91,90],[45,90],[45,158],[49,158]]];
 for(const run of fenceRuns)for(let i=1;i<run.length;i++){
  const [ax,ay]=run[i-1],[bx,by]=run[i],len=Math.hypot(bx-ax,by-ay);
  objects.push({...hardObject('hogpanel',(ax+bx)/2,(ay+by)/2,len,Math.atan2(by-ay,bx-ax)*180/Math.PI),h:.3,height:4,fence:{spacing:8,rails:8,wildness:0,postMaterial:'mixed'}});
 }
 // House-side entry faces along the house corridor, not outward into the side yard; drawn closed.
 objects.push({...hardObject('hogpanel',103.5,158,4,0),h:.35,height:4,fence:{spacing:8,rails:8,wildness:0,postMaterial:'wood',gate:true}});
 // Rear gate and separate box-like trellis on exterior side. Five feet wide, slightly over six feet tall.
 objects.push({...hardObject('hogpanel',93,90,4,0),h:.35,height:4,fence:{spacing:8,rails:8,wildness:0,postMaterial:'wood',gate:true}});
 objects.push({...hardObject('boxtrellis',93,88.5,5,0),h:3,height:6.25});
 // Visible above-ground utility proxies only; no underground routing or surveyed service layout.
 objects.push({...hardObject('acunit',50.6,153.7,2.8,0),h:2.8,height:2.9});
 objects.push({...hardObject('utilitylid',59.3,145,2.1,0),h:2.1,height:.12});
 objects.push({...hardObject('utilitycontrol',61.5,145,1.15,0),h:.7,height:3.0});
 // Retain selected planters and outdoor equipment, not temporary clutter.
 for(const [x,y,w,h,height,finish] of [[96.4,93.5,2.4,2.4,2.2,'terracotta'],[99.1,93.4,2.2,2.2,1.9,'charcoal'],[60.3,118.7,2.1,2.1,1.8,'steel'],[61.9,118.2,2.3,2.3,2.0,'limestone']])objects.push({...hardObject('gardenpot',x,y,w,0),h,height,furniture:{finish}});
 objects.push({...hardObject('firepit',67,141,2.5,0),h:2.5,height:1.2,furniture:{finish:'charcoal'}});
 // Representative flowering proxies only; no verified species inventory.
 for(const [species,x,y,w,height,angle] of [['tz-malvaviscus-arboreus-var-drummondii',104,150,3,3.4,40],['tz-malvaviscus-arboreus-var-drummondii',104,143,3.2,3.5,100],['tz-ageratina-havanensis',100,113,3.6,3,40],['tz-ageratina-havanensis',55,121,3.5,2.5,110]]){if(plantById(species)?.id!==species)throw Error('Missing flowering proxy '+species);add({type:'plant',species,x,y,w,h:w,height,angle});}
 // Representative understory structure, not a verified individual species inventory.
 for(const [x,y,w,h,height,angle] of [[98,115,4,3,2.2,20],[94,117,3.5,3,2.4,70],[53,120,3,2.5,2.8,12],[59,124,3,2.3,2.1,58]])objects.push({...hardObject('dormantstems',x,y,w,angle),h,height,ecoObject:{density:24,seedheads:true}});
 // Photo-derived visual masses only: no implied taxonomic identification or exact stem count.
 // Short discontinuous vine patches keep the two gate openings and utility access clear.
 for(const [x,y,w,h,height,angle,density] of [[104.9,145,4.5,.8,3.1,90,26],[105.0,136,5.8,.8,3.7,90,34],[104.9,112,4.1,.9,2.6,90,19],[83.0,91,5.5,.8,3.4,0,32],[47,117,5.2,.9,2.8,90,24]])objects.push({...hardObject('vinepatch',x,y,w,angle),h,height,ecoObject:{density}});
 // Arching green/tan bunches in the beds, distinct from the dry upright stems already modeled.
 for(const [x,y,w,h,height,angle,density] of [[88,114,2.5,2.2,1.8,18,30],[91,120,3.2,2.5,2.6,45,38],[55,111,2.8,2.4,2.2,65,34],[60,123,2.4,1.9,1.7,12,27],[51,135,2.2,1.8,1.9,30,28],[97.7,100,2.7,2.0,2.1,95,32]])objects.push({...hardObject('grassclump',x,y,w,angle),h,height,ecoObject:{density}});
 // Approximate review stations derived from the existing photo-walk layout, not calibrated cameras.
 const stations=[
  ['back-entry','01 · House-side gate looking into backyard',104,163,103.5,148,5.5,0],
  ['back-deck','02 · Deck looking across backyard',77,150,77,106,9.5,-.10],
  ['back-fence','03 · Fence corridor toward rear gate',103,129,93,90,5.5,0],
  ['back-exit','04 · Rear trellis looking toward house',93,85,75,153,5.5,0],
  ['back-corner','05 · Opposite corner looking across yard',49,94,89,132,5.5,0],
  ['back-utility','06 · Utility side looking toward deck',68,145,53,153,5.5,-.08],
  ['back-oak','07 · Central clearing toward main oak',76,130,98,109,5.5,.06],
  // Review the user-confirmed house-side route without inventing unobserved geometry.
  ['side-from-gate','08 · Side trail toward front yard',104,161,104,188,5.5,-.06],
  ['side-toward-gate','09 · Side trail looking back to gate',104,178,103.5,158,5.5,0],
  ['side-front-corner','10 · Front corner toward house-side trail',104,192,104,165,5.5,-.04],
  ['side-woodland-review','11 · Separate woodland trail — junction unverified',112,165,119,160,5.5,0],
  ['front-landing','12 · Front landing looking toward road',75,192,63,275,9.5,-.08],
  ['front-drive','13 · Driveway looking toward house',43,279,69,195,5.5,0],
  ['front-oak','14 · Front oak and sitting area',92,220,103,230,5.5,0],
  ['front-meadow','15 · Meadow looking toward house',106,268,78,192,5.5,0]
 ];
 const views=stations.map(([id,name,x,y,tx,ty,eye,pitch])=>({id,name,mode:'walk',camera:{az:0,el:.6,dist:95,target:[0,0,0],walk:{x,y,yaw:Math.atan2(tx-x,y-ty),pitch,height:eye,step:1.25}},lighting:{style:'day',az:150,alt:48,exposure:1,shadows:true,look:'natural',ao:true},month:-1,detail:'standard',prototypes:false}));
 // Generalized conceptual grade, not a surveyed elevation surface. Local back-left high, front-right low.
 return {version:1,width,depth,grade:{x:-.8,y:-2},planBearing:135,boundary:[[0,0],[width,0],[width,depth],[0,depth]],objects,views};
}
g.StudioAcreageExample={build:buildStarter,buildGarden:build};})(globalThis);
