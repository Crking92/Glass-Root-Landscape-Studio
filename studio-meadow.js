/* MIT original seeded meadow concept graphics. No species recipe or growth prediction. */
(function(g){'use strict';
const defaults={density:.8,grass:.7,height:2.5,patchiness:.55,seed:1,savedStage:'0'};
const stages=['0','1','3','5','10','mature'];
const stageFactor={'0':0,'1':.34,'3':.77,'5':.92,'10':1,mature:1};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ranges={density:[.05,1],grass:[0,1],height:[.25,6],patchiness:[0,1],seed:[0,2147483647]};
function valid(o){const a=o.meadow;if(a===undefined)return true;return ['bed','path'].includes(o.type)&&a!==null&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).every(k=>k==='savedStage'?stages.includes(a[k]):Object.hasOwn(ranges,k)&&Number.isFinite(a[k])&&a[k]>=ranges[k][0]&&a[k]<=ranges[k][1]&&(k!=='seed'||Number.isInteger(a[k])));}
function active(o){return !!o.meadow&&!o.feature&&!o.paving&&['grass','soil'].includes(o.material);}
function style(o){return {...defaults,...o.meadow};}
function stage(o,preview='saved'){const a=style(o);return stages.includes(preview)?preview:a.savedStage;}
function state(o,preview='saved'){const a=style(o),f=stageFactor[stage(o,preview)]??0;return {...a,cover:a.density*f,visualHeight:a.height*(.25+.75*f)};}
function snapshot(o,preview){if(!active(o)||preview==='saved'||!stages.includes(preview))return o;return {...o,meadow:{...o.meadow,savedStage:preview}};}
function rng(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>((h=(Math.imul(h,1664525)+1013904223)>>>0)/4294967296);}
function inside(x,y,pts){let hit=false;for(let j=0,k=pts.length-1;j<pts.length;k=j++){const a=pts[j],b=pts[k];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
function distance(x,y,pts){let d=Infinity;for(let j=0;j<pts.length;j++){const [ax,ay]=pts[j],[bx,by]=pts[(j+1)%pts.length],dx=bx-ax,dy=by-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1),0,1);d=Math.min(d,Math.hypot(x-ax-t*dx,y-ay-t*dy));}return d;}
function area(pts){return Math.abs(pts.reduce((n,p,i)=>{const q=pts[(i+1)%pts.length];return n+p[0]*q[1]-p[1]*q[0];},0))/2;}
// Explicitly identified annuals; unknown life histories retain the generic ramp.
const annualIds=new Set(['tz-plectocephalus-americanus','tz-lupinus-texensis','tz-monarda-citriodora','seed-coreopsis-tinctoria']);
const annualStages={'0':0,'1':.88,'3':1,'5':1,'10':1,mature:1};
function development(id,age){const f=stageFactor[age]??0;if(!f)return {height:0,spread:0};if(annualIds.has(id))return {height:annualStages[age],spread:annualStages[age]};return {height:.25+.75*f,spread:.30+.70*f};}
function seasonalScale(p,month){if(!p.annual||month<0||!p.months?.length)return 1;if(p.months.includes(month))return 1;if(p.months.includes((month+1)%12)||p.months.includes((month+2)%12))return .42;if(p.months.includes((month+11)%12))return .30;return .12;}
function points(o,pts,limit=1000,lookup){if(!active(o)||pts.length<3||limit<=0)return [];const a=state(o);if(!a.cover)return [];const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,A=area(pts);if(A<=0)return [];
 const mix=g.StudioSeedMix?.visualRows(o,lookup)||[],n=Math.min(limit,Math.ceil(A*a.cover*.38)),r=rng(o.id+'-meadow-'+a.seed),out=[],attempts=Math.min(26000,Math.max(n*8,Math.ceil(n*w*h/A*3)));
 for(let i=0;i<attempts&&out.length<n;i++){const x=x0+r()*w,y=y0+r()*h,gate=r(),form=r(),size=r(),spread=r(),phase=r();if(!inside(x,y,pts))continue;const edge=distance(x,y,pts),patch=.5+.5*Math.sin(x*.17+Math.sin(y*.21)*2)*Math.cos(y*.13-x*.08);if(edge<.15||gate>1-a.patchiness*.68*(1-patch))continue;const species=mix.length?g.StudioSeedMix.pick(mix,form):null,grass=species?species.kind==='grass':form<a.grass,automatic=species&&o.seedMix?.preset!=='custom'&&!o.seedMix?.rows?.length,dev=development(species?.id,stage(o)),habit=species?plantHabit(species.id):'generic',low=habit==='sod',rad=Math.min(edge*.84,((grass?.20:.14)+spread*(grass?.68:.38))*(automatic?dev.spread:1)*(low?1.25:1)),height=species?Math.min(a.height*1.6,Math.max(.12,(species.h||a.height)))*(automatic?dev.height:a.visualHeight/a.height):a.visualHeight;out.push({x,y,grass,habit,rad,h:height*(.45+size*.75)*clamp(edge/.85,.25,1),phase,seed:Math.floor(phase*1e7),...(species?{species:species.id,bloomColor:species.color,months:species.eco?.months||[],annual:!!automatic&&annualIds.has(species.id),dualRatibida:!!automatic&&['pocket','trail','nativeTexas'].includes(o.seedMix.preset)}:{})});}return out;}
// Low-poly flowering and grass head silhouettes, not individual botanical meshes.
const headGroups={
 spike:['seed-baptisia-australis','tz-monarda-citriodora','tz-ipomopsis-rubra','tz-lupinus-texensis','tz-salvia-farinacea'],
 clover:['tz-dalea-purpurea','tz-dalea-multiflora'],
 cone:['tz-ratibida-columnifera','tz-echinacea-purpurea','tz-rudbeckia-hirta','tz-dracopis-amplexicaulis'],
 brush:['tz-plectocephalus-americanus'],
 windmill:['seed-chloris-cucullata'],
 gram:['p2','tz-bouteloua-rigidiseta'],
 eyebrow:['tz-bouteloua-gracilis','seed-bouteloua-pectinata'],
 spikegrass:['seed-setaria-vulpiseta','seed-elymus-virginicus','tz-elymus-canadensis','seed-hilaria-belangeri'],
 panicle:['seed-sporobolus-compositus','seed-tridens-muticus','seed-eragrostis-secundiflora','seed-tridens-texanus','seed-digitaria-californica','seed-sporobolus-cryptandrus','tz-eragrostis-trichodes','tz-panicum-virgatum'],
 plume:['p0','tz-andropogon-gerardii','tz-sorghastrum-nutans','tz-andropogon-virginicus']
};
function plantHabit(id){if(['seed-hilaria-belangeri','tz-bouteloua-dactyloides'].includes(id))return 'sod';if(['tz-bouteloua-gracilis','tz-bouteloua-rigidiseta','p2'].includes(id))return 'arching';if(['seed-elymus-virginicus','tz-elymus-canadensis','tz-panicum-virgatum','tz-sorghastrum-nutans','tz-andropogon-gerardii'].includes(id))return 'upright';if(id==='seed-sporobolus-cryptandrus')return 'fine';return 'generic';}
function headForm(p){for(const [kind,ids] of Object.entries(headGroups))if(ids.includes(p.species))return kind;return p.grass?'grass':'daisy';}
function season(month){return month<0?'mixed':month===11||month<=1?'winter':month<=4?'spring':month<=7?'summer':'fall';}
function color(p,month){const s=season(month),i=p.seed%4;return (s==='winter'?['#a99b70','#b5a17b','#867d59','#c1aa82']:s==='fall'?['#a89057','#8e8951','#b49b69','#747e4e']:s==='spring'?['#72884a','#849c56','#647d43','#93a663']:['#7d8a4d','#899459','#697e48','#a5a66c'])[i];}
function petalColors(p,base){if(p.species==='tz-ratibida-columnifera'&&p.dualRatibida)return p.seed%2===0?['#a33e30','#e5bf39']:['#e5bf39','#e5bf39'];if(p.species==='tz-gaillardia-pulchella')return ['#bc4934','#edbd39'];if(p.species==='seed-coreopsis-tinctoria')return ['#793b2d','#e5b738'];return [base,base];}
function bloom(p,month){if(p.grass)return null;if(p.species)return (month<0||p.months.includes(month))&&/^#[0-9a-f]{6}$/i.test(p.bloomColor||'')?petalColors(p,p.bloomColor)[1]:null;const s=season(month),n=p.seed%12;if(s==='winter'||s==='spring'&&n>8||s==='summer'&&n>6||s==='fall'&&n>4)return null;return ['#dbb94b','#e4d7ad','#a58bc5','#d49558'][p.seed%4];}
// Opt-in shared low-detail accents; the inexpensive proxy layer supplies all other cover.
const sharedPilot=new Set(['p0','p2','tz-bouteloua-gracilis','tz-bouteloua-dactyloides','tz-dalea-purpurea','tz-coreopsis-lanceolata','tz-elymus-canadensis']);
function sharedPlanner(registry,lookup,month,mobile=false){
 const maxTriangles=mobile?30000:100000,maxInstances=mobile?24:72,maxBatches=mobile?3:6,maxAssetTriangles=10000;
 const batches=new Map(),failed=new Set();let triangles=0,instances=0;
 function take(p,age,allowance=Infinity){
  if(!registry||!lookup||!sharedPilot.has(p.species)||p.seed%5!==0||instances>=maxInstances||triangles>=maxTriangles)return false;
  const species=lookup(p.species);if(!species)return false;
  const asset=registry.findPlantModel(p.species);if(!asset||asset.scientific!==species.latin)return false;
  const stage=month<0?'mature':p.months?.includes(month)?'mature':season(month)==='winter'?'dry':season(month)==='fall'?'fall':'leafy';
  const development=asset.growthArchitecture?(age==='1'?.25:age==='3'?.75:1):1,key=JSON.stringify([asset.id,stage,development]);
  if(failed.has(key))return false;
  let batch=batches.get(key);
  if(!batch){
   if(batches.size>=maxBatches)return false;
   try{
    const raw=registry.buildPlantModel(asset.id,{seed:42,stage,detail:'low',units:'normalized',colorSpace:'linear',development});
    const {positions,normals,colors}=raw,n=positions?.length,tri=n/9;
    if(!Number.isInteger(tri)||tri<1||tri>(p.species==='p0'?12000:maxAssetTriangles)||normals?.length!==n||colors?.length!==n||![positions,normals,colors].every(a=>a.every(Number.isFinite))){failed.add(key);return false;}
    if(triangles+tri>maxTriangles){failed.add(key);return false;}
    if(tri>allowance)return false;
    batch={raw,tri,points:[],ageAware:asset.growthArchitecture===true,species:p.species};batches.set(key,batch);
   }catch(e){failed.add(key);return false;}
  }
  if(triangles+batch.tri>maxTriangles||batch.tri>allowance)return false;
  batch.points.push(p);triangles+=batch.tri;instances++;return true;
 }
 return {take,batches,stats:()=>({triangles,instances,batches:batches.size,ageAware:[...batches.values()].reduce((n,b)=>n+(b.ageAware?b.points.length:0),0),maxTriangles,maxInstances,maxBatches})};
}
// Round-robin allocation avoids exhausting the entire accent budget in the first meadow.
function selectShared(plan,groups){const chosen=new Set();if(!plan)return chosen;const candidates=groups.map(g=>({age:g.age,points:g.points.filter(p=>sharedPilot.has(p.species)&&p.seed%5===0),cursor:0})).filter(g=>g.points.length);
 // Give each area a chance at one affordable accent before spending the remaining budget.
 const firstAllowance=Math.floor(plan.stats().maxTriangles/Math.max(1,candidates.length));
 for(const g of candidates){for(const p of g.points){if(plan.take(p,g.age,firstAllowance)){chosen.add(p);break;}}}
 let left=true;while(left){left=false;for(const g of candidates){if(g.cursor>=g.points.length)continue;left=true;const p=g.points[g.cursor++];if(!chosen.has(p)&&plan.take(p,g.age))chosen.add(p);}if(plan.stats().instances>=plan.stats().maxInstances||plan.stats().triangles>=plan.stats().maxTriangles)break;}return chosen;}
const cache=new Map();
function planPoints(o,pts,lookup){const key=JSON.stringify([o.id,o.meadow,o.seedMix,pts]);if(cache.has(key))return cache.get(key);const p=points(o,pts,Math.min(850,Math.max(80,Math.ceil(area(pts)*.4))),lookup);if(cache.size>=48)cache.delete(cache.keys().next().value);cache.set(key,p);return p;}
function draw(ctx,o,pts,project,preview,month,scale,lookup){const s=snapshot(o,preview);if(!active(s))return;ctx.save();const outline=pts.map(p=>project(...p));ctx.beginPath();outline.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.clip();ctx.fillStyle='#a18a67';ctx.fill();for(const p of planPoints(s,pts,lookup)){const [x,y]=project(p.x,p.y),radius=clamp(p.rad*scale*seasonalScale(p,month),.35,8);ctx.fillStyle=color(p,month);ctx.beginPath();ctx.ellipse(x,y,radius,radius*.72,p.phase*Math.PI,0,Math.PI*2);ctx.fill();const b=bloom(p,month);if(b){ctx.fillStyle=b;ctx.beginPath();ctx.arc(x,y,Math.max(.7,radius*.32),0,Math.PI*2);ctx.fill();}}ctx.restore();}
g.StudioMeadow={defaults,ranges,stages,valid,active,style,state,snapshot,points,sharedPlanner,selectShared,development,seasonalScale,petalColors,plantHabit,headForm,season,color,bloom,draw,area,inside};
})(globalThis);
