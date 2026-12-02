/* MIT original fictional residential starters. Coordinates in feet. */
(function(g){'use strict';
function setup({uid,plantById,hardObject},width,lotDepth){
 const objects=[],depth=lotDepth+20,rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
 const add=o=>{const a={id:uid(),...o};objects.push(a);return a;};
 const bed=(p,material,extra={})=>add({type:'bed',points:p,material,...extra});
 const surface=(x,y,w,h,m,e={})=>bed(rect(x,y,w,h),m,e);
 const pave=(x,y,w,h,piece=4)=>surface(x,y,w,h,'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('scoredconcrete'),piece}});
 const hard=(kind,x,y,w,h,height,angle=0,extra={})=>{const o={...hardObject(kind,x,y,w,angle),h,height,...extra};objects.push(o);return o;};
 const house=(x,y,w,h,height,a={})=>add({type:'house',x,y,w,h,height,architecture:{roof:'gable',ridge:'x',front:'south',finish:'limestone',roofFinish:'charcoal',pitch:5,windows:true,garage:true,porch:true,rearDoor:true,...a}});
 const plant=(id,x,y,k=1,angle=0)=>{const s=plantById(id);if(s?.id!==id)throw Error('Missing starter species '+id);return add({type:'plant',species:id,x,y,w:s.w*k,h:s.w*k,height:s.h*k,angle});};
 const line=(kind,a,b,h,z)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),n=Math.ceil(l/8);for(let j=0;j<n;j++){const t=(j+.5)/n;hard(kind,a[0]+dx*t,a[1]+dy*t,l/n,h,z,Math.atan2(dy,dx)*180/Math.PI);}};
 const road=(driveX,driveW,urban=true)=>{surface(0,lotDepth+5,width,15,'blackgravel',{walkway:true});pave(driveX,lotDepth,driveW,5);if(urban){if(driveX>0)pave(0,lotDepth,driveX,5,5);if(driveX+driveW<width)pave(driveX+driveW,lotDepth,width-driveX-driveW,5,5);}else{surface(0,lotDepth,driveX,5,'tallgrass');surface(driveX+driveW,lotDepth,width-driveX-driveW,5,'tallgrass');}};
 const model=()=>({version:1,width,depth,boundary:rect(0,0,width,lotDepth),objects});
 return {objects,rect,add,bed,surface,pave,hard,house,plant,line,road,model};
}
function modern(deps){
 const {objects,surface,pave,hard,house,plant,line,road,model}=setup(deps,36,96);
 surface(0,0,36,96,'buffalograss');
 const edge={edging:g.StudioEdging.defaults('blacksteel')};
 const slab=(x,y,w,h)=>surface(x,y,w,h,'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('largeslab'),material:'gray',piece:2.5}});
 house(4,30,28,44,24,{finish:'siding',roof:'flat',pitch:0,porch:false});
 const drive=4+28*.26-5.5,entry=4+28*.71;
 pave(drive,74,11,22);pave(entry-2,74,4,22);pave(drive+11,80,entry-2-drive-11,4);road(drive,11);
 surface(1,76,4,17,'crushedlimestone',edge);surface(27,76,8,18,'crushedlimestone',edge);surface(17,85,4,9,'darkmulch',edge);
 for(const y of [78,82,86,90])plant('tz-hesperaloe-parviflora',3,y,.65);
 for(const y of [78.5,82.5,86.5,90.5])plant('tz-leucophyllum-frutescens',30,y,.65);
 for(const y of [78,81,84,87,90,93])plant('tz-stemodia-lanata',33.5,y,.65);
 for(const y of [86,88,90,92])plant('tz-melampodium-leucanthum',19,y,.6);
 slab(7,18,22,12);surface(12,8,16,10,'buffalograss',edge);
 surface(1,2,6,27,'darkmulch',edge);surface(29,2,6,27,'darkmulch',edge);
 surface(12,2,3,6,'crushedlimestone',edge);surface(21,2,8,6,'crushedlimestone',edge);slab(15,2,6,6);
 hard('modernfountain',18,4.8,5.5,2.8,2.8,180);
 for(const x of [13.5,24.5,27.4])plant('tz-hesperaloe-parviflora',x,5.2,.58);
 for(const x of [13.5,22.5,25,27.5])plant('tz-stemodia-lanata',x,7,.55);
 for(const y of [4,9,14,19,24])for(const x of [3,33])plant('tz-leucophyllum-frutescens',x,y,.60);
 for(const y of [4,7,10,13,16,19,22,25,28])for(const x of [5.9,30.1])plant('tz-muhlenbergia-reverchonii',x,y,.56);
 for(const y of [6.5,11.5,16.5,21.5,26.5])for(const x of [2.1,33.9])plant('tz-melampodium-leucanthum',x,y,.5);
 // A four-foot clear route from rear gate to the patio, away from the fountain.
 // Lawn remains usable; the path occupies only its left edge.
 slab(8,2,4,16);
 // A modern lounge in the left half, leaving an unobstructed rear-door approach.
 const furniture=(kind,x,y,w,d,z,angle=0)=>hard(kind,x,y,w,d,z,angle,{furniture:{finish:'charcoal',fabric:'cream',lit:false}});
 furniture('outdoorsofa',16,27.2,6.5,3,2.8,180);
 furniture('coffeetable',16,23.9,3.8,2,1.4);
 furniture('outdoorarmchair',10.2,22.8,2.8,2.8,2.8,270);
 furniture('outdoorarmchair',21.8,22.8,2.8,2.8,2.8,90);
 const canopy=hard('pergola',16,24,17,10,9.2);
 canopy.pergola=g.StudioPergola.normalize({pergola:{frame:'steel',cover:'wood',roof:'louvers',profile:'flat',posts:2,postSize:.32,overhang:.3,louverAngle:35,privacy:'none'}});
 // Matching architectural planters sit at either end of the water feature.
 hard('modernplanter',13.8,3.1,3.0,1.6,1.65);
 hard('modernplanter',24.3,3.1,3.0,1.6,1.65);
 // Freestanding screens are original placeable objects, not baked into the scene.
 line('slatscreen',[.5,.5],[8,.5],.45,6);line('slatscreen',[12,.5],[35.5,.5],.45,6);
 hard('woodgate',10,.5,4,4,6,0);
 line('slatscreen',[.5,.5],[.5,30],.45,6);line('slatscreen',[35.5,.5],[35.5,30],.45,6);
 const light=(x,y)=>{const s=g.StudioLandscapeLights.catalog.pathlight;hard('pathlight',x,y,s.w,s.h,s.height,0,{landscapeLight:{...g.StudioLandscapeLights.defaults('pathlight'),temperature:2700,finish:'bronze'}});};
 for(const y of [81,88,94])light(26.5,y);for(const x of [7.4,28.4])light(x,17.4);
 return model();
}
function country(deps){
 const {objects,rect,bed,surface,pave,hard,house,plant,line,road,model}=setup(deps,150,290);
 surface(0,0,150,290,'buffalograss');
 // A shared sinuous edge separates the meadow and the lower, reduced-mow apron.
 const meadowEdge=[[0,141],[16,146],[31,149],[48,139],[63,132],[78,137],[94,145],[111,151],[128,146],[150,139]];
 const lawnEdge=[[0,164],[16,167],[31,169],[48,160],[63,156],[78,159],[94,161],[111,164],[128,169],[150,163]];
 const meadowZone=[[0,0],[150,0],...meadowEdge.slice().reverse()];
 const transition=[...meadowEdge,...lawnEdge.slice().reverse()];
 bed(meadowZone,'grass',{groundHabitat:{coverage:'dense',mowing:'none'}});
 bed(transition,'grass',{groundHabitat:{coverage:'patchy',mowing:'reduced'}});
 const woods=[[[2,2],[45,2],[54,26],[47,53],[31,72],[2,65]],[[108,8],[148,4],[148,82],[122,75],[109,51]],[[2,88],[27,80],[45,104],[39,137],[2,148]]];
 for(const p of woods)bed(p,'leaflitter',{groundHabitat:{coverage:'patchy'}});
 house(43,180,64,48,18,{roof:'crossgable',pitch:6,roofFinish:'metal'});
 const drive=43+64*.26-10,entry=43+64*.71;
 pave(drive,228,20,62,6);pave(entry-2.5,228,5,24);pave(drive+20,244,entry-2.5-drive-20,5);road(drive,20,false);
 // Limestone patio and separate clear central route to the meadow loop.
 surface(59,166,44,14,'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('fitted'),piece:2.3}});
 surface(107,174,6,54,'crushedlimestone',{walkway:true});surface(103,170,10,6,'crushedlimestone',{walkway:true});
 const shade=hard('pergola',91,173,19,12,10);
 shade.pergola=g.StudioPergola.normalize({pergola:{frame:'cedar',cover:'wood',roof:'slats',posts:2,postSize:.55,overhang:.4,base:'limestone',braces:'both'}});
 const furniture=(kind,x,y,w,d,z,angle=0)=>hard(kind,x,y,w,d,z,angle,{furniture:{finish:'cedar',fabric:'sand',lit:false}});
 furniture('diningtable',91,173,6,3.5,2.5);
 for(const x of [89,93]){furniture('diningchair',x,169.5,1.9,2.1,3.1,0);furniture('diningchair',x,176.5,1.9,2.1,3.1,180);}
 furniture('adirondack',63,173,2.8,3.2,3.2,180);
 furniture('adirondack',70,173,2.8,3.2,3.2,180);
 furniture('coffeetable',66.5,173,3,2,1.3);
 const pathlight=(x,y)=>{const q=g.StudioLandscapeLights.catalog.pathlight;hard('pathlight',x,y,q.w,q.h,q.height,0,{landscapeLight:{...g.StudioLandscapeLights.defaults('pathlight'),temperature:2200,finish:'bronze',power:1,range:5}});};
 for(const [x,y] of [[entry-3.3,237],[entry-3.3,251],[60,165],[100,165]])pathlight(x,y);
 const edge={edging:g.StudioEdging.defaults('fieldlimestone')};
 const fronts=[[[14,236],[43,234],[47,240],[46,253],[33,261],[16,256]],[[96,232],[121,230],[135,240],[133,255],[119,264],[97,258]],[[24,271],[42,268],[46,274],[43,281],[23,282]],[[96,272],[126,269],[135,276],[130,283],[97,282]]];
 const surrounds=[[[14,167],[41,167],[41,178],[39,197],[23,205],[14,196]],[[116,163],[138,162],[144,182],[141,210],[117,215]],[[35,151],[57,151],[59,164],[44,166],[35,163]],[[102,150],[132,149],[139,158],[126,166],[103,165]],[[19,207],[37,203],[41,209],[41,230],[29,233],[17,226]],[[117,218],[132,215],[141,222],[140,229],[117,230]]];
 for(const p of [...fronts,...surrounds])bed(p,'hardwoodmulch',edge);
 const trail=[[78,166],[78,145],[72,123],[55,106],[54,81],[66,58],[79,39],[97,48],[105,77],[91,102],[89,129],[78,145]];
 for(let j=1;j<trail.length;j++){const a=trail[j-1],b=trail[j],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),u=dx/l*2.5,v=dy/l*2.5,nx=-dy/l*2.5,ny=dx/l*2.5;bed([[a[0]-u+nx,a[1]-v+ny],[b[0]+u+nx,b[1]+v+ny],[b[0]+u-nx,b[1]+v-ny],[a[0]-u-nx,a[1]-v-ny]],'arboristchips',{walkway:true});}
 surface(80,35,9,7,'arboristchips',{walkway:true});hard('bench',85.5,38,5,2,3);
 hard('hollowlog',21,49,7,2.5,1.5,18,{habitat:{decay:2,density:5}});hard('rockpile',125,97,5,4,1.4);
 hard('birdbath',49,159,2,2,3);hard('rainbarrel',57,177,2.5,2.5,3.5);hard('compostbin',128,145,4,4,3);
 const trees=[['p8',19,19,.82],['p8',39,38,.65],['tz-quercus-buckleyi',15,55,.6],['tz-ungnadia-speciosa',36,65,.8],['p8',130,24,.9],['tz-quercus-laceyi',136,55,.6],['tz-diospyros-texana',119,70,.85],['p8',18,108,.83],['tz-quercus-buckleyi',28,129,.66],['tz-ungnadia-speciosa',12,138,.85],['p8',29,228,.65],['p8',128,229,.65],['tz-diospyros-texana',29,274,.7],['tz-diospyros-texana',119,277,.7],['tz-ungnadia-speciosa',25,180,.7],['tz-eysenhardtia-texana',131,185,1]];
 for(const [id,x,y,k] of trees)plant(id,x,y,k,(x*13+y*7)%360);
 const inside=(x,y,p)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
 let seed=82671;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const treeSet=new Set(trees.map(a=>a[0])),walk=objects.filter(o=>o.walkway&&o.points),fixtures=objects.filter(o=>o.type==='hard'),home=objects.find(o=>o.type==='house'),placed=objects.filter(o=>o.type==='plant');
 function put(id,x,y,k,p){
  const s=deps.plantById(id),r=s.w*k/2,probes=[[x,y],...Array.from({length:8},(_,j)=>[x+r*Math.cos(j*Math.PI/4),y+r*Math.sin(j*Math.PI/4)])];
  if(!probes.every(([a,b])=>inside(a,b,p))||probes.some(([a,b])=>walk.some(o=>inside(a,b,o.points))||(a>home.x&&a<home.x+home.w&&b>home.y&&b<home.y+home.h)))return false;
  if(fixtures.some(o=>Math.abs(x-o.x)<o.w/2+r&&Math.abs(y-o.y)<o.h/2+r))return false;
  if(placed.some(o=>Math.hypot(x-o.x,y-o.y)<.86*(r+(treeSet.has(o.species)?1.5:o.w/2))))return false;
  placed.push(plant(id,x,y,k,Math.round(rand()*360)));return true;
 }
 for(const [i,p] of [...fronts,...surrounds].entries()){
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);
  for(let j=0;j<45;j++){let x=a+rand()*(b-a),y=c+rand()*(d-c);if(y<c+(d-c)*.4)put(['tz-leucophyllum-frutescens','p9','tz-callicarpa-americana'][(i+j)%3],x,y,.8,p);}
  // Coherent sweeps rather than a repeating checkerboard; shade pockets beneath oaks.
  const ids=['p6','p1','tz-salvia-farinacea','tz-melampodium-leucanthum','p4'];
  const drifts=Array.from({length:5},(_,j)=>[a+(b-a)*(.12+.76*j/4),c+(d-c)*(.25+.5*((j+i)%2)),ids[(j+i)%ids.length]]);
  for(let j=0;j<135;j++){const x=a+rand()*(b-a),y=c+rand()*(d-c);
   const shady=trees.some(([id,tx,ty,k])=>id==='p8'&&Math.hypot(x-tx,y-ty)<deps.plantById(id).w*k*.37);
   const best=drifts.reduce((m,v)=>Math.hypot(x-v[0],y-v[1])<Math.hypot(x-m[0],y-m[1])?v:m);
   const id=shady?['tz-malvaviscus-arboreus-var-drummondii','tz-chasmanthium-latifolium','p4'][Math.floor(x/5)%3]:best[2];put(id,x,y,.8,p);}

 }
 const meadow=meadowZone,groups=[[48,21],[66,17],[90,22],[96,64],[47,75],[73,94],[111,115],[53,136],[101,141],[72,72],[35,93],[122,125]],ids=['p0','p1','p2','tz-salvia-farinacea','tz-ratibida-columnifera','tz-gaillardia-pulchella'];
 for(const [i,[cx,cy]] of groups.entries())for(let j=0;j<30;j++){const a=rand()*Math.PI*2,r=Math.sqrt(rand())*9,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(woods.some(p=>inside(x,y,p)))continue;put(ids[i%ids.length],x,y,.75+rand()*.2,meadow);}
 // Sparse irregular ribbons of shorter grasses and flowering perennials bridge the mow line.
 const apronGroups=[[48,149,'p2'],[62,145,'tz-salvia-farinacea'],[91,153,'p2'],[111,158,'tz-ratibida-columnifera'],[138,154,'p0']];
 for(const [cx,cy,id] of apronGroups)for(let j=0;j<22;j++){const ang=rand()*Math.PI*2,r=Math.sqrt(rand()),x=cx+Math.cos(ang)*r*7,y=cy+Math.sin(ang)*r*4;if(woods.some(p=>inside(x,y,p)))continue;put(id,x,y,.72+rand()*.13,transition);}
 for(const p of woods){const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);for(let j=0;j<60;j++){const x=Math.min(...xs)+rand()*(Math.max(...xs)-Math.min(...xs)),y=Math.min(...ys)+rand()*(Math.max(...ys)-Math.min(...ys));put(['tz-callicarpa-americana','tz-malvaviscus-arboreus-var-drummondii','tz-chasmanthium-latifolium'][Math.floor(j/20)],x,y,.8,p);}}
 line('ranchwire',[1,289],[drive-1,289],.65,4);line('ranchwire',[drive+21,289],[149,289],.65,4);
 return model();
}
// Workshop-inspired 100 sq ft starter, not a mature-spacing prescription.
function monarch(deps){
 const {bed,surface,hard,plant,model}=setup(deps,20,20);
 // Unlike the residential examples, there is no road or house.
 surface(0,0,20,20,'buffalograss');
 const plot=[[5,5],[15,5],[15,15],[5,15]];
 bed(plot,'arboristchips',{edging:g.StudioEdging.defaults('fieldlimestone')});
 // North/back anchor plants, mid-height nectar and host plants, low front edge.
 // 40 establishment-size plants; groundcover intentionally spreads and mature
 // shrub/perennial spacing needs review and thinning as the planting develops.
 const F='p4',S='p2',L='p0',R='p3',W='tz-ageratina-havanensis',A='tz-symphyotrichum-oblongifolium',
       G='tz-asclepias-viridis',B='tz-asclepias-tuberosa';
 const rows=[[W,L,L,L,L,W],[L,A,G,S,B,A,L],[S,G,R,B,R,G,S],[S,B,R,G,R,B,S],[A,R,G,S,B,R,A],[F,F,F,F,F,F]];
 const scale={[F]:.50,[S]:.80,[L]:.80,[R]:.80,[W]:.43,[A]:.50,[G]:.80,[B]:.80};
 for(const [j,row] of rows.entries())for(const [i,id] of row.entries()){
  const x=5.9+8.2*i/(row.length-1),y=5.9+8.2*j/(rows.length-1);
  plant(id,x,y,scale[id],(i*47+j*71)%360);
 }
 // Generic editable interpretive sign, no implied registration or logo.
 hard('gardensign',13.8,16.4,2,.6,2.7,0);
 const m=model();m.depth=20;return m;
}
g.StudioPropertyExamples=Object.freeze({modern,country,monarch});
})(globalThis);
