/* MIT — original, fictional quarter-acre subdivision example. All coordinates in feet. */
(function(g){'use strict';
function build({uid,plantById,hardObject}){
 const width=176,depth=208,objects=[],boundary=[[48,46],[128,46],[128,182],[48,182]];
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
 // Neighborhood context uses ordinary editable objects, not an image or a different renderer.
 surface(0,0,width,188,'shortgrass');
 surface(0,188,width,20,'blackgravel',{walkway:true}); // Existing dark aggregate is a street visual proxy.
 surface(0,182,width,5,'concrete',{walkway:true,paving:paving('scoredconcrete',5)});
 surface(0,187,width,1,'shortgrass');
 for(const [x,y,w,h,finish,roofFinish] of [[4,109,36,43,'brick','brown'],[136,112,36,40,'stucco','charcoal'],[56,4,43,29,'brick','brown'],[110,5,38,29,'siding','charcoal']])house(x,y,w,h,15,{finish,roofFinish,front:y<40?'north':'south',porch:false});
 surface(20,152,16,36,'concrete',{walkway:true});
 surface(142,152,17,36,'concrete',{walkway:true});
 for(const x of [8,40,138,168])surface(x,151,4,8,'hardwoodmulch');
 fence([0,46],[48,46]);fence([128,46],[176,46]);fence([103,0],[103,46]);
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
 // A few context trees, deliberately sparse so the home remains the focus.
 plant('p8',13,169,.58);plant('tz-diospyros-texana',163,169,.8);plant('tz-ungnadia-speciosa',42,37,.75);plant('tz-diospyros-texana',149,39,.8);
 return {version:1,width,depth,boundary,objects};
}
g.StudioGardenExample={build};
})(globalThis);
