/* MIT — original, fictional quarter-acre subdivision example. All coordinates in feet. */
(function(g){'use strict';
function build({uid,plantById,hardObject}){
 const width=240,depth=324,objects=[],boundary=[[80,162],[160,162],[160,298],[80,298]];
 const add=o=>{const v={id:uid(),...o};objects.push(v);return v;};
 const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
 const bed=(points,material,extra={})=>add({type:'bed',points,material,...extra});
 const surface=(x,y,w,h,material,extra={})=>bed(rect(x,y,w,h),material,extra);
 const hard=(kind,x,y,w,h,height,angle=0,extra={})=>{const o={...hardObject(kind,x,y,w,angle),h,height,...extra};objects.push(o);return o;};
 const house=(x,y,w,h,height,extra={})=>add({type:'house',x,y,w,h,height,architecture:{roof:'gable',ridge:'x',front:'south',finish:'siding',roofFinish:'charcoal',pitch:5,garage:true,porch:true,windows:true,rearDoor:true,...extra}});
 const plant=(id,x,y,k=1)=>{const s=plantById(id);if(s?.id!==id)throw Error('Missing garden palette species '+id);return add({type:'plant',species:id,x,y,w:s.w*k,h:s.w*k,height:s.h*k,angle:(objects.length*137.508)%360});};
 const fence=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI,n=Math.ceil(len/8);for(let i=0;i<n;i++){const t=(i+.5)/n;hard('woodfence',a[0]+dx*t,a[1]+dy*t,len/n,.35,6,angle);}};
 const paving=(kind,piece)=>({...g.StudioPaving.defaults(kind),piece});
 const edge=()=>g.StudioEdging.defaults('fieldlimestone');
 // Six full-size 80 × 136 ft lots, back-to-back between two streets.
 // Main property is the middle lot of the south-facing row.
 const plotW=80,plotD=136,southY=162,northY=26;
 for(const y of [northY,southY])for(let x=0;x<width;x+=plotW)surface(x,y,plotW,plotD,y===southY&&x===160?'sod':'shortgrass');
 surface(0,0,width,20,'blackgravel',{walkway:true});
 surface(0,304,width,20,'blackgravel',{walkway:true});
 surface(0,20,width,5,'concrete',{walkway:true,paving:paving('scoredconcrete',5)});
 surface(0,298,width,5,'concrete',{walkway:true,paving:paving('scoredconcrete',5)});
 surface(0,25,width,1,'shortgrass');surface(0,303,width,1,'shortgrass');
 // Modest neighboring homes: similar setbacks and lot sizes, different plans and finishes.
 // Local coordinates always put the front at y=136; the north row is mirrored.
 const lots=[
  {x:0,y:southY,north:false,w:52,h:44,homeX:14,homeY:59,finish:'limestone',roof:'crossgable',roofFinish:'charcoal',garageSide:'right',patio:false,backTree:false},
  {x:160,y:southY,north:false,w:52,h:44,homeX:14,homeY:59,finish:'limestone',roof:'crossgable',roofFinish:'charcoal',garageSide:'right',patio:false,backTree:false,conventional:true},
  {x:0,y:northY,north:true,w:46,h:42,homeX:17,homeY:61,finish:'siding',roof:'gable',roofFinish:'brown',garageSide:'right',patio:false,backTree:true},
  {x:80,y:northY,north:true,w:54,h:44,homeX:13,homeY:59,finish:'brick',roof:'crossgable',roofFinish:'charcoal',garageSide:'right',patio:true,backTree:true},
  {x:160,y:northY,north:true,w:50,h:40,homeX:15,homeY:63,finish:'limestone',roof:'hip',roofFinish:'brown',garageSide:'left',patio:false,backTree:false}
 ];
 for(const [i,l] of lots.entries()){
  const X=x=>l.x+x,Y=y=>l.y+(l.north?plotD-y:y),RY=(y,h)=>Math.min(Y(y),Y(y+h));
  const pad=(x,y,w,h,material,extra={})=>surface(X(x),RY(y,h),w,h,material,extra);
  const front=l.homeY+l.h,driveX=l.garageSide==='left'?l.homeX:l.homeX+l.w-18;
  const gardenX=l.garageSide==='left'?l.homeX+24:l.homeX;
  const treeX=l.garageSide==='left'?62:18;
  house(X(l.homeX),RY(l.homeY,l.h),l.w,l.h,l.north?15+i%3:17,{finish:l.finish,roof:l.roof,roofFinish:l.roofFinish,front:l.north?'north':'south',porch:l.north?i%2===0:true,pitch:l.north?5:6});
  if(!l.north){pad(46,103,20,39,'concrete',{walkway:true,paving:paving('scoredconcrete',6)});pad(34,103,6,12,'concrete',{walkway:true});pad(40,111,6,4,'concrete',{walkway:true});}else pad(driveX,front,18,plotD+6-front,'concrete',{walkway:true,paving:paving('scoredconcrete',6)});
  if(l.north)pad(l.garageSide==='left'?driveX+18:driveX-7,front,7,4,'concrete',{walkway:true});
  if(l.conventional){
   // Same house and driveway, formal ornamental layout with generic installed turf.
   const border=g.StudioEdging.defaults('paverborder');
   const dark=(x,y,w,h)=>pad(x,y,w,h,'darkmulch',{edging:{...border}});
   dark(14,103,19,10);dark(40,103,6,7);dark(68,103,10,12);
   for(const x of [16.5,20,23.5,27,30.5])plant('orn-boxwood',X(x),Y(105.5),.82);
   for(const x of [16,19,22,25,28,31])plant('orn-rosemary',X(x),Y(111),.45);
   plant('orn-loropetalum',X(43),Y(106.5),.65);
   for(const y of [106,111])plant('orn-loropetalum',X(73),Y(y),.62);
   for(const x of [17,72]){pad(x-3,123-3,6,6,'darkmulch');plant('orn-crape',X(x),Y(123),.8);}
   dark(3,3,74,8);dark(3,13,7,42);dark(70,13,7,42);
   for(const x of [9,19,29,39,49,59,69])plant(x%20===9?'orn-loropetalum':'orn-boxwood',X(x),Y(7),x%20===9?.78:1.1);
   for(const y of [17,24,31,38,45,52])plant('orn-rosemary',X(6.5),Y(y),.8);
   for(const y of [17,24,31,38,45,52])plant('orn-boxwood',X(73.5),Y(y),1);
   for(const x of [16,64]){pad(x-3,18-3,6,6,'darkmulch');plant('orn-crape',X(x),Y(18),.85);}
   // Mondo edging on the north-facing rear foundation, in partial shade.
   dark(14,56,13,3);dark(55,56,11,3);
   for(const x of [15,17,19,21,23,25,56,58,60,62,64])plant('orn-mondo',X(x),Y(57.5),1);
   pad(29,45,27,14,'concrete',{walkway:true,paving:{...paving('largeslab',3),material:'gray'}});
   hard('table',X(42),Y(52),6,5,3);hard('patioumbrella',X(42),Y(52),8,8,8);
   hard('grill',X(53),Y(55),4,2,3.5);
  }else{
   pad(gardenX,front,19,6,'hardwoodmulch');
   for(let j=0;j<3;j++)plant(j===1?'p1':'p6',X(gardenX+3+j*6),Y(front+2.8),.85);
   const treeY=122;
   pad(treeX-3,treeY-3,6,6,'arboristchips');
   plant(i%2?'tz-diospyros-texana':'p8',X(treeX),Y(treeY),i%2?.65:.52);
   if(l.backTree)plant('tz-ungnadia-speciosa',X(22),Y(26),.85);
  }
  if(l.patio){
   pad(l.homeX+10,l.homeY-10,20,10,'concrete',{walkway:true});
   hard('table',X(l.homeX+20),Y(l.homeY-5),6,5,3,l.north?180:0);
  }
  if(i===3)hard('shed',X(67),Y(11),8,6,8);
  // Fence returns connect each house to the shared side fences, not across its front.
  fence([X(0),Y(102)],[X(l.homeX),Y(102)]);
  fence([X(l.homeX+l.w),Y(102)],[X(80),Y(102)]);
 }
 // Rear lines and side lines are shared once, never doubled.
 fence([0,southY],[80,southY]);fence([160,southY],[240,southY]);
 for(const x of [0,240])fence([x,southY],[x,southY+102]);
 for(const x of [0,80,160,240])fence([x,southY],[x,southY-102]);
 const centralStart=objects.length;
 // Central lot and 2,288-sq-ft home.
 house(62,105,52,44,17,{roof:'crossgable',finish:'limestone',roofFinish:'charcoal',pitch:6});
 surface(94,149,20,39,'concrete',{walkway:true,paving:paving('scoredconcrete',6)});
 surface(82,149,6,12,'concrete',{walkway:true});
 surface(88,157,6,4,'concrete',{walkway:true});
 // Backyard patio, lawn, perimeter planting and gently bending arborist-chip walk.
 surface(77,91,27,14,'concrete',{walkway:true,paving:{...paving('largeslab',3),material:'buff'}});
 bed([[49,47],[127,47],[127,65],[119,70],[112,67],[103,63],[92,61],[79,63],[69,71],[61,84],[60,101],[49,105]],'hardwoodmulch',{smooth:false,edging:edge()});
 bed([[112,69],[127,69],[127,105],[117,105],[115,97],[117,87]],'hardwoodmulch',{smooth:true});
 bed([[103,91],[108,84],[113,76],[116,67],[116,59],[121,59],[121,68],[118,79],[112,89],[104,96]],'arboristchips',{walkway:true,smooth:true});
 surface(50,106,10,39,'horseherb');
 // Front foundation beds and one ornamental planting pocket.
 bed([[62,149],[81,149],[81,160],[74,161],[67,159],[61,156]],'hardwoodmulch',{smooth:true,edging:edge()});
 bed([[88,149],[94,149],[94,156],[88,156]],'hardwoodmulch',{edging:edge()});
 bed([[115,149],[127,149],[127,157],[122,160],[115,157]],'hardwoodmulch',{smooth:true,edging:edge()});
 const circle=(x,y,r)=>Array.from({length:16},(_,i)=>[x+r*Math.cos(i*Math.PI/8),y+r*Math.sin(i*Math.PI/8)]);
 bed(circle(65,169,4),'arboristchips');bed(circle(120,170,3.5),'arboristchips');
 // Privacy fences on rear and sides, returned to the home; no fence across front lawn.
 fence([48,46],[128,46]);fence([48,46],[48,148]);fence([128,46],[128,148]);fence([48,148],[62,148]);fence([114,148],[128,148]);
 // Simple furniture, raised planter and a walk-through arbor.
 hard('table',88,98,6,5,3);
 hard('patioumbrella',88,98,8,8,8);
 hard('grill',101,101,4,2,3.5,0);
 hard('gardenpot',79,93,1.8,1.8,2);
 hard('planter',123,86,6,3,2,90);
 hard('planter',123,95,6,3,2,90);
 hard('boxtrellis',118.5,59,5,3,6.25);
 hard('bench',102,58,5,2,3);
 hard('birdbath',69,72,2,2,3);
 hard('boulder',58,64,3,2.4,1.7,22);
 hard('boulder',74,157,2.8,2,1.4,45);
 hard('boulder',125,73,2.5,2,1.4,61);
 // Trees shown at a modest establishment size; editable mature sizes remain in the palette.
 plant('p8',65,169,.70);plant('tz-diospyros-texana',120,170,.65);
 plant('tz-ungnadia-speciosa',62,60,.85);plant('tz-eysenhardtia-texana',108,57,1);
 // Rear foundation groupings and native wildflowers.
 for(const [id,x,y] of [
 ['tz-callicarpa-americana',52,52],['tz-callicarpa-americana',58,51],['tz-malvaviscus-arboreus-var-drummondii',69,53],
 ['tz-malvaviscus-arboreus-var-drummondii',75,53],['p9',83,53],['p9',89,53],['tz-leucophyllum-frutescens',97,53],
 ['p1',64,67],['p1',68,66],['p1',72,64],['p1',78,58],['p1',95,59],['p1',124,54],
 ['p6',82,58],['p6',85,58],['p6',88,58],['p6',105,60],['p6',108,62],
 ['tz-salvia-farinacea',53,69],['tz-salvia-farinacea',55.5,72],['tz-salvia-farinacea',54,75],['tz-salvia-farinacea',100,59],['tz-salvia-farinacea',103,59],
 ['p0',53,82],['p0',55,85],['p0',53,88],['p0',55,92],['p0',53,96],
 ['tz-callicarpa-americana',54,101],['tz-melampodium-leucanthum',61,76],['tz-melampodium-leucanthum',59,79],
 ['tz-melampodium-leucanthum',124,76],['p9',124,103],['p6',120,102],['p1',124,67],
 ['p6',65,152],['p6',69,152],['p1',74,152],['p1',78,153],['tz-salvia-farinacea',64,156],['tz-salvia-farinacea',67,157],
 ['tz-melampodium-leucanthum',70,157],['tz-melampodium-leucanthum',78,157],['tz-melampodium-leucanthum',91,153],
 ['tz-leucophyllum-frutescens',120,152],['p6',124,153],['p0',117,156],['p0',121,157],['p0',125,156]
 ])plant(id,x,y);
 // Preserve the original central garden exactly in local feet; translate it into the larger block.
 for(const o of objects.slice(centralStart)){
  if(o.points)o.points=o.points.map(([x,y])=>[x+32,y+116]);
  else{o.x+=32;o.y+=116;}
 }
 const draftNotes=[['Builder basic',40],['Native landscape',120],['Conventional ornamentals',200]].map(([text,x])=>({id:uid(),kind:'note',a:[x,294],text}));
 return {version:1,width,depth,boundary,objects,draftNotes};
}
g.StudioGardenExample={build};
})(globalThis);
