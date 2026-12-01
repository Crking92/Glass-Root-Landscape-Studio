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
 // The building renderer positions garage at -0.24 × facade span and entry at +0.21.
 // Keep the drive centered on the garage, with a separate walk to the porch.
 const frontAccess=(pad,homeX,homeW,front)=>{
  const garage=homeX+homeW*.26,entry=homeX+homeW*.71,driveW=20,walkW=5,driveX=garage-driveW/2,walkX=entry-walkW/2;
  pad(driveX,front,driveW,142-front,'concrete',{walkway:true,paving:paving('scoredconcrete',6)});
  pad(walkX,front,walkW,16,'concrete',{walkway:true,paving:paving('scoredconcrete',4)});
  pad(driveX+driveW,front+12,walkX-driveX-driveW,4,'concrete',{walkway:true,paving:paving('scoredconcrete',4)});
  return {garage,entry,driveX,driveW,walkX,walkW};
 };
 // Reuse the approved builder utility layout and porch cover across comparison homes.
 const rearCover=(X,Y)=>{
   const cover=hard('pavilion',X(40),Y(54),12,10,9.5);
   cover.pavilion=g.StudioPavilion.normalize({...cover,pavilion:{roof:'shed',frame:'white',roofFinish:'charcoal',roofMaterial:'smooth',floor:'none',pitch:.12,overhang:.25,columns:2,postSize:.35,beamSize:.35,base:'none',truss:'open',braces:false}});
 };
 const serviceSide=(X,Y,pad,l)=>{
   // Garage-side service corridor, outside the rear privacy enclosure.
   pad(7.5,70,4,4,'concrete',{walkway:true,paving:paving('scoredconcrete',4)});
   hard('acunit',X(9.5),Y(72),2.8,2.8,2.9);
   hard('utilitycontrol',X(13),Y(82),1.15,.7,3,90);
   hard('hosebib',X(66.5),Y(73),.65,.65,1.8,90);
   // Bins sit along the side wall, screened from the street. A four-foot
   // paved aisle passes around the screen and foundation bed to the driveway.
   const driveLeft=l.homeX+l.w*.26-10,utilityPaving={walkway:true,paving:paving('scoredconcrete',4)};
   pad(5,84,8.5,9,'concrete',utilityPaving);
   pad(1,84,4,26,'concrete',utilityPaving);
   pad(1,110,driveLeft-1,4,'concrete',utilityPaving);
   hard('trashcart',X(11),Y(86.5),2.2,2.6,3.7,90);
   hard('recyclingcart',X(11),Y(90.5),2.2,2.6,3.7,90);
   hard('woodfence',X(9.75),Y(96),8.5,.35,4.5,0);
 };
 // Six full-size 80 × 136 ft lots, back-to-back between two streets.
 // Main property is the middle lot of the south-facing row.
 const plotW=80,plotD=136,southY=162,northY=26;
 for(const y of [northY,southY])for(let x=0;x<width;x+=plotW)surface(x,y,plotW,plotD,y===southY&&(x===0||x===160)?'sod':'shortgrass');
 surface(0,0,width,20,'blackgravel',{walkway:true});
 surface(0,304,width,20,'blackgravel',{walkway:true});

 // Modest neighboring homes: similar setbacks and lot sizes, different plans and finishes.
 // Local coordinates always put the front at y=136; the north row is mirrored.
 const lots=[
  {x:0,y:southY,north:false,w:52,h:44,homeX:14,homeY:59,finish:'limestone',roof:'crossgable',roofFinish:'charcoal',patio:false,backTree:false},
  {x:160,y:southY,north:false,w:52,h:44,homeX:14,homeY:59,finish:'limestone',roof:'crossgable',roofFinish:'charcoal',patio:false,backTree:false,conventional:true},
  {x:0,y:northY,north:true,w:46,h:42,homeX:17,homeY:61,finish:'siding',roof:'gable',roofFinish:'brown',patio:false,backTree:true},
  {x:80,y:northY,north:true,w:54,h:44,homeX:13,homeY:59,finish:'brick',roof:'crossgable',roofFinish:'charcoal',patio:true,backTree:true},
  {x:160,y:northY,north:true,w:50,h:40,homeX:15,homeY:63,finish:'limestone',roof:'hip',roofFinish:'brown',patio:false,backTree:false}
 ];
 // Break sidewalk and verge at the driveway aprons so no paving is doubled in 3D.
 for(const north of [true,false]){
  const row=lots.filter(l=>l.north===north);
  if(!north)row.push({x:80,homeX:14,w:52});
  const cuts=row.map(l=>l.x+l.homeX+l.w*.26-10).sort((a,b)=>a-b);
  let left=0;for(const right of [...cuts,width]){
   if(right>left){surface(left,north?20:298,right-left,5,'concrete',{walkway:true,paving:paving('scoredconcrete',5)});surface(left,north?25:303,right-left,1,'shortgrass');}
   left=right+20;
  }
 }
 for(const [i,l] of lots.entries()){
  const X=x=>l.x+x,Y=y=>l.y+(l.north?plotD-y:y),RY=(y,h)=>Math.min(Y(y),Y(y+h));
  const pad=(x,y,w,h,material,extra={})=>surface(X(x),RY(y,h),w,h,material,extra);
  const front=l.homeY+l.h;
  const treeX=72;
  house(X(l.homeX),RY(l.homeY,l.h),l.w,l.h,l.north?15+i%3:17,{finish:l.finish,roof:l.roof,roofFinish:l.roofFinish,front:l.north?'north':'south',porch:l.north?i%2===0:true,pitch:l.north?5:6});
  frontAccess(pad,l.homeX,l.w,front);
  if(l.conventional){
   // A conventional ornamental upgrade of the same production-builder property.
   // Keep practical infrastructure and lawn, concentrate planting near house and rear fence.
   const border=g.StudioEdging.defaults('paverborder');
   const dark=(x,y,w,h)=>pad(x,y,w,h,'darkmulch',{edging:{...border}});
   const darkShape=points=>bed(points.map(([x,y])=>[X(x),Y(y)]),'darkmulch',{edging:{...border}});
   serviceSide(X,Y,pad,l);
   darkShape([[6,98],[14,98],[14,103],[16,103],[16,109],[6,109]]);
   for(const [x,y] of [[11,100],[11,105],[14,106.5]])plant('orn-boxwood',X(x),Y(y),.6);
   for(const y of [101,106])plant('orn-rosemary',X(7.5),Y(y),.5);
   darkShape([[66,94],[71,94],[71,118],[60,118],[60,103],[66,103]]);
   plant('orn-loropetalum',X(68.5),Y(97),.40);
   plant('orn-loropetalum',X(64),Y(106),.60);
   plant('orn-loropetalum',X(68),Y(113),.60);
   for(const [x,y] of [[61.8,111],[64.5,114]])plant('orn-boxwood',X(x),Y(y),.65);
   for(const x of [61,63,65,67])plant('orn-rosemary',X(x),Y(117),.38);
   const ring=(x,y,r)=>bed(Array.from({length:16},(_,j)=>[X(x+r*Math.cos(j*Math.PI/8)),Y(y+r*Math.sin(j*Math.PI/8))]),'darkmulch',{edging:{...border}});
   for(const x of [9,69]){ring(x,126,3.5);plant('orn-crape',X(x),Y(126),.65);}
   // Layered rear perimeter beds; an open central lawn and a clear gate approach remain.
   dark(3,3,74,8);dark(3,13,9,42);dark(68,13,9,30);
   for(const x of [9,19,29,39,49,59,69])plant(x%20===9?'orn-loropetalum':'orn-boxwood',X(x),Y(7),x%20===9?.78:1.1);
   for(const y of [17,24,31,38,45,52])plant('orn-rosemary',X(7),Y(y),.8);
   for(const y of [15,20,25,30,35,40])plant('orn-boxwood',X(73),Y(y),1);
   for(const x of [22,58]){ring(x,23,4);plant('orn-crape',X(x),Y(23),.8);}
   // Formal focal point on the covered porch axis, framed by clipped boxwoods.
   bed(Array.from({length:32},(_,j)=>[X(40+4*Math.cos(j*Math.PI/16)),Y(23+4*Math.sin(j*Math.PI/16))]),'concrete',{walkway:true,paving:{...paving('largeslab',2),material:'buff'},edging:{...border}});
   hard('caststonefountain',X(40),Y(23),4,4,4.5);
   for(const x of [34,46]){ring(x,23,1.5);plant('orn-boxwood',X(x),Y(23),.60);}
   // A lower silver groundcover and flowering layer in sunny ornamental beds.
   for(const [x,y] of [[7.2,108],[69.7,116.6],[14,9.5],[24,9.5],[34,9.5],[44,9.5],[54,9.5],[64,9.5]])plant('tz-stemodia-lanata',X(x),Y(y),.6);
   for(const [x,y] of [[10.5,20.5],[10.5,34.5],[10.5,48.5],[70,17.5],[70,27.5],[70,37.5]])plant('tz-melampodium-leucanthum',X(x),Y(y),.65);
   // Shade-tolerant foundation edging beside the patio, not across rear door.
   dark(14,55,13,4);dark(57,55,9,4);
   for(const x of [15,17,19,21,23,25,58,59.7,61.4,63.1,64.8])plant('orn-mondo',X(x),Y(57),1);
   pad(29,45,27,14,'concrete',{walkway:true,paving:{...paving('largeslab',3),material:'gray'}});
   rearCover(X,Y);
   hard('table',X(40),Y(53),6,5,3);
   hard('grill',X(52),Y(48),4,2,3.5);
   hard('tropicalpot',X(31),Y(56.8),3.4,3.4,4.5,15);
   hard('tropicalpot',X(54),Y(56.8),3.4,3.4,4.5,205);
   // Continuous four-foot paved side walk, through the gate to the patio.
   const sidePaving={walkway:true,paving:{...paving('largeslab',3),material:'gray'}};
   pad(73,45,4,58,'concrete',sidePaving);
   pad(56,45,17,4,'concrete',sidePaving);

  }else if(!l.north){
   // Production-builder starter: small foundation beds and newly installed trees, not a designer garden.
   // Both L-shaped beds hug the building and stay clear of the garage and entry porch.
   bed([[8,98],[14,98],[14,103],[16,103],[16,109],[8,109]].map(([x,y])=>[X(x),Y(y)]),'hardwoodmulch');
   bed([[66,94],[72,94],[72,109],[60,109],[60,103],[66,103]].map(([x,y])=>[X(x),Y(y)]),'hardwoodmulch');
   for(const [x,y] of [[11,99],[11,106],[63,106],[69,106],[69,99]])plant('orn-boxwood',X(x),Y(y),.5);
   // Small individual mulch collars, not detached ornamental flower beds.
   for(const [id,x,y,spread,height] of [['p8',8,124,6,10],['tz-ulmus-crassifolia',69,124,5.5,12],['tz-ulmus-crassifolia',24,25,5.5,12]]){
    bed(Array.from({length:12},(_,j)=>[X(x+2*Math.cos(j*Math.PI/6)),Y(y+2*Math.sin(j*Math.PI/6))]),'hardwoodmulch');
    const t=plant(id,X(x),Y(y));t.w=t.h=spread;t.height=height;
    hard('treestakes',X(x),Y(y),3.4,.45,5,12);
   }
   // Basic covered rear porch, centered on the renderer's rear door.
   pad(34,49,12,10,'concrete',{walkway:true,paving:paving('scoredconcrete',5)});
   rearCover(X,Y);
   serviceSide(X,Y,pad,l);
  }else{
   pad(3,front+1,11,14,'hardwoodmulch');
   for(let j=0;j<3;j++)plant(j===1?'p1':'p6',X(8),Y(front+3+j*4),.85);
   const treeY=126;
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
  if(!l.north){
   // Rear enclosure begins six feet forward of the back wall, not at the front.
   fence([X(0),Y(65)],[X(l.homeX),Y(65)]);
   fence([X(66),Y(65)],[X(73),Y(65)]);fence([X(77),Y(65)],[X(80),Y(65)]);
   hard('woodgate',X(75),Y(63.18),4,4,6);
  }else{
   fence([X(0),Y(102)],[X(l.homeX),Y(102)]);
   fence([X(l.homeX+l.w),Y(102)],[X(80),Y(102)]);
  }
 }
 // Rear lines and side lines are shared once, never doubled.
 fence([0,southY],[80,southY]);fence([160,southY],[240,southY]);
 fence([0,southY],[0,southY+65]);fence([240,southY],[240,southY+65]);
 for(const x of [0,80,160,240])fence([x,southY],[x,southY-102]);
 const centralStart=objects.length;
 // Central lot and 2,288-sq-ft home.
 house(62,105,52,44,17,{roof:'crossgable',finish:'limestone',roofFinish:'charcoal',pitch:6});
 frontAccess((x,y,w,h,material,extra)=>surface(x+48,y+46,w,h,material,extra),14,52,103);
 // Backyard patio, lawn, perimeter planting and gently bending arborist-chip walk.
 surface(77,91,27,14,'concrete',{walkway:true,paving:{...paving('largeslab',3),material:'buff'}});
 bed([[49,47],[127,47],[127,65],[119,70],[112,67],[103,63],[92,61],[79,63],[69,71],[61,84],[60,101],[49,105]],'hardwoodmulch',{smooth:false,edging:edge()});
 bed([[112,69],[127,69],[127,105],[117,105],[115,97],[117,87]],'hardwoodmulch',{smooth:true});
 bed([[103,91],[108,84],[113,76],[116,67],[116,59],[121,59],[121,68],[118,79],[112,89],[104,96]],'arboristchips',{walkway:true,smooth:true});
 surface(50,106,10,39,'horseherb');
 // Front foundation beds and one ornamental planting pocket.
 bed([[50,150],[63,150],[63,164],[59,166],[52,165],[50,160]],'hardwoodmulch',{smooth:true,edging:edge()});
 bed([[110,150],[126,150],[126,163],[122,165],[112,164],[110,160]],'hardwoodmulch',{smooth:true,edging:edge()});
 const circle=(x,y,r)=>Array.from({length:16},(_,i)=>[x+r*Math.cos(i*Math.PI/8),y+r*Math.sin(i*Math.PI/8)]);
 bed(circle(56,174,4),'arboristchips');bed(circle(120,174,3.5),'arboristchips');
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
 hard('boulder',56.5,158,2.8,2,1.4,45);
 hard('boulder',125,73,2.5,2,1.4,61);
 // Trees shown at a modest establishment size; editable mature sizes remain in the palette.
 plant('p8',56,174,.70);plant('tz-diospyros-texana',120,174,.65);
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
 ['p6',53,153],['p6',59,153],['p1',53,157],['p1',60,158],['tz-salvia-farinacea',53,161],['tz-salvia-farinacea',60,162],
 ['tz-melampodium-leucanthum',56,163],['tz-melampodium-leucanthum',62,160],['tz-melampodium-leucanthum',112.5,160],
 ['tz-leucophyllum-frutescens',121,153],['p6',115,154],['p0',116,159],['p0',121,160],['p0',124,159]
 ])plant(id,x,y);
 // Preserve the original central garden exactly in local feet; translate it into the larger block.
 for(const o of objects.slice(centralStart)){
  if(o.points)o.points=o.points.map(([x,y])=>[x+32,y+116]);
  else{o.x+=32;o.y+=116;}
 }
 // Append traditional finishing details after all original placements so their seeded
 // orientations, and every other example's original object geometry, stay unchanged.
 {
   const X=x=>160+x,Y=y=>162+y;
   for(const x of [14,24,34,44,54,64])plant('tz-gaillardia-pulchella',X(x),Y(4.5),.8);
   for(const y of [14.5,27.5,41.5])plant('tz-calylophus-berlandieri',X(10.5),Y(y),.8);
   const light=(kind,x,y,angle=0,extra={})=>{
    const s=g.StudioLandscapeLights.catalog[kind];
    return hard(kind,X(x),Y(y),s.w,s.h,s.height,angle,{landscapeLight:{...g.StudioLandscapeLights.defaults(kind),finish:'bronze',temperature:2700,power:1,...extra}});
   };
   for(const y of [50,59,70,83,100])light('pathlight',72.4,y);
   for(const y of [106,116])light('pathlight',54.2,y);
   light('uplight',37,23,0,{tilt:40,range:8,beam:45});
   light('uplight',43,23,180,{tilt:40,range:8,beam:45});
   for(const x of [22,58])light('uplight',x,26.2,270,{tilt:65,range:12,beam:45});
   // Small seating pad on the fountain axis; the main lawn remains open.
   surface(X(37),Y(14),6,3,'concrete',{walkway:true,paving:{...paving('largeslab',2),material:'buff'}});
   hard('bench',X(40),Y(15.5),5,2,3);
 }
 // Ecology starter pass: match the other homes' practical service and gate layout.
 // Apply after the original placements so other examples retain their seeded appearance.
 {
  const X=x=>80+x,Y=y=>162+y,pad=(x,y,w,h,material,extra={})=>surface(X(x),Y(y),w,h,material,extra);
  const same=(o,x,y)=>Math.abs(o.x-X(x))<1e-6&&Math.abs(o.y-Y(y))<1e-6;
  const oldCentral=objects.slice(centralStart);
  const move=(type,x,y,nx,ny)=>{const o=oldCentral.find(o=>o.type===type&&same(o,x,y));if(!o)throw Error('Missing ecology placement '+x+','+y);o.x=X(nx);o.y=Y(ny);};
  // Shift the fence returns to the same backyard line as the other lots.
  for(let i=objects.length-1;i>=centralStart;i--){
   const o=objects[i];if(o.kind!=='woodfence')continue;
   if(Math.abs(o.y-Y(102))<1e-6&&o.angle===0&&o.x>X(0)&&o.x<X(80)){objects.splice(i,1);continue;}
   if(o.angle===90&&(Math.abs(o.x-X(0))<1e-6||Math.abs(o.x-X(80))<1e-6)&&o.y>=Y(0)&&o.y<=Y(102)){
    const lo=o.y-o.w/2,hi=Math.min(o.y+o.w/2,Y(65));
    if(hi-lo<=1e-6)objects.splice(i,1);else if(o.y+o.w/2>Y(65)){o.y=(lo+hi)/2;o.w=hi-lo;}
   }
  }
  fence([X(0),Y(65)],[X(14),Y(65)]);
  fence([X(66),Y(65)],[X(73),Y(65)]);fence([X(77),Y(65)],[X(80),Y(65)]);
  hard('woodgate',X(75),Y(63.18),4,4,6);
  serviceSide(X,Y,pad,{homeX:14,w:52});
  // Retain the horseherb as two pockets outside the paved service corridor.
  const horse=oldCentral.find(o=>o.material==='horseherb');
  horse.points=rect(X(2),Y(60),10,9);
  pad(5,76,6.5,7,'horseherb');
  const left=oldCentral.find(o=>o.type==='bed'&&o.material==='hardwoodmulch'&&o.points[0][0]===X(2)&&o.points[0][1]===Y(104));
  left.points=[[6,98],[14,98],[14,103],[16,103],[16,109],[6,109]].map(([x,y])=>[X(x),Y(y)]);
  left.smooth=false;
  pad(5,116,10,7,'hardwoodmulch',{edging:edge()});
  for(const [x,y,nx,ny] of [[5,107,8,100],[11,107,12,106.5],[5,111,8,105],[12,112,11,102],[5,115,6.5,118],[12,116,12,117.5],[8,117,9.5,120],[14,114,13.5,120]])move('plant',x,y,nx,ny);
  // A four-foot side route meets the existing patio; retain both raised beds.
  const right=oldCentral.find(o=>o.type==='bed'&&o.material==='hardwoodmulch'&&o.points[0][0]===X(64)&&o.points[0][1]===Y(23));
  right.points=[[64,23],[79,23],[79,44],[72.5,44],[72.5,51],[67,51],[69,41]].map(([x,y])=>[X(x),Y(y)]);right.smooth=false;
  pad(64,55,8.5,4,'hardwoodmulch',{edging:edge()});
  move('plant',76,57,70.5,57);move('plant',72,56,66.5,57);
  move('hard',75,40,68.5,33);move('hard',75,49,68.5,42);
  const walk={walkway:true,paving:{...paving('largeslab',3),material:'buff'}};
  pad(73,45,4,58,'concrete',walk);pad(56,51,17,4,'concrete',walk);
 }
 // Ecology planting pass: living ground plane and layered, closely spaced planting.
 {
  const X=x=>80+x,Y=y=>162+y;
  // Replace the single generic lawn background with adjacent, non-overlapping native
  // cover zones. Keep a nine-foot neat strip immediately behind the public sidewalk.
  const lawn=objects.findIndex(o=>o.material==='shortgrass'&&o.points?.[0][0]===80&&o.points[0][1]===162&&o.points[2][0]===160&&o.points[2][1]===298);
  if(lawn<0)throw Error('Missing ecology lawn');
  const original=objects[lawn];
  objects.splice(lawn,1,...[[0,0,23,65,'horseherb'],[23,0,39,65,'buffalograss'],[62,0,18,65,'frogfruit'],[0,65,80,62,'frogfruit'],[0,127,80,9,'shortgrass']].map(([x,y,w,h,material],i)=>({id:i===0?original.id:uid(),type:'bed',points:rect(X(x),Y(y),w,h),material})));
  const inside=(x,y,p)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
  const local=objects.filter(o=>o.points?o.points.every(([x,y])=>x>=80&&x<=160&&y>=162&&y<=298):o.x>=80&&o.x<=160&&o.y>=162&&o.y<=298);
  const beds=local.filter(o=>o.type==='bed'&&o.material==='hardwoodmulch'&&!o.walkway);
  const walks=local.filter(o=>o.points&&o.walkway),hardscapes=local.filter(o=>o.type==='hard'&&o.kind!=='woodfence'),homes=local.filter(o=>o.type==='house');
  const placed=local.filter(o=>o.type==='plant');
  const treeIds=new Set(['p8','tz-diospyros-texana','tz-ungnadia-speciosa','tz-eysenhardtia-texana']);
  const radius=o=>treeIds.has(o.species)?1.5:o.w*.5;
  const clear=(x,y,r)=>{
   const probes=[[x,y],...Array.from({length:12},(_,j)=>[x+r*Math.cos(j*Math.PI/6),y+r*Math.sin(j*Math.PI/6)])];
   if(probes.some(([a,b])=>walks.some(o=>inside(a,b,o.points))||homes.some(o=>a>o.x&&a<o.x+o.w&&b>o.y&&b<o.y+o.h)))return false;
   if(hardscapes.some(o=>Math.abs(x-o.x)<Math.max(o.w,o.h)/2+r&&Math.abs(y-o.y)<Math.max(o.w,o.h)/2+r))return false;
   return placed.every(o=>Math.hypot(o.x-x,o.y-y)>=.82*(radius(o)+r));
  };
  const put=(id,x,y,k,b)=>{
   const s=plantById(id),r=s.w*k/2;
   if(![[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([dx,dy])=>inside(x+dx,y+dy,b.points))||!clear(x,y,r))return false;
   placed.push(plant(id,x,y,k));return true;
  };
  // Taller anchors first; add shrubs only in the rear/side fence band.
  for(const [x,y,id] of [[17,5,'tz-callicarpa-americana'],[46,5,'p9'],[58,5,'tz-leucophyllum-frutescens'],[70,5,'p9'],[4,20,'tz-callicarpa-americana'],[76,27,'p9'],[76,37,'tz-leucophyllum-frutescens']]){
   const b=beds.find(o=>inside(X(x),Y(y),o.points));if(b)put(id,X(x),Y(y),.85,b);
  }
  // Fill middle bands with flowering perennials and bunchgrasses before the low edge.
  for(const b of beds){
   const xs=b.points.map(p=>p[0]),ys=b.points.map(p=>p[1]),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);
   const rear=maxy<=Y(59);
   const edgeDistance=(x,y)=>Math.min(x-X(0),X(80)-x,y-Y(0));
   for(let y=miny+1.35;y<maxy;y+=2.55)for(let x=minx+1.35;x<maxx;x+=2.55){
    if(rear&&edgeDistance(x,y)>11)continue;
    if(!rear&&y>maxy-2.6)continue;
    const n=Math.round(x*17+y*11),choices=['tz-salvia-farinacea','p6','p0','tz-melampodium-leucanthum'];
    put(choices[((n%4)+4)%4],x,y,.78,b);
   }
   // Living groundcover under the planting matrix, with editable plugs at the low edge.
   // Existing tree collars and walking surfaces retain their mulch/chip materials.
   b.material=rear&&minx<X(22)?'horseherb':'frogfruit';
   for(let y=miny+.85;y<maxy;y+=1.65)for(let x=minx+.85;x<maxx;x+=1.65){
    const n=Math.round(x*13+y*7),id=rear&&x<X(22)?'tz-calyptocarpus-vialis':'p4';
    put(id,x,y,id==='p4'?.64:.9,b);
   }
  }
 }
 // Ecology habitat pass: integrate modest habitat features in the existing rear beds.
 {
  const X=x=>80+x,Y=y=>162+y;
  const features=[
   ['hollowlog',14.5,16.5,5,1.8,1.25,{habitat:{decay:1,density:3}}],
   ['rockpile',66,13,3.7,3,1.1,{}],
   ['wildlifebasin',16,27.5,3,2.5,.45,{ecoObject:{water:'filled',stone:'limestone'}}],
   ['nestbox',66.5,2,1.1,1.2,6,{}],
   ['deadhedge',31,2,6,1.6,2,{ecoObject:{density:12}}],
   ['dormantstems',52,14.5,2.4,2.1,2.5,{ecoObject:{density:22,seedheads:true}}]
  ];
  // Clear only intersecting low and mid-height plants; living cover stays continuous.
  const replaceable=new Set(['p4','tz-calyptocarpus-vialis','p0','p6','tz-salvia-farinacea','tz-melampodium-leucanthum']);
  for(const [kind,x,y,w,d,height,extra] of features){
   for(let i=objects.length-1;i>=0;i--){
    const o=objects[i];
    if(o.type==='plant'&&replaceable.has(o.species)&&Math.abs(o.x-X(x))<w/2+o.w/2+.15&&Math.abs(o.y-Y(y))<d/2+o.h/2+.15)objects.splice(i,1);
   }
   hard(kind,X(x),Y(y),w,d,height,0,extra);
  }
 }
 // Ecology water pass: conceptual roof collection and planted infiltration garden.
 {
  const X=x=>80+x,Y=y=>162+y;
  const poly=[[22,33],[24,30],[31,30],[34,33],[34,37],[31,40],[25,40],[22,37]];
  add({type:'bed',feature:'rain',basinDepth:.5,points:poly.map(([x,y])=>[X(x),Y(y)]),smooth:false});
  // Collection equipment sits off the patio, along the back wall.
  surface(X(15),Y(54),7,4.5,'crushedlimestone');
  for(const x of [17,20]){
   hard('rainbarrel',X(x),Y(56),2.5,2.5,3.5);
   hard('downspout',X(x),Y(58.7),.35,.45,9,0,{drainage:{...g.StudioDrainage.defaults('downspout'),finish:'gray'}});
  }
  // Conceptual buried overflow from the collection area to the rain garden.
  const a=[20,55],b=[28,40.5],dx=b[0]-a[0],dy=b[1]-a[1];
  hard('solidpipe',X((a[0]+b[0])/2),Y((a[1]+b[1])/2),Math.hypot(dx,dy),.34,.34,Math.atan2(dy,dx)*180/Math.PI,{drainage:{...g.StudioDrainage.defaults('solidpipe'),fall:1}});
  hard('drainoutlet',X(28),Y(40.5),1,.85,.6,-90,{drainage:g.StudioDrainage.defaults('drainoutlet')});
  // Smaller sedges and frogfruit in the basin, inland sea oats on its western margin.
  for(const [x,y] of [[24.5,33],[24,35.5],[25,38]])plant('tz-chasmanthium-latifolium',X(x),Y(y),.85);
  for(const [x,y] of [[27,32],[29.5,32],[26.5,34.5],[29,34.5],[31.5,34.5],[27,37],[29.5,37],[31.5,37]])plant('tz-carex-cherokeensis',X(x),Y(y),.9);
  for(const [x,y] of [[26,31.2],[32,33],[32,35.8],[30,38.6],[26.8,38.6]])plant('p4',X(x),Y(y),.65);
 }
 // Ecology finishing pass: organic drifts, understory islands and front-yard runoff concept.
 {
  const X=x=>80+x,Y=y=>162+y;
  const inside=(x,y,p)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
  const local=objects.filter(o=>o.points?o.points.every(([x,y])=>x>=80&&x<=160&&y>=162&&y<=298):o.x>=80&&o.x<=160&&o.y>=162&&o.y<=298);
  const plants=local.filter(o=>o.type==='plant'),walks=local.filter(o=>o.points&&o.walkway),homes=local.filter(o=>o.type==='house'),fixtures=local.filter(o=>o.type==='hard'&&o.kind!=='woodfence'&&o.kind!=='solidpipe');
  const trees=new Set(['p8','tz-diospyros-texana','tz-ungnadia-speciosa','tz-eysenhardtia-texana']);
  const rad=o=>trees.has(o.species)?1.1:o.w/2;
  let seed=527391;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const probes=(x,y,r)=>[[x,y],...Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)])];
  const safe=(o,x,y,b,skip=null)=>{
   const r=rad(o),p=probes(x,y,r);
   if(!p.every(([a,z])=>inside(a,z,b.points))||p.some(([a,z])=>walks.some(w=>inside(a,z,w.points))||homes.some(w=>a>w.x&&a<w.x+w.w&&z>w.y&&z<w.y+w.h)))return false;
   if(fixtures.some(w=>Math.abs(x-w.x)<Math.max(w.w,w.h)/2+r&&Math.abs(y-w.y)<Math.max(w.w,w.h)/2+r))return false;
   return plants.every(w=>w===o||w===skip||Math.hypot(w.x-x,w.y-y)>=.80*(rad(w)+r));
  };
  const groups=new Set(['tz-salvia-farinacea','p6','p0','tz-melampodium-leucanthum']);
  const beds=local.filter(o=>o.points&&['horseherb','frogfruit'].includes(o.material)&&!o.walkway&&!(o.points.length===4&&(Math.max(...o.points.map(p=>p[0]))-Math.min(...o.points.map(p=>p[0])))>=18));
  // Exchange compatible positions to form neighboring same-species drifts; then
  // perturb individual grid positions with deterministic, footprint-safe offsets.
  for(const b of beds){
   const mid=plants.filter(o=>groups.has(o.species)&&Math.abs(o.w/plantById(o.species).w-.78)<.001&&inside(o.x,o.y,b.points));
   const cohesion=(o,x,y,skip)=>mid.reduce((n,q)=>q===o||q===skip||q.species!==o.species?n:n+Math.exp(-Math.hypot(q.x-x,q.y-y)/3.5),0);
   for(let i=0;i<mid.length*30&&mid.length>1;i++){
    const a=mid[Math.floor(rnd()*mid.length)],d=mid[Math.floor(rnd()*mid.length)];
    if(a===d||a.species===d.species)continue;
    const before=cohesion(a,a.x,a.y,d)+cohesion(d,d.x,d.y,a),after=cohesion(a,d.x,d.y,d)+cohesion(d,a.x,a.y,a);
    if(after<=before+.03||!safe(a,d.x,d.y,b,d)||!safe(d,a.x,a.y,b,a)||Math.hypot(a.x-d.x,a.y-d.y)<.80*(rad(a)+rad(d)))continue;
    [a.x,d.x]=[d.x,a.x];[a.y,d.y]=[d.y,a.y];
   }
   const low=plants.filter(o=>['p4','tz-calyptocarpus-vialis'].includes(o.species)&&inside(o.x,o.y,b.points));
   for(const o of [...mid,...low]){
    const ox=o.x,oy=o.y;
    for(let i=0;i<18;i++){
     const t=rnd()*Math.PI*2,d=.18+rnd()*(mid.includes(o)?.90:.52),x=ox+Math.cos(t)*d,y=oy+Math.sin(t)*d;
     if(safe(o,x,y,b)){o.x=x;o.y=y;break;}
    }
   }
  }
  // Expand the two former mulch circles as asymmetrical understory islands.
  const islands=[
   {center:[8,128],points:[[1.3,124],[3,120.8],[6,121.5],[10,122.6],[14.4,123.4],[16,126.4],[15,130.8],[11.8,133.6],[6,134],[2.4,131.5]],material:'horseherb',plantings:[
    ['tz-malvaviscus-arboreus-var-drummondii',4.2,126,.72],['tz-malvaviscus-arboreus-var-drummondii',11.7,130.3,.72],
    ['tz-conoclinium-coelestinum',12.8,125.2,.83],['tz-conoclinium-coelestinum',14,127.2,.83],
    ['tz-carex-cherokeensis',5,130,.95],['tz-carex-cherokeensis',6.3,132,.95],['tz-carex-cherokeensis',9,133,.95],['tz-carex-cherokeensis',2.8,128.5,.95],
    ['tz-calyptocarpus-vialis',3.1,123.5,.9],['tz-calyptocarpus-vialis',10,124.3,.9]]},
   {center:[72,128],points:[[64,124],[66,120.7],[70,120],[74,121.2],[78.5,124],[79,128.5],[76.7,133.3],[71.8,134],[66.4,131.9],[63.9,128.1]],material:'frogfruit',plantings:[
    ['tz-malvaviscus-arboreus-var-drummondii',73.2,124,.65],
    ['tz-conoclinium-coelestinum',66.7,125,.85],['tz-conoclinium-coelestinum',67.4,127.2,.85],['tz-conoclinium-coelestinum',68.7,129.5,.85],
    ['tz-conoclinium-coelestinum',75.8,129.2,.85],['tz-conoclinium-coelestinum',76.7,126.7,.85],
    ['tz-carex-cherokeensis',70,132,.9],['tz-carex-cherokeensis',73,132,.9],
    ['p4',65.6,128.8,.7],['p4',76.7,131,.7]]}
  ];
  for(const a of islands){
   const b=local.find(o=>o.material==='arboristchips'&&!o.walkway&&o.points?.length===16&&inside(X(a.center[0]),Y(a.center[1]),o.points));
   if(!b)throw Error('Missing tree collar');
   b.points=a.points.map(([x,y])=>[X(x),Y(y)]);b.material=a.material;b.smooth=false;b.edging=edge();
   // Retain a small ungraded, mulched root collar around each trunk.
   bed(Array.from({length:12},(_,j)=>[X(a.center[0]+1.25*Math.cos(j*Math.PI/6)),Y(a.center[1]+1.25*Math.sin(j*Math.PI/6))]),'arboristchips');
   for(const [id,x,y,k] of a.plantings){const s=plantById(id),o={species:id,w:s.w*k};if(safe(o,X(x),Y(y),b)){plants.push(plant(id,X(x),Y(y),k));}}
  }
  // Move the character rock off the service sidewalk. Create a shallow
  // depression and porous stone sill away from both tree trunks and buildings.
  const rock=local.find(o=>o.kind==='boulder'&&Math.abs(o.x-X(8.5))<.01&&Math.abs(o.y-Y(112))<.01);
  if(!rock)throw Error('Missing front character boulder');
  Object.assign(rock,{x:X(59.5),y:Y(129.15),w:2.5,h:1.8,height:1.15,angle:12,rockVariant:3});
  add({type:'terrain',kind:'depression',x:X(59.5),y:Y(125.6),w:9,h:7,height:.32});
  bed([[55.2,123],[57,122.1],[61.5,122.4],[63.5,124.5],[63.4,127.4],[61.7,129.8],[57.1,129.9],[55,127.1]].map(([x,y])=>[X(x),Y(y)]),'frogfruit');
  for(const [x,y,w,d,z,a,v] of [[56.6,128.8,2.2,1.45,.9,350,6],[62.1,128.9,2,1.5,.8,18,10],[55.8,127.8,1.1,.9,.45,29,2],[63,127.9,1.15,.95,.48,67,12]])hard('boulder',X(x),Y(y),w,d,z,a,{rockVariant:v});
  for(const [x,y] of [[56.9,124.1],[58.5,123.7],[60.1,124.1],[61.9,125.2],[57.4,126.1],[60.4,126.7]])plant('tz-carex-cherokeensis',X(x),Y(y),.8);
 }
 // Rain garden refinement: legible dry bioretention pocket, not a permanent pond.
 {
  const X=x=>80+x,Y=y=>162+y,pts=p=>p.map(([x,y])=>[X(x),Y(y)]);
  const rain=objects.find(o=>o.feature==='rain'&&o.points[0][0]===X(22)&&o.points[0][1]===Y(33));
  if(!rain)throw Error('Missing ecology rain garden');
  rain.points=pts([[21.7,34],[22.4,31.6],[24.5,29.6],[28,29.1],[31.6,29.7],[34.1,31.5],[35.5,34.1],[35.3,37],[33.6,39.6],[30.5,41],[27,41.2],[24,39.7],[22.3,37.5]]);
  rain.basinDepth=.75;rain.smooth=false;
  // A low shoulder on the far side, separated from the open overflow notch.
  add({type:'terrain',kind:'berm',x:X(27),y:Y(28.4),w:9,h:2.6,height:.22});
  const patch=(p,material)=>bed(pts(p),material);
  // Inlet splash apron, narrow visible cobble run, and separate overflow apron.
  patch([[26.6,41.6],[29.2,41.7],[30.2,39.8],[29.7,38.2],[28.5,37.3],[27.1,38.2],[26.2,39.8]],'riverrock');
  patch([[32.2,31.1],[34,31.1],[35.4,32.5],[36.8,32.7],[37.2,33.7],[35.5,34.1],[34,33.4],[32.7,32.7]],'riverrock');
  // Living bank cover knits the basin into the surrounding native lawn.
  patch([[22.2,34.2],[22.9,31.8],[24.8,30],[27.4,29.7],[27.1,31.1],[24.9,32.4],[24.1,34.8],[24.5,37.4],[23.6,38.7],[22.5,36.8]],'frogfruit');
  patch([[30.5,40.5],[32.9,39.3],[34.7,36.9],[34.8,34.5],[33.5,34.2],[32.7,36.6],[30.6,38.3]],'frogfruit');
  patch([[27.4,30],[30.6,30.1],[32,31.1],[31.7,32.5],[29.5,32.7],[27.5,31.6]],'frogfruit');
  const stones=[[26.05,40.2,1.65,1.15,.58,18,4],[30.25,40.05,1.8,1.25,.68,342,9],[27.2,37.8,1.1,.8,.37,56,2],[30,38.2,1.25,.85,.42,12,11],[33.3,31,1.55,1.1,.6,42,5],[35,33.7,1.25,.85,.43,12,8],[36.4,32.8,.8,.65,.3,70,1],[23.25,31.3,1.6,1.15,.52,315,14]];
  const rocks=stones.map(([x,y,w,d,z,a,v])=>hard('boulder',X(x),Y(y),w,d,z,a,{rockVariant:v}));
  const outlet=objects.find(o=>o.kind==='drainoutlet'&&Math.abs(o.x-X(28))<.01&&Math.abs(o.y-Y(40.5))<.01);
  if(!outlet)throw Error('Missing rain garden inlet');outlet.angle=90;
  // Keep all original rain garden plants, move them into tighter irregular drifts.
  const oldPlants=objects.filter(o=>o.type==='plant'&&o.x>=X(22)&&o.x<=X(34)&&o.y>=Y(30)&&o.y<=Y(40));
  if(oldPlants.length!==16)throw Error('Unexpected original rain planting count '+oldPlants.length);
  const pools=new Map();for(const o of oldPlants){if(!pools.has(o.species))pools.set(o.species,[]);pools.get(o.species).push(o);}
  const occupied=objects.filter(o=>o.type==='plant'&&!oldPlants.includes(o));
  const inside=(x,y,p)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
  const blocked=[...rocks,outlet];
  const clear=(x,y,r)=>inside(x,y,rain.points)&&blocked.every(o=>Math.abs(x-o.x)>=o.w/2+r*.8||Math.abs(y-o.y)>=o.h/2+r*.8)&&occupied.every(o=>Math.hypot(x-o.x,y-o.y)>=.72*(r+o.w/2));
  const place=(id,x,y,k)=>{
   const s=plantById(id),w=s.w*k,r=w/2,xx=X(x),yy=Y(y);
   if(!clear(xx,yy,r))return false;
   const o=pools.get(id)?.shift();
   if(o)Object.assign(o,{x:xx,y:yy,w,h:w,height:s.h*k});else{const p=plant(id,xx,yy,k);occupied.push(p);return true;}
   occupied.push(o);return true;
  };
  // Taller sea oats on the western shoulder, sedges in the lower central basin,
  // mistflower on the brighter eastern shoulder, and frogfruit at the margins.
  const zones=[
   ['tz-chasmanthium-latifolium',.85,[[24.2,33],[24,35],[25.3,36.4],[24.8,38.1],[25.9,32]]],
   ['tz-carex-cherokeensis',.85,[[27.1,33],[28.5,33.6],[29.8,34],[26.7,34.5],[28,35],[29.5,35.5],[26.9,36.3],[28.5,36.6],[30.3,36.8],[31.1,34.8],[31.9,36.1],[30.3,32.7],[27,31.7],[26,35.6],[28.1,32.1],[31.3,33.2],[28.7,37.6],[32,37.4]]],
   ['tz-conoclinium-coelestinum',.74,[[33,35],[33.5,37.2],[32,38.7],[32,32.5]]],
   ['p4',.62,[[25.3,30.6],[27,30.3],[29,30.1],[30.8,30.7],[22.8,34.6],[23,36.5],[25.5,39],[31.5,39.9],[33.8,38.2],[34.4,35.7],[34.5,34.3],[24.4,32.1],[26.2,31.5],[30.8,38.4],[25.9,37.9],[23.5,33.3]]]
  ];
  for(const [id,k,positions] of zones)for(const [x,y] of positions)place(id,x,y,k);
  // Fill remaining available pockets without forcing collisions.
  for(const [id,k,positions] of zones){
   let seed=9281+id.length*713;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   for(let i=0;i<120&&(pools.get(id)?.length||0)>0;i++){
    const a=positions[Math.floor(rnd()*positions.length)];place(id,a[0]+(rnd()-.5)*2,a[1]+(rnd()-.5)*2,k);
   }
  }
  if([...pools.values()].some(a=>a.length))throw Error('Rain garden plant relocation incomplete');
 }
 // Traditional finishing pass: established ornamental beds with formal, repeated drifts.
 {
  const X=x=>160+x,Y=y=>162+y;
  const inside=(x,y,p)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
  const local=objects.filter(o=>o.points?o.points.every(([x,y])=>x>=160&&x<=240&&y>=162&&y<=298):o.x>=160&&o.x<=240&&o.y>=162&&o.y<=298);
  const beds=local.filter(o=>o.type==='bed'&&o.material==='darkmulch'&&!o.walkway);
  const plants=local.filter(o=>o.type==='plant'),walks=local.filter(o=>o.points&&o.walkway),houses=local.filter(o=>o.type==='house'),fixtures=local.filter(o=>o.type==='hard'&&o.kind!=='woodfence');
  // Expand only perimeter beds and the four tree collars, maintaining the
  // open lawn, existing formal edging, and all access routes.
  for(const b of beds){
   if(b.points.length===4&&b.points[0][0]===X(3)&&b.points[0][1]===Y(3))b.points=rect(X(3),Y(3),74,9.5);
   if(b.points.length===4&&b.points[0][0]===X(3)&&b.points[0][1]===Y(13))b.points=rect(X(3),Y(13),10.5,42);
   if(b.points.length===4&&b.points[0][0]===X(68)&&b.points[0][1]===Y(13))b.points=rect(X(66.5),Y(13),10.5,30);
   if(b.points.length===16){
    const cx=b.points.reduce((s,p)=>s+p[0],0)/16,cy=b.points.reduce((s,p)=>s+p[1],0)/16;
    const radius=Math.hypot(b.points[0][0]-cx,b.points[0][1]-cy);
    if(radius>3&&radius<4.1)b.points=Array.from({length:24},(_,j)=>[cx+5.5*Math.cos(j*Math.PI/12),cy+5.5*Math.sin(j*Math.PI/12)]);
   }
  }
  const radius=o=>o.species==='orn-crape'?1.15:o.w/2;
  const clear=(id,x,y,k,b)=>{
   const s=plantById(id),r=s.w*k/2,p=[[x,y],...Array.from({length:12},(_,i)=>[x+r*Math.cos(i*Math.PI/6),y+r*Math.sin(i*Math.PI/6)])];
   if(!p.every(([a,z])=>inside(a,z,b.points))||p.some(([a,z])=>walks.some(o=>inside(a,z,o.points))||houses.some(o=>a>o.x&&a<o.x+o.w&&z>o.y&&z<o.y+o.h)))return false;
   if(fixtures.some(o=>Math.abs(x-o.x)<Math.max(o.w,o.h)/2+r+.12&&Math.abs(y-o.y)<Math.max(o.w,o.h)/2+r+.12))return false;
   return plants.every(o=>Math.hypot(o.x-x,o.y-y)>=.85*(radius(o)+r));
  };
  const put=(id,x,y,k,b)=>{if(!clear(id,x,y,k,b))return false;plants.push(plant(id,x,y,k));return true;};
  // Exact centerlines and fixed spacing, no random offsets or wavy species boundaries.
  const rear=beds.find(b=>b.points[0][0]===X(3)&&b.points[0][1]===Y(3));
  for(const x of [14,24,34,44,54,64])put('orn-boxwood',X(x),Y(7),.78,rear);
  const row=(b,id,k,x,y,dx,dy,n)=>{for(let j=0;j<n;j++)put(id,X(x+j*dx),Y(y+j*dy),k,b);};
  for(const b of beds){
   const xs=b.points.map(p=>p[0]-160),ys=b.points.map(p=>p[1]-162),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys),cx=(minx+maxx)/2,cy=(miny+maxy)/2;
   if(b.points.length===24){
    // Identical concentric mondo / silver foliage rings under each crape myrtle.
    // Keep opposing pairs intact; omit a pair if a light fixture blocks either.
    for(const [id,k,r,n] of [['orn-mondo',.95,2.35,12],['tz-stemodia-lanata',.52,3.75,16],['orn-mondo',.95,4.75,28]]){
     for(let j=0;j<n/2;j++){
      const t=j*2*Math.PI/n,a=[X(cx+r*Math.cos(t)),Y(cy+r*Math.sin(t))],d=[X(cx-r*Math.cos(t)),Y(cy-r*Math.sin(t))];
      if(clear(id,...a,k,b)&&clear(id,...d,k,b)){put(id,...a,k,b);put(id,...d,k,b);}
     }
    }
    continue;
   }
   if(b.points.length===16)continue; // Small existing clipped-boxwood circles.
   if(b===rear){
    row(b,'tz-gaillardia-pulchella',.8,4.5,4.5,1.5,0,48);
    row(b,'tz-calylophus-berlandieri',.85,4.5,9.5,1.5,0,48);
    row(b,'tz-stemodia-lanata',.6,4.5,11.4,1.8,0,40);
    // Repeated blue-sage groups, on a single centerline between the shrubs.
    for(const x of [5.3,15.3,25.3,35.3,45.3,55.3,65.3])put('tz-salvia-farinacea',X(x),Y(7),.72,b);
    continue;
   }
   if(miny===13&&maxy<=55){
    const left=minx===3,back=left?4.6:75.4,inner=left?10.5:70,edgeX=left?12.1:67.8;
    row(b,'tz-gaillardia-pulchella',.8,back,14.5,0,1.5,Math.floor((maxy-14.5)/1.5)+1);
    row(b,'tz-melampodium-leucanthum',.65,inner,14.5,0,2,Math.floor((maxy-14.5)/2)+1);
    row(b,'tz-calylophus-berlandieri',.85,edgeX,14.5,0,1.5,Math.floor((maxy-14.5)/1.5)+1);
    // A second, perfectly straight row of silver foliage in the wider left bed.
    if(left)row(b,'tz-stemodia-lanata',.52,5.8,14.5,0,2,20);
    continue;
   }
   if(miny>=55&&maxy<=59){
    for(const y of [56,58.2])row(b,'orn-mondo',.95,minx+.6,y,1.15,0,Math.floor((maxx-minx-1.2)/1.15)+1);
    continue;
   }
   // Front foundation: consistent narrow rows parallel to the house and side walls.
   for(let y=miny+1;y<maxy;y+=1.65){
    const j=Math.round((y-miny-1)/1.65);
    const [id,k]=j%3===0?['tz-stemodia-lanata',.53]:j%3===1?['tz-calylophus-berlandieri',.85]:['tz-melampodium-leucanthum',.65];
    for(let x=minx+1;x<maxx;x+=1.65)put(id,X(x),Y(y),k,b);
   }
  }
 }
 const draftNotes=[['Builder basic',40],['Native landscape',120],['Conventional ornamentals',200]].map(([text,x])=>({id:uid(),kind:'note',a:[x,294],text}));
 return {version:1,width,depth,boundary,objects,draftNotes};
}
// Derive individual starters from the same authoritative comparison geometry.
// Shared boundary fence runs are retained; other lots and their plant/material counts are removed.
const variants=Object.freeze([
 {id:'builder',name:'Builder starter',description:'New-build sod, five shrubs, three young trees, covered patio, service equipment and backyard gate.'},
 {id:'traditional',name:'Traditional landscaping',description:'Formal ornamental rows, 554 plants, cast-stone fountain, planted containers, warm lighting and garden seating.'},
 {id:'ecology',name:'Ecology-focused',description:'Layered regional planting, 512 plants, natural drifts, wildlife habitat and rain gardens.'}
].map(Object.freeze));
function buildVariant(deps,id='comparison'){
 const offsets={builder:0,ecology:80,traditional:160};
 if(id==='comparison')return build(deps);
 if(!Object.hasOwn(offsets,id))throw Error('Unknown garden example: '+id);
 const m=build(deps),x0=offsets[id],y0=162,w=80,d=136,street=26,eps=1e-6;
 const inRange=(v,a,b)=>v>=a-eps&&v<=b+eps;
 let objects=m.objects.filter(o=>{
  if(o.type==='bed'){
   // Only this lot's surfaces and driveway apron; recreate the shared public street below.
   return o.points.every(([x,y])=>inRange(x,x0,x0+w)&&inRange(y,y0,y0+d+6))&&o.points.some(([,y])=>y<y0+d-eps);
  }
  if(o.type==='house')return inRange(o.x,x0,x0+w)&&inRange(o.x+o.w,x0,x0+w)&&inRange(o.y,y0,y0+d)&&inRange(o.y+o.h,y0,y0+d);
  return inRange(o.x,x0,x0+w)&&inRange(o.y,y0,y0+d);
 }).map(o=>o.points?{...o,points:o.points.map(([x,y])=>[x-x0,y-y0])}:{...o,x:o.x-x0,y:o.y-y0});
 // The shared right-side fence in the neighborhood belongs to the adjacent
 // ecology lot as well. For the independent builder, shorten it to the rear return.
 if(id==='builder'||id==='traditional')objects=objects.flatMap(o=>{
  if(o.kind!=='woodfence'||Math.abs(o.x-(id==='builder'?w:0))>eps||Math.abs(o.angle-90)>eps)return [o];
  const lo=o.y-o.w/2,hi=Math.min(o.y+o.w/2,65);
  return hi-lo>eps?[{...o,y:(lo+hi)/2,w:hi-lo}]:[];
 });
 const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
 const surface=(x,y,w,h,material,extra={})=>objects.push({id:deps.uid(),type:'bed',points:rect(x,y,w,h),material,...extra});
 const h=objects.find(o=>o.type==='house'),driveLeft=h.x+h.w*.26-10,driveRight=driveLeft+20;
 // Public frontage is visual context outside the quarter-acre boundary.
 surface(0,d+6,w,20,'blackgravel',{walkway:true});
 for(const [a,b] of [[0,driveLeft],[driveRight,w]]){
  surface(a,d,b-a,5,'concrete',{walkway:true,paving:{...g.StudioPaving.defaults('scoredconcrete'),piece:5}});
  surface(a,d+5,b-a,1,'shortgrass');
 }
 return {version:1,width:w,depth:d+street,boundary:rect(0,0,w,d),objects};
}
g.StudioGardenExample=Object.freeze({build,buildVariant,variants});
})(globalThis);
