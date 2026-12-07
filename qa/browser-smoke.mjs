import './paving-patterns.mjs';
// Browser QA for the real editor and exported client HTML. No application test hooks.
import './project-recovery.mjs';
import './growth-preview.mjs';
import './growth-publication.mjs';
import './parking-builder.mjs';
import './meadow.mjs';
import './seed-mix.mjs';
import './meadow-assets.mjs';
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { performance } from 'node:perf_hooks';

const base = process.env.STUDIO_URL || 'http://127.0.0.1:8765/';
const dir = resolve(process.env.QA_OUTPUT || 'qa-results');
await mkdir(dir,{recursive:true});
const browser = await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[];
const storageKey='glassroot-studio-v1';
const project=page=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),storageKey);
const button=(p,id)=>p.locator('#'+id);
async function openDetails(p,id){await button(p,id).evaluate(el=>{el.open=true;});}
async function revealSelectionDetails(p,id){const d=p.locator('#selection details').filter({has:button(p,id)});if(await d.count()&&await d.getAttribute('open')===null)await d.locator('summary').click();}
async function until(p,fn,arg,timeout=120000){await p.waitForFunction(fn,arg,{timeout});}
async function count(p,n){await until(p,n=>JSON.parse(localStorage.getItem('glassroot-studio-v1'))?.objects.filter(o=>o.type==='plant').length===n,n);}
async function waitText(p,id,re){await until(p,({id,source,flags})=>new RegExp(source,flags).test(document.getElementById(id)?.textContent||''),{id,source:re.source,flags:re.flags});}
async function start(p){await p.goto(base,{waitUntil:'domcontentloaded'});await button(p,'cv').waitFor({state:'visible'});await until(p,()=>document.getElementById('cv').width>100&&document.querySelectorAll('[data-plant-id]').length>100);}
async function clickWorld(p,x,y,width=100,depth=100){const box=await button(p,'cv').boundingBox();assert(box);const s=Math.max(.05,Math.min((box.width-60)/width,(box.height-60)/depth));await p.mouse.click(box.x+box.width/2+(x-width/2)*s,box.y+box.height/2+(y-depth/2)*s);}
async function load(p,m){await button(p,'file').setInputFiles({name:'qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(m))});await until(p,m=>{const saved=JSON.parse(localStorage.getItem('glassroot-studio-v1'));return saved?.width===m.width&&saved?.depth===m.depth&&saved?.objects.length===m.objects.length&&saved?.objects[0]?.id===m.objects[0]?.id;},m);}

// Preserve the historical small editor regression fixture independently of the showcase.
async function loadClassicGarden(p){await load(p,{"version":1,"width":100,"depth":100,"objects":[{"id":"classic-bench","type":"hard","kind":"bench","x":42,"y":76,"w":5,"h":2,"height":3,"angle":0},{"id":"classic-boulder","type":"hard","kind":"boulder","x":35,"y":69,"w":3,"h":2.5,"height":2,"angle":0},{"id":"classic-birdbath","type":"hard","kind":"birdbath","x":70,"y":62,"w":2,"h":2,"height":3,"angle":0},{"id":"classic-fence","type":"hard","kind":"woodfence","x":50,"y":5,"w":70,"h":0.35,"height":6,"angle":0},{"id":"classic-house","type":"house","x":25,"y":13,"w":50,"h":28,"height":12},{"id":"classic-path","type":"path","x":47,"y":41,"w":6,"h":59,"height":0},{"id":"classic-bed-a","type":"bed","points":[[12,46],[40,44],[43,67],[25,79],[10,70]]},{"id":"classic-bed-b","type":"bed","points":[[58,45],[88,43],[93,67],[77,82],[57,68]]},{"id":"classic-plant-0","type":"plant","species":"p1","x":16,"y":50,"w":3,"h":3,"height":4,"angle":0},{"id":"classic-plant-1","type":"plant","species":"p1","x":33,"y":51,"w":3,"h":3,"height":4,"angle":0},{"id":"classic-plant-2","type":"plant","species":"p0","x":20,"y":59,"w":1.5,"h":1.5,"height":3,"angle":0},{"id":"classic-plant-3","type":"plant","species":"p0","x":27,"y":64,"w":1.5,"h":1.5,"height":3,"angle":0},{"id":"classic-plant-4","type":"plant","species":"p2","x":35,"y":64,"w":1.5,"h":1.5,"height":2,"angle":0},{"id":"classic-plant-5","type":"plant","species":"p3","x":15,"y":67,"w":1.5,"h":1.5,"height":2,"angle":0},{"id":"classic-plant-6","type":"plant","species":"p4","x":19,"y":72,"w":2.5,"h":2.5,"height":0.75,"angle":0},{"id":"classic-plant-7","type":"plant","species":"p5","x":69,"y":52,"w":3,"h":3,"height":3,"angle":0},{"id":"classic-plant-8","type":"plant","species":"p6","x":81,"y":52,"w":3,"h":3,"height":3,"angle":0},{"id":"classic-plant-9","type":"plant","species":"p1","x":64,"y":63,"w":3,"h":3,"height":4,"angle":0},{"id":"classic-plant-10","type":"plant","species":"p2","x":79,"y":66,"w":1.5,"h":1.5,"height":2,"angle":0},{"id":"classic-plant-11","type":"plant","species":"p9","x":86,"y":61,"w":4,"h":4,"height":5.5,"angle":0},{"id":"classic-plant-12","type":"plant","species":"p3","x":74,"y":74,"w":1.5,"h":1.5,"height":2,"angle":0},{"id":"classic-plant-13","type":"plant","species":"p7","x":15,"y":88,"w":10,"h":10,"height":15,"angle":0},{"id":"classic-plant-14","type":"plant","species":"p8","x":85,"y":87,"w":30,"h":30,"height":30,"angle":0}]});}
async function download(p,selector,name){const event=p.waitForEvent('download',{timeout:120000});await p.locator(selector).click();const d=await event;const dest=resolve(dir,name);await d.saveAs(dest);assert.equal(await d.failure(),null);return dest;}
async function png(p,selector,name){const path=await download(p,selector,name);const b=await readFile(path);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert(b.readUInt32BE(16)>100&&b.readUInt32BE(20)>100);return {width:b.readUInt32BE(16),height:b.readUInt32BE(20),bytes:b.length};}
async function ready3(p,n,status='studioStatus',host='studioHost'){
  await until(p,({status,host,n})=>{const s=document.getElementById(status)?.textContent||'';return !!document.querySelector('#'+host+' canvas')&&s.includes(n.toLocaleString('en-US')+' plants ·')&&s.includes('draw calls');},{status,host,n});
  const s=await button(p,status).innerText();
  const t=Number(s.match(/([\d,]+) plant triangles/)?.[1].replaceAll(',',''));
  assert(Number.isFinite(t)&&t>=0&&t<=1800000,'Plant triangle budget: '+s);
  assert(n===0||t>0,'Expected visible plant geometry');
  return {status:s,triangles:t};
}
async function enter3(p,n){const t=performance.now();await button(p,'viewStudio').click();const info=await ready3(p,n);return {...info,firstRenderMs:Math.round(performance.now()-t)};}
async function screenshot(p,name){await p.screenshot({path:resolve(dir,name+'.png'),timeout:120000});}
function fixture(name,n,width,depth){
  // Fixed IDs, dimensions, order and seed-like angles; concept sizes, not botanical prescriptions.
  const ids=['p0','p1','p2','p3','p4','p5','p6','p7','p8','p9'];
  const objects=[
    {id:name+'-house',type:'house',x:width*.08,y:depth*.06,w:width*.18,h:depth*.12,height:12},
    {id:name+'-path',type:'path',x:width*.3,y:depth*.06,w:5,h:depth*.88,height:0,material:'dg'},
    {id:name+'-bench',type:'hard',kind:'bench',x:width*.32,y:depth*.25,w:5,h:2,height:3,angle:25},
    {id:name+'-berm',type:'terrain',kind:'berm',x:width*.72,y:depth*.18,w:18,h:16,height:2},
    {id:name+'-pond',type:'bed',feature:'pond',basinDepth:1.5,smooth:true,points:[[width*.65,depth*.4],[width*.85,depth*.4],[width*.87,depth*.58],[width*.68,depth*.62]]},
    {id:name+'-rain',type:'bed',feature:'rain',basinDepth:.5,smooth:true,points:[[width*.05,depth*.7],[width*.23,depth*.68],[width*.24,depth*.9],[width*.06,depth*.92]]}
  ];
  const cols=Math.ceil(Math.sqrt(n*width/depth)),rows=Math.ceil(n/cols);
  for(let i=0;i<n;i++){const col=i%cols,row=Math.floor(i/cols),w=[2,3,3,4,3,4,5,7,12,4][i%10];objects.push({id:name+'-p'+i,type:'plant',species:ids[i%10],x:width*(.04+.92*(col+.5)/cols),y:depth*(.2+.75*(row+.5)/rows),w,h:w,height:[3,5,2,2,3,4,4,8,10,3][i%10],angle:i*137.5%360});}
  return {version:1,width,depth,grade:{x:1,y:-1},objects};
}
function capture(p,errors,diagnostics){
  p.on('pageerror',e=>errors.push('pageerror: '+e.message));
  p.on('console',m=>{const text=m.text();if(/shader error|VALIDATE_STATUS.*false|THREE\.WebGLProgram.*error|context lost/i.test(text))errors.push('WebGL: '+text);else if(m.type()==='error'||m.type()==='warning')diagnostics.push(m.type()+': '+text);});
  p.on('requestfailed',r=>diagnostics.push('request: '+r.url()+' '+r.failure()?.errorText));
  p.on('dialog',d=>{errors.push('Unexpected '+d.type()+': '+d.message());void d.dismiss();});
}
async function run(name,fn){
  if(process.env.QA_FILTER&&!name.includes(process.env.QA_FILTER))return;
  const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1,acceptDownloads:true,locale:'en-US',reducedMotion:'no-preference'});
  context.setDefaultTimeout(120000);
  const errors=[],diagnostics=[],pages=[];
  context.on('page',p=>{pages.push(p);capture(p,errors,diagnostics);});
  const p=await context.newPage();
  const started=performance.now();
  const item={name,passed:false,errors,diagnostics};results.push(item);
  try{await start(p);item.metrics=await fn(p,context);assert.deepEqual(errors,[]);item.passed=true;}
  catch(e){item.failure=String(e.stack||e);for(const [i,q] of pages.entries())try{await screenshot(q,name+'-failure-'+i);}catch{}}
  finally{item.elapsedMs=Math.round(performance.now()-started);await context.close();await writeFile(resolve(dir,'results.json'),JSON.stringify(results,null,2));console.log((item.passed?'PASS ':'FAIL ')+name+' '+item.elapsedMs+' ms'+(item.failure?'\n'+item.failure:''));}
}
try{


await run('park-equipment-import-compatibility',async p=>{
 const m=await p.evaluate(()=>{
  const Y=window.StudioYardObjects,P=window.StudioPavilion;
  const kinds=['playhexlarge','playhexjunior','playroundaboutcanopy','playtrackride','playmoundtunnel','playagejunior','playagesenior','playswingmixed','parkrestroom','playdoublerocker','playmetallophone','playdrum'];
  const objects=kinds.map((kind,i)=>{const c=Y.catalog[kind];const o={id:'qa-park-'+i,type:'hard',kind,x:20+(i%4)*35,y:25+Math.floor(i/4)*25,w:c.w,h:c.h,height:c.height,angle:0};if(Y.themeKinds.includes(kind))o.playTheme='coastal';if(kind==='playswingmixed')o.swingSeats=['belt','belt','toddler','harness'];return o;});
  const canopy={id:'qa-canopy',type:'hard',kind:'pavilion',x:60,y:70,w:38,h:26,height:16,angle:0,pavilion:{roof:'hip',roofMaterial:'fabric',roofFinish:'blue',frame:'gray',columns:2,floor:'none'}};canopy.pavilion=P.normalize(canopy);objects.push(canopy);
  objects.push({id:'qa-turf',type:'bed',material:'playturfgreen',points:[[5,5],[10,5],[10,10],[5,10]],edging:{kind:'concretecurb',width:10/12,height:.05,piece:6,sideCount:4,sides:[0,1]}},{id:'qa-accent',type:'bed',material:'playturfyellow',points:[[10,5],[15,5],[15,10],[10,10]]});
  return {version:1,width:160,depth:140,objects,draftNotes:[{id:'qa-note',kind:'note',a:[5,5],text:'Synthetic import regression fixture'}],views:[{id:'qa-overview',name:'Overview',mode:'orbit',camera:{az:.5,el:1,dist:200,target:[0,0,0],walk:{x:10,y:10,yaw:0,pitch:0,height:5.5,step:1.5}},lighting:{style:'day',az:135,alt:50,exposure:1,shadows:true},month:3,detail:'standard',prototypes:true}]};
 });
 await load(p,m);assert.deepEqual((await project(p)).objects,m.objects);
 // Exercise the normal save/reopen path without touching private property data.
 await button(p,'file').setInputFiles({name:'park-roundtrip.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(await project(p)))});
 await waitText(p,'fileStatus',/Opened park-roundtrip.json/);
 await enter3(p,0);
 assert.deepEqual((await project(p)).objects,m.objects);
 return {objects:m.objects.length};
});

await run('seeded-meadow-shared-mesh-toggle',async p=>{
 const meadow={density:.8,grass:.7,height:2.5,patchiness:.55,seed:1220,savedStage:'3'};
 const seedMix={name:'Native American Seed — Pocket Prairie Mix',preset:'pocket',method:'hydroseed',basis:'product',rate:null,area:3600,rows:[]};
 const m={version:1,width:100,depth:100,objects:[{id:'seeded',type:'bed',material:'grass',points:[[10,10],[70,10],[70,70],[10,70]],meadow,seedMix}]};await load(p,m);await enter3(p,0);
 await button(p,'studioPrototypes').check();
 await until(p,()=>/[1-9]\d* shared meadow accents/.test(document.getElementById('studioStatus')?.textContent||''));
 const on=await button(p,'studioStatus').innerText();await screenshot(p,'shared-meadow-on');
 await button(p,'studioPrototypes').uncheck();await until(p,()=>!document.getElementById('studioStatus')?.textContent.includes('shared meadow accents'));
 assert.deepEqual((await project(p)).objects,m.objects);return {on};
});

await run('parking-builder-insert-and-undo',async p=>{
 const m={version:1,width:240,depth:180,objects:[]};await load(p,m);
 await openDetails(p,'toolsSurfaces');await button(p,'parkingTool').click();
 const dialog=p.getByRole('dialog').filter({hasText:'Parking Lot Builder'});
 await dialog.getByRole('button',{name:'Insert editable lot'}).click();
 await until(p,()=>JSON.parse(localStorage.getItem('glassroot-studio-v1')).objects.some(o=>o.material==='roadpaintblue'));
 const saved=await project(p);assert.equal(saved.objects.filter(o=>o.material==='roadpaintblue').length,2);assert.equal(saved.objects.filter(o=>o.material==='hardwoodmulch'&&!o.walkway).length,4);
 assert(saved.objects.every(o=>o.type==='bed'));await screenshot(p,'parking-builder-inserted');
 await button(p,'undo').click();await until(p,()=>JSON.parse(localStorage.getItem('glassroot-studio-v1')).objects.length===0);
 return {objects:saved.objects.length};
});

await run('growth-timeline-and-saved-project-safety',async p=>{
 const oak=JSON.parse(await readFile(new URL('../plant-growth/reviewed-profiles.json',import.meta.url),'utf8')).profiles.p8.design;
 const m={version:1,width:100,depth:100,objects:[
  {id:'growth-oak',type:'plant',species:'p8',x:25,y:60,w:40,h:40,height:40,angle:15},
  {id:'growth-sage',type:'plant',species:'p0',x:65,y:60,w:3,h:3,height:4,angle:0},
  {id:'growth-existing',type:'plant',species:'p8',x:80,y:80,w:12,h:12,height:15,angle:0,growth:{basis:'existing'}}
 ]};
 await load(p,m);const saved=await project(p);
 assert.equal(await button(p,'growthStage').inputValue(),'saved');
 const snapshots=[];
 for(const stage of ['0','1','3','5','10','mature','saved']){
  await button(p,'growthStage').selectOption(stage);
  assert.equal(await button(p,'studioGrowthStage').inputValue(),stage);
  const shot=await p.evaluate(()=>viewLayerSnapshot());snapshots.push(shot);
  assert.deepEqual(await project(p),saved);
  // Development and colony fill are transient render hints; existing trees stay fixed.
  assert.deepEqual(shot.objects[2],{...m.objects[2],development:1,colonyFill:0});
 }
 assert.equal(snapshots[0].objects[0].height,oak.initialHeight);
 assert(snapshots[4].objects[0].height<oak.height);
 assert.equal(snapshots[5].objects[0].height,oak.height);
 await button(p,'growthStage').selectOption('3');
 const shown=await p.evaluate(()=>viewLayerSnapshot());
 assert(shown.objects[0].height>snapshots[0].objects[0].height);
 await png(p,'#export','growth-year-3-plan.png');
 await clickWorld(p,25,60);
 const d=p.locator('#selection details').filter({hasText:'Plant growth'});await d.locator('summary').click();
 await button(p,'growthBasis').selectOption('installation');
 await button(p,'growth-targetSpread').fill('60');await button(p,'growth-targetSpread').dispatchEvent('change');
 assert.equal((await project(p)).objects[0].growth.targetSpread,60);
 assert.equal((await project(p)).objects[0].w,40);
 await button(p,'undo').click();assert.equal((await project(p)).objects[0].growth.targetSpread,undefined);
 await load(p,m);await until(p,()=>!JSON.parse(localStorage.getItem('glassroot-studio-v1')).objects[0].growth);await button(p,'growthStage').selectOption('3');await enter3(p,3);
 const camera=await p.evaluate(()=>studioSession.getCamera());
 await button(p,'studioGrowthStage').selectOption('10');await ready3(p,3);
 assert.equal(await button(p,'growthStage').inputValue(),'10');
 assert.deepEqual(await p.evaluate(()=>studioSession.getCamera()),camera);
 assert.deepEqual(await project(p),saved);
 await png(p,'#export','growth-year-10-3d.png');
 const path=await download(p,'#save','growth-project.json');
 assert.deepEqual(JSON.parse(await readFile(path,'utf8')),saved);
 await button(p,'studioClose').click();await button(p,'reportOpen').click();
 await waitText(p,'reportSheet',/Estimated growth.*Year 10/);
 await screenshot(p,'growth-year-10-proposal');
 return {stages:7,fixedExisting:true,unchangedProject:true,cameraRetained:true};
});

await run('growth-reviewed-small-plants',async p=>{
 const ids=['p4','p0','p1','tz-salvia-farinacea','tz-melampodium-leucanthum','tz-asclepias-tuberosa','tz-asclepias-asperula','tz-asclepias-viridis'];
 const m={version:1,width:100,depth:100,objects:ids.map((species,i)=>({id:'reviewed-'+i,type:'plant',species,x:20+(i%4)*20,y:30+Math.floor(i/4)*30,w:.5,h:.5,height:.25,angle:0}))};
 await load(p,m);const saved=await project(p),shots=[];
 for(const stage of ['0','1','3','5','10','mature']){await button(p,'growthStage').selectOption(stage);shots.push(await p.evaluate(()=>viewLayerSnapshot()));assert.deepEqual(await project(p),saved);}
 assert.equal(shots[1].objects[0].height,.5);
 assert.equal(shots[2].objects[0].height,.5);
 assert(shots[2].objects[0].w>shots[1].objects[0].w);
 assert.equal(shots[4].objects[0].w,5);
 assert.equal(shots[5].objects[2].w,3.5);
 assert.equal(shots[5].objects[4].height,.75);
 await clickWorld(p,20,30);await p.locator('#selection details').filter({hasText:'Plant growth'}).locator('summary').click();
 assert.equal(await button(p,'growthBasis').inputValue(),'profile');
 assert.match(await p.locator('#selection').innerText(),/Spreading mat/);
 assert.match(await p.locator('#selection').innerText(),/design allowance/);
 await button(p,'growthBasis').selectOption('target');
 assert.equal((await p.evaluate(()=>viewLayerSnapshot())).objects[0].w,.5);
 await button(p,'undo').click();assert.deepEqual(await project(p),saved);
 await button(p,'growthStage').selectOption('3');await enter3(p,8);
 const camera=await p.evaluate(()=>studioSession.getCamera());
 await button(p,'studioGrowthStage').selectOption('10');await ready3(p,8);
 assert.deepEqual(await p.evaluate(()=>studioSession.getCamera()),camera);
 await png(p,'#export','growth-reviewed-year10.png');
 const path=await download(p,'#save','growth-reviewed-project.json');assert.deepEqual(JSON.parse(await readFile(path,'utf8')),saved);
 await screenshot(p,'growth-reviewed-year10');return {reviewedSpecies:8,independentHeightSpread:true,preservedSavedGeometry:true};
});

await run('growth-published-profiles-and-new-placements',async p=>{
 // Synthetic fixture only: not source-reviewed botanical data and never published by this test.
 const entry={scientific:'Bouteloua curtipendula',habit:'QA fixture',reference:{height:[1,5],spread:null,foliage:null},design:{height:4,spread:3,initialHeight:.5,initialSpread:.5,heightYears:2,spreadYears:5},sources:[['Synthetic QA reference','https://example.invalid/qa']],note:'Synthetic fixture; stock size and years are assumptions.'};
 let requests=0;await p.route('**/plant-growth/reviewed-profiles.json',route=>{requests++;return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({schema:1,profiles:{p2:entry}})});});
 await p.reload();await until(p,()=>!!window.StudioGrowth.profiles.p2);
 await button(p,'tab-plants').click();await button(p,'openPlantCatalog').click();await button(p,'catalogSearch').fill('Sideoats');await p.locator('[data-catalog-id="p2"]').click();
 await clickWorld(p,30,30);await count(p,1);
 const first=(await project(p)).objects[0];assert.equal(first.growth.basis,'profile');assert.equal(first.height,4);assert.equal(first.w,3);
 const mass=await p.evaluate(()=>massPlan({id:'qa-bed',type:'bed',points:[[10,10],[20,10],[20,20],[10,20]]},{spacing:2,margin:0,pattern:'square',mix:[{id:'p2',pct:100}],avoid:false,vary:false,seed:42},[]));
 assert(mass.plants.length>0);assert(mass.plants.every(o=>o.growth.basis==='profile'));
 await enter3(p,1);await button(p,'studioMode').selectOption('place');
 await button(p,'catalogSearch').fill('Sideoats');await p.locator('[data-catalog-id="p2"]').click();
 const box=await p.locator('#studioHost canvas').boundingBox();assert(box);await p.mouse.click(box.x+box.width/2,box.y+box.height/2);await count(p,2);await ready3(p,2);
 assert((await project(p)).objects.every(o=>o.growth.basis==='profile'));
 await button(p,'studioGrowthStage').selectOption('3');await ready3(p,2);const saved=await project(p);
 await p.reload();await until(p,()=>!!window.StudioGrowth.profiles.p2);assert.deepEqual(await project(p),saved);assert(requests>=2);
 await button(p,'growthStage').selectOption('mature');const shown=await p.evaluate(()=>viewLayerSnapshot());assert(shown.objects.every(o=>o.height===4&&o.w===3));
 await screenshot(p,'growth-shared-profile-new-plants');return {individual2D:true,individual3D:true,massPlanting:true,registryReload:true,unchangedSavedProject:true};
});

await run('growth-mobile-controls',async p=>{
 await p.setViewportSize({width:390,height:844});await p.reload();
 await button(p,'growthStage').selectOption('1');
 assert.equal(await button(p,'growthStage').inputValue(),'1');
 assert.equal(await button(p,'studioGrowthStage').inputValue(),'1');
 await button(p,'seasonMonth').selectOption('6');
 assert.equal(await button(p,'growthStage').inputValue(),'1');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1),false);
 await screenshot(p,'growth-mobile-year-1');return {mobile:true,seasonIndependent:true};
});

await run('close-zoom-and-right-drag-orbit',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'pan-plant',type:'plant',species:'p1',x:50,y:50,w:3,h:3,height:4,angle:0}]};
 await load(p,m);await button(p,'planMove').click();await clickWorld(p,50,50);
 const b=await button(p,'cv').boundingBox(),x=b.x+b.width*.62,y=b.y+b.height*.60;
 async function dragRight(a,b,pan=false){if(pan)await p.keyboard.down('Shift');try{await p.mouse.move(a,b);await p.mouse.down({button:'right'});await p.mouse.move(a+45,b+30,{steps:6});await p.mouse.up({button:'right'});}finally{if(pan)await p.keyboard.up('Shift');}}
 await p.mouse.move(x+1,y);await p.mouse.move(x,y);const coord=await button(p,'coords').textContent();await dragRight(x,y);await p.mouse.move(x,y);assert.notEqual(await button(p,'coords').textContent(),coord);
 await p.mouse.move(x+1,y);await p.mouse.move(x,y);const anchored=await button(p,'coords').textContent();await button(p,'cv').evaluate((e,{x,y})=>{for(let i=0;i<40;i++)e.dispatchEvent(new WheelEvent('wheel',{deltaY:-120,clientX:x,clientY:y,bubbles:true,cancelable:true}));},{x,y});assert.equal(Number(await button(p,'zoom').inputValue()),15);await p.mouse.move(x+1,y);await p.mouse.move(x,y);assert.equal(await button(p,'coords').textContent(),anchored);assert.deepEqual((await project(p)).objects,m.objects);
 await openDetails(p,'siteNav');await button(p,'fit').click();await button(p,'siteNav').evaluate(e=>e.open=false);await enter3(p,1);await button(p,'studioPlantPick').selectOption('pan-plant');
 async function camera(name){await openDetails(p,'studioViewsPanel');await button(p,'studioViewName').fill(name);await button(p,'studioViewSave').click();const saved=(await project(p)).views.at(-1).camera;await button(p,'studioViewsPanel').evaluate(e=>e.open=false);return saved;}
 for(const mode of ['select','move','place','orbit']){
  await button(p,'studioMode').selectOption(mode);const before=await camera(mode+' before'),cv=await p.locator('#studioHost canvas').boundingBox();
  await dragRight(cv.x+cv.width*.5,cv.y+cv.height*.5);
  const after=await camera(mode+' orbit');assert.deepEqual(after.target,before.target);assert.notEqual(after.az,before.az);assert.equal(after.dist,before.dist);
  await dragRight(cv.x+cv.width*.5,cv.y+cv.height*.5,true);const pan=await camera(mode+' pan');assert.notDeepEqual(pan.target,after.target);assert.equal(pan.az,after.az);assert.equal(pan.el,after.el);assert.equal(pan.dist,after.dist);assert.deepEqual((await project(p)).objects,m.objects);
 }
 const c3=p.locator('#studioHost canvas');await c3.evaluate(e=>{const r=e.getBoundingClientRect();for(let i=0;i<40;i++)e.dispatchEvent(new WheelEvent('wheel',{deltaY:-120,clientX:r.left+r.width*.6,clientY:r.top+r.height*.5,bubbles:true,cancelable:true}));});const close=await camera('close zoom');assert.equal(close.dist,.5);assert.deepEqual((await project(p)).objects,m.objects);
 await button(p,'studioClose').click();await p.locator('.legacy-menu').evaluate(e=>e.open=true);await button(p,'view3').click();const c=await button(p,'cv').boundingBox(),cx=c.x+c.width/2,cy=c.y+c.height/2;const rotation=await button(p,'rotation').inputValue();await dragRight(cx,cy);assert.notEqual(await button(p,'rotation').inputValue(),rotation);assert.deepEqual((await project(p)).objects,m.objects);
 return {planZoom:15,planPan:true,cursorZoom:true,classicOrbit:true,studioModes:4,minimumDistance:close.dist,objectsUnchanged:true};
});

await run('adaptive-navigation-hold-and-restore',async p=>{
 const result=await p.evaluate(async()=>{
  const P=await import('./studio-performance.js?v=2-navigation');
  const full=P.navigationPolicy({plants:15000,mode:'full',moving:true,baseRatio:1.5}),rest=P.navigationPolicy({plants:15000,moving:false,baseRatio:1.5}),exported=P.navigationPolicy({plants:15000,mode:'fast',moving:true,exporting:true,baseRatio:1.5});
  const small=P.navigationPolicy({plants:100,moving:true}),large=P.navigationPolicy({plants:5000,moving:true}),extreme=P.navigationPolicy({plants:15000,moving:true}),mobile=P.navigationPolicy({plants:15000,moving:true,mobile:true});
  return {restore:[full,rest,exported].every(v=>v.ratio===1.5&&!v.reduced&&v.groundDetail),tiers:!small.reduced&&large.ratio===.65&&extreme.ratio===.55&&mobile.ratio===.5&&!large.groundDetail&&extreme.settleMs===300,drag:P.navigationDrag({moved:true,edit:false})&&P.navigationDrag({moved:true,walk:true})&&P.navigationDrag({moved:true,edit:true,pan:true})&&!P.navigationDrag({moved:true,edit:true,candidate:'plant'})&&!P.navigationDrag({moved:true,edit:true,mode:'place'})&&!P.navigationDrag({moved:false,edit:false})};
 });for(const [k,v] of Object.entries(result))assert(v,k);
 await load(p,fixture('nav-hold',1500,220,198));await enter3(p,1500);await openDetails(p,'studioPerformancePanel');await button(p,'studioPerformance').selectOption('fast');await button(p,'studioMode').selectOption('orbit');
 const cv=await p.locator('#studioHost canvas').elementHandle(),box=await p.locator('#studioHost canvas').boundingBox();assert(cv&&box);await p.mouse.move(box.x+box.width*.45,box.y+box.height*.45);await p.mouse.down();await p.mouse.move(box.x+box.width*.60,box.y+box.height*.52,{steps:4});
 await waitText(p,'studioStatus',/fast navigation/);await p.waitForTimeout(650);assert.match(await button(p,'studioStatus').textContent(),/fast navigation/);await p.mouse.up();await until(p,()=>{const s=document.getElementById('studioStatus').textContent;return s.includes('1,500 plants ·')&&!s.includes('fast navigation');});assert(await cv.evaluate(e=>e===document.querySelector('#studioHost canvas')));return {...result,canvasRetained:true};
});

await run('independent-dry-surface-layer',async p=>{
 const result=await p.evaluate(async()=>{
 const H=await import('./studio-hardscape.js?v=1480-feature-budgets'),bed={id:'bed',type:'bed',points:[[10,10],[30,10],[30,20],[10,20]],material:'mulch'},path={id:'path',type:'path',x:40,y:20,w:6,h:20,material:'concrete'},house={id:'house',type:'house',x:1,y:1,w:5,h:5,height:5},m={width:100,depth:100,objects:[house,bed,path]},set=patch=>({...m,objects:[house,{...bed,...patch},path]});
 const ordinary=[set({material:'gravel'}),set({points:[[10,10],[35,10],[30,25],[10,20]]}),set({edging:{kind:'steel'}}),set({groundHabitat:{coverage:'dense'}}),{...m,objects:[house,path]},{...m,objects:[house,bed,path,{...path,id:'path2',x:50}]}].every(n=>H.drySurfaceEdits(m,n)?.pavingChanged===false&&!!H.drySurfaceEdits(n,m));
 const paved=set({paving:{kind:'flagstone'}}),paving=H.drySurfaceEdits(m,paved)?.pavingChanged===true&&H.drySurfaceEdits(paved,m)?.pavingChanged===true;
 const wet={...m,objects:[...m.objects,{...bed,id:'pond',feature:'pond'}]},mixed=H.drySurfaceEdits(wet,{...wet,objects:wet.objects.map(o=>o.id==='bed'?{...o,material:'soil'}:o)})?.pavingChanged===false;
 const fallback=[H.drySurfaceEdits(wet,{...wet,objects:wet.objects.map(o=>o.id==='pond'?{...o,basinDepth:2}:o)}),H.drySurfaceEdits(m,set({feature:'rain'})),H.drySurfaceEdits(m,{...m,width:120}),H.drySurfaceEdits(m,{...m,objects:[{...house,x:2},bed,path]})].every(v=>v===null);
 const before=[100,1,0,2,2],after=[70,1,0,3,3],budget=JSON.stringify(H.replayFeatureBudget([80,2,0,2,2],before,after))===JSON.stringify([50,2,0,3,3])&&H.replayFeatureBudget([30,2,0,2,2],before,after)===null&&H.replayFeatureBudget([80,2,0,1,1],before,after)===null&&H.replayFeatureBudget([80,2,0,2,2],before,[100,2,1,2,2])===null;
 return {ordinary,paving,mixed,fallback,budget};
 });for(const [k,v] of Object.entries(result))assert(v,k);return result;
});

await run('mixed-water-dry-surface-editing',async p=>{
 const pond={id:'pond',type:'bed',feature:'pond',basinDepth:1.5,points:[[55,50],[75,50],[75,70],[55,70]]},bed={id:'bed',type:'bed',points:[[10,10],[25,10],[25,20],[10,20]],material:'gravel'},m={version:1,width:100,depth:100,objects:[pond,bed]};
 await load(p,m);await enter3(p,0);await p.locator('#surfaceSelectPanel').evaluate(e=>e.open=true);await button(p,'surfacePick').selectOption('bed');const canvas=await p.locator('#studioHost canvas').elementHandle();assert(canvas);
 await button(p,'surfaceCenterX').fill('25');await button(p,'surfaceCenterX').press('Tab');await waitText(p,'studioStatus',/1 surface layer refreshes/);assert.deepEqual((await project(p)).objects.find(o=>o.id==='pond'),pond);
 await button(p,'selectedSurface').selectOption('concrete');await waitText(p,'studioStatus',/2 surface layer refreshes/);assert(await canvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Dry edits retain the water scene canvas');await button(p,'undo').click();await waitText(p,'studioStatus',/3 surface layer refreshes/);assert.deepEqual((await project(p)).objects.find(o=>o.id==='pond'),pond);
 return {mixedRefreshes:3,pondUnchanged:true};
});

await run('independent-connected-structure-layer',async p=>{
 const result=await p.evaluate(async()=>{
  const H=await import('./studio-hardscape.js?v=1480-feature-budgets'),G=globalThis,F=G.StudioFurniture,A=G.StudioAssembly;
  const deck={id:'deck',type:'hard',kind:'deck',x:35,y:35,w:18,h:16,height:3,angle:0},chair={id:'chair',type:'hard',kind:'adirondack',x:35,y:35,w:2.8,h:3.2,height:3.2,angle:0},pergola={id:'pergola',type:'hard',kind:'pergola',x:35,y:35,w:12,h:12,height:9,angle:0,assembly:{mount:{deck:'deck',x:0,z:0,angle:0}}},crossing={id:'bridge',type:'hard',kind:'crossing',x:55,y:35,w:22,h:5,height:3,angle:0,assembly:{start:{deck:'deck',side:1,t:.5}}},house={id:'house',type:'house',x:1,y:1,w:10,h:10,height:10};
  const attached=F.attach(chair,deck),m={width:100,depth:100,objects:[house,deck,chair,pergola,crossing]};A.reconcile(m);F.reconcile(m);
  const edit=fn=>{const n=JSON.parse(JSON.stringify(m));fn(n);A.reconcile(n);F.reconcile(n);return n;},moved=edit(n=>{n.objects[1].x+=10;n.objects[1].y+=5;n.objects[1].angle=25;}),raised=edit(n=>{n.objects[1].height=5;}),deleted=edit(n=>{n.objects=n.objects.filter(o=>o.id!=='deck');});
  const safe=[moved,raised,deleted].every(n=>!!H.structureLayerEdits(m,n)&&!!H.structureLayerEdits(n,m)),chairMoved=moved.objects[2].x!==chair.x&&F.base(raised,raised.objects[2],()=>0)===5,pergolaMoved=moved.objects[3].x!==pergola.x&&A.mount(moved,moved.objects[3])?.deck.id==='deck',crossingLinked=!!A.anchor(moved,moved.objects[4].assembly.start);
  const light={id:'light',type:'hard',kind:'pathlight',x:35,y:35,w:.8,h:.8,height:2,angle:0,deckMount:{deck:'deck',x:0,z:0,angle:0}},withLight={...m,objects:[...m.objects,light]},raisedLight={...raised,objects:[...raised.objects,light]},orphan={...m,objects:m.objects.filter(o=>o.id!=='deck')},changedHouse={...moved,objects:moved.objects.map(o=>o.id==='house'?{...o,x:2}:o)};
  const fallback=[H.structureLayerEdits(withLight,raisedLight),H.structureLayerEdits(m,orphan),H.structureLayerEdits(m,changedHouse),H.structureLayerEdits(m,{...moved,grade:{x:3,y:0}})].every(v=>v===null);
  const catalog=['deck','crossing','pergola','gazebo','pavilion','shadesail'].every(kind=>{const o={...deck,id:kind,kind},a={...m,objects:[house,o]},b={...m,objects:[house,{...o,x:65,angle:33,height:4}]};return H.structureLayerEdits(a,b)?.changed===1&&H.structureLayerEdits(a,{...m,objects:[house]})?.removed===1;});
  return {attached,safe,chairMoved,pergolaMoved,crossingLinked,fallback,catalog};
 });for(const [key,pass] of Object.entries(result))assert(pass,key);return result;
});

await run('independent-wall-and-fence-layer',async p=>{
 const result=await p.evaluate(async()=>{
  const H=await import('./studio-hardscape.js?v=1480-feature-budgets'),R=globalThis.StudioWallRuns;
  const root={id:'run',type:'hard',kind:'fieldstoneborder',x:20,y:20,w:8,h:1,height:1,angle:0},sections=[{x:20,y:20,length:8,angle:0},{x:28,y:20,length:8,angle:0}],make=(points,ss,old=[])=>R.build(root,points,true,ss,()=> 'new-'+ss.length,old),run=make([[16,20],[32,20]],sections),fence={id:'f',type:'hard',kind:'hogpanel',x:40,y:40,w:12,h:.5,height:4,angle:0},other={id:'h',type:'house',x:1,y:1,w:5,h:5,height:5},m={width:100,depth:100,objects:[other,fence,...run]};
  const moved=JSON.parse(JSON.stringify(m));R.translate(moved,moved.objects[2],4,6);
  const resized={...m,objects:m.objects.map(o=>o.wallGroup?{...o,height:2}:o)},added={...m,objects:[...m.objects,{...fence,id:'f2',x:70}]},removed={...m,objects:[other,fence]},styled={...m,objects:m.objects.map(o=>o.id==='f'?{...o,fence:{gate:true,postMaterial:'metal'}}:o)},longer={...m,objects:[other,fence,...make([[16,20],[32,20],[40,26]],[...sections,{x:36,y:23,length:10,angle:37}],run)]};
  const valid=[moved,resized,added,removed,styled,longer].every(n=>!!H.wallLayerEdits(m,n)&&!!H.wallLayerEdits(n,m));
  const orphan={...m,objects:m.objects.filter(o=>o.id!=='run')},wrong={...m,objects:m.objects.map(o=>o.id==='h'?{...o,x:3}:o)},broken={...m,objects:m.objects.map(o=>o.wallGroup&&o.id!=='run'?{...o,height:3}:o)},attached={...m,objects:m.objects.map(o=>o.id==='f'?{...o,deckMount:{deck:'d'}}:o)};
  const fallback=[orphan,wrong,broken,attached,{...m,grade:{x:5,y:0}}].every(n=>H.wallLayerEdits(m,n)===null);
  const kinds=['woodfence','splitrail','cedarposts','ranchwire','hogpanel','wovenbranch','wirearch','boxtrellis','rusticlogborder','limestoneborder','sandstoneborder','wall','sandstonewall','fieldstoneborder','fieldstonewall','segmentalwall','smoothwall','tumbledwall','largeblockwall'];
  const catalog=kinds.every(kind=>{const o={...fence,id:kind,kind},a={...m,objects:[other,o]},b={...m,objects:[other,{...o,x:50,angle:45,height:3}]};return H.wallLayerEdits(a,b)?.changed===1&&H.wallLayerEdits(a,{...m,objects:[other]})?.removed===1;});
  return {valid,fallback,catalog};
 });for(const [key,pass] of Object.entries(result))assert(pass,key);return result;
});

await run('natural-stone-independent-editing',async p=>{
 const result=await p.evaluate(async()=>{
  const T=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js'),H=await import('./studio-hardscape.js?v=1480-feature-budgets'),S=await import('./studio-structure-materials.js?v=2');
  const kinds=['boulder','stepping','limestoneblock','sandstoneblock','limestoneslab','sandstoneslab','fieldstone','buriedslab','rockoutcrop','rockpile'],objects=kinds.map((kind,i)=>({id:'rock-'+i,type:'hard',kind,x:10+i*6,y:20,w:4,h:3,height:2,angle:31,...(i<2?{rockVariant:13}:{stone:i<6?{finish:'rough'}:{material:'limestone'}})})),m={width:100,depth:100,objects},world=(x,y,z=0)=>new T.Vector3(x,.02*x-.01*y+.001*x*y+z,y);
  const kitFor=model=>{const scene=new T.Scene(),geos=new Set(),mats=new Set(),geo=g=>{geos.add(g);return g;},mat=(color,extra)=>{const v=new T.MeshStandardMaterial({color,...extra});mats.add(v);return v;},box=geo(new T.BoxGeometry(1,1,1)),cylinder=geo(new T.CylinderGeometry(.5,.5,1,12)),layer=H.makeHardscapeLayer(T,{model,bedPoints:o=>o.points,geo,mat,releaseGeometry:g=>{geos.delete(g);g.dispose();},releaseMaterial:m=>{mats.delete(m);m.dispose();},world,box,cylinder,shadowOn:true,structureModule:S});scene.add(layer.group);return {layer,dispose(){layer.dispose();for(const g of geos)g.dispose();for(const v of mats)v.dispose();}};};
  const moved={...m,objects:objects.map((o,i)=>i<6?{...o,x:o.x+2,y:32,angle:111,w:6,h:4,height:3}:o)},plan=H.hardscapeTransforms(m,moved),a=kitFor(m),b=kitFor(moved);
  const snapshots=layer=>layer.group.children.filter(o=>o.isInstancedMesh).map(o=>({matrices:Array.from(o.instanceMatrix.array),colors:Array.from(o.instanceColor?.array||[]),positions:Array.from(o.geometry.attributes.position.array)}));
  const original=a.layer.group.children.slice(),accepted=!!plan&&plan.length===6&&a.layer.kit.transformObjects(plan),A=snapshots(a.layer),B=snapshots(b.layer),matrixEqual=A.length===B.length&&A.every((o,i)=>o.matrices.length===B[i].matrices.length&&o.matrices.every((v,j)=>Math.abs(v-B[i].matrices[j])<1e-5)&&JSON.stringify(o.colors)===JSON.stringify(B[i].colors)&&JSON.stringify(o.positions)===JSON.stringify(B[i].positions)),meshesRetained=original.every((o,i)=>a.layer.group.children[i]===o);
  const changed={...moved,objects:moved.objects.map((o,i)=>i===0?{...o,rockVariant:3}:i>=6?{...o,x:o.x+3,y:40,stone:{...o.stone,material:'sandstone'}}:o)},layerPlan=H.stoneLayerEdits(moved,changed),d=kitFor(changed),e=kitFor(changed);
  const deterministic=JSON.stringify(snapshots(d.layer))===JSON.stringify(snapshots(e.layer))&&d.layer.group.children.filter(o=>!o.isInstancedMesh).every((o,i)=>JSON.stringify(Array.from(o.geometry.attributes.position.array))===JSON.stringify(Array.from(e.layer.group.children.filter(o=>!o.isInstancedMesh)[i].geometry.attributes.position.array)));
  const membership=kinds.every((kind,i)=>H.hardscapeMembership(m,{...m,objects:objects.filter((_,j)=>j!==i)})?.removed===1);
  const fallback=H.stoneLayerEdits(moved,{...changed,width:101})===null&&H.stoneLayerEdits(moved,{...changed,objects:changed.objects.map((o,i)=>i===0?{...o,wallGroup:'run'}:o)})===null&&H.hardscapeTransforms(moved,changed)===null;
  a.dispose();b.dispose();d.dispose();e.dispose();return {accepted,matrixEqual,meshesRetained,layerPlan:layerPlan?.changed===5,deterministic,membership,fallback};
 });for(const [key,pass] of Object.entries(result))assert(pass,key);return result;
});

await run('hardscape-layer-membership',async p=>{
 const result=await p.evaluate(async()=>{
  const T=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js'),H=await import('./studio-hardscape.js?v=1480-feature-budgets'),S=await import('./studio-structure-materials.js?v=2');
  const bench={id:'bench',type:'hard',kind:'bench',x:10,y:12,w:5,h:2,height:3,angle:35},bin={id:'bin',type:'hard',kind:'trashcart',x:21,y:20,w:2.2,h:2.6,height:3.7,angle:0},m={width:100,depth:100,objects:[bench]},added={...m,objects:[bench,bin]};
  const plan=H.hardscapeMembership(m,added),reverse=H.hardscapeMembership(added,m),fallback=H.hardscapeMembership(m,{...m,objects:[{...bench,x:12},bin]})===null&&H.hardscapeMembership(m,{...m,objects:[bench,{...bin,kind:'deck'}]})===null&&H.hardscapeMembership(m,{...added,width:200})===null;
  const scene=new T.Scene(),geoSet=new Set(),matSet=new Set(),geo=g=>{geoSet.add(g);return g;},mat=(color,extra)=>{const a=new T.MeshStandardMaterial({color,...extra});matSet.add(a);return a;},box=geo(new T.BoxGeometry(1,1,1)),cylinder=geo(new T.CylinderGeometry(.5,.5,1,12)),retained=new T.Mesh(box,mat('#ffffff'));scene.add(retained);
  const build=model=>H.makeHardscapeLayer(T,{model,bedPoints:o=>o.points,geo,mat,releaseGeometry:g=>{geoSet.delete(g);g.dispose();},releaseMaterial:m=>{matSet.delete(m);m.dispose();},world:(x,y,z=0)=>new T.Vector3(x,.01*x+z,y),box,cylinder,shadowOn:true,structureModule:S});
  let layer=build(m);scene.add(layer.group);const baseParts=layer.parts,baseGeo=geoSet.size,baseMat=matSet.size;let countOk=true,retainedOk=true,resourcesOk=true;
  for(let i=0;i<4;i++){const a=build(added);layer.dispose();scene.add(a.group);countOk&&=a.count===2&&a.parts>baseParts;layer=build(m);a.dispose();scene.add(layer.group);countOk&&=layer.count===1&&layer.parts===baseParts;retainedOk&&=scene.children.includes(retained)&&geoSet.has(box)&&geoSet.has(cylinder);resourcesOk&&=geoSet.size===baseGeo&&matSet.size===baseMat;}
  layer.dispose();const releaseOk=geoSet.size===2&&matSet.size===1&&scene.children.length===1;for(const g of geoSet)g.dispose();for(const v of matSet)v.dispose();
  return {plan:plan?.added===1&&plan.removed===0,reverse:reverse?.removed===1&&reverse.added===0,fallback,countOk,retainedOk,resourcesOk,releaseOk};
 });for(const [key,pass] of Object.entries(result))assert(pass,key);return result;
});

await run('hardscape-in-place-transforms',async p=>{
 const result=await p.evaluate(async()=>{
  const T=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js'),H=await import('./studio-hardscape.js?v=1480-feature-budgets'),G=await import('./studio-ground-detail.js?v=5-exclusions'),S=await import('./studio-structure-materials.js?v=2');
  const bench={id:'bench',type:'hard',kind:'bench',x:10,y:12,w:5,h:2,height:3,angle:35},bin={id:'bin',type:'hard',kind:'trashcart',x:21,y:20,w:2.2,h:2.6,height:3.7,angle:0},model={width:100,depth:100,objects:[bench,bin]},moved={...bench,x:42,y:36},rotated={...moved,angle:128},scaled={...rotated,w:10,h:4,height:6},next={...model,objects:[moved,bin]};
  const world=(x,y,z=0)=>new T.Vector3(x,.04*x-.02*y+z,y);
  const kitFor=(m,batchOpaque)=>{const scene=new T.Scene(),geos=new Set(),mats=new Set(),geo=g=>{geos.add(g);return g;},mat=(color,extra)=>{const v=new T.MeshStandardMaterial({color,...extra});mats.add(v);return v;},box=geo(new T.BoxGeometry(1,1,1)),cylinder=geo(new T.CylinderGeometry(.5,.5,1,12)),kit=H.makeHardscapeRenderer(T,{mat,geo,world,box,cylinder,scene,shadowOn:true,model:m,structureModule:S,batchOpaque});m.objects.forEach(o=>kit.add(o,true));kit.finish();return {scene,kit,dispose(){scene.traverse(o=>{if(o.isInstancedMesh)o.dispose();});for(const g of geos)g.dispose();for(const m of mats)m.dispose();}};};
  const results={};for(const batchOpaque of [true,false]){const a=kitFor(model,batchOpaque),original=[...a.scene.children],geometries=original.map(o=>o.geometry),snapshot=()=>a.scene.children.map(o=>Array.from(o.instanceMatrix.array));
   let previous=model;for(const [label,object] of [['move',moved],['rotation',rotated],['resize',scaled],['undo',bench]]){const target={...model,objects:[object,bin]},plan=H.hardscapeTransforms(previous,target),b=kitFor(target,batchOpaque);const accepted=!!plan?.length&&a.kit.transformObjects(plan),sameMeshes=original.every((o,i)=>a.scene.children[i]===o&&o.geometry===geometries[i]),matrixEqual=a.scene.children.length===b.scene.children.length&&a.scene.children.every((o,i)=>Array.from(o.instanceMatrix.array).every((v,j)=>Math.abs(v-b.scene.children[i].instanceMatrix.array[j])<1e-5));results[label+'-'+batchOpaque]=accepted&&sameMeshes&&matrixEqual;b.dispose();previous=target;}
   const before=JSON.stringify(snapshot()),extreme={...bench,w:.2,h:12};results['atomicFallback-'+batchOpaque]=!a.kit.transformObjects([{...bin,x:50},extreme])&&JSON.stringify(snapshot())===before;results['bounds-'+batchOpaque]=a.scene.children.every(o=>!!o.boundingSphere&&Number.isFinite(o.boundingSphere.radius));a.dispose();
  }
  const fallback=H.hardscapeTransforms(model,{...model,objects:[bin]})===null&&H.hardscapeTransforms(model,{...model,width:120})===null&&H.hardscapeTransforms(model,{...model,objects:[{...bench,deckMount:{deck:'d'}},bin]})===null&&H.hardscapeTransforms({...model,objects:[{...bench,assembly:{group:'g'}},bin]},{...model,objects:[{...moved,assembly:{group:'g'}},bin]})===null&&H.hardscapeTransforms(model,{...model,objects:[{...bench,w:0},bin]})===null;
  const exclusions=G.groundExclusions(next.objects,o=>o.points),footprintMoved=exclusions[0].loX>35;
  return {...results,fallback,footprintMoved};
 });for(const [key,pass] of Object.entries(result))assert(pass,key);return result;
});

await run('ground-contact-cache',async p=>{
 const result=await p.evaluate(async()=>{
  const T=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js'),G=await import('./studio-ground-detail.js?v=4-contact-cache');
  const scene=new T.Scene(),geometries=new Set(),materials=new Set(),textures=new Set();let releases=0;
  const plant={type:'plant',id:'p',species:'p1',x:20,y:20,w:4,h:4,height:5,angle:0},model={width:100,depth:100,objects:[plant]};
  const kit=G.makeGroundDetail(T,{geo:g=>{geometries.add(g);return g;},releaseGeometry:g=>{releases++;geometries.delete(g);g.dispose();},mat:(color,extra)=>{const m=new T.MeshStandardMaterial({color,...extra});materials.add(m);return m;},materials,textures,scene,world:(x,y,z=0)=>new T.Vector3(x,z,y),model,helpers:{bedPoints:o=>o.points}});
  const contact=()=>scene.children.find(o=>o.renderOrder===110);
  const first=contact();kit.refreshContacts([{...plant,height:9,species:'p2'}]);const metadataReuse=contact()===first&&releases===0;
  const moved={...plant,x:25};kit.refreshContacts([moved]);const second=contact(),moveRebuild=second!==first&&releases===1;
  const before=Array.from(second.geometry.attributes.position.array);
  const resized={...moved,w:6};kit.refreshContacts([resized]);const third=contact(),sizeRebuild=third!==second&&releases===2&&JSON.stringify(before)!==JSON.stringify(Array.from(third.geometry.attributes.position.array));
  kit.refreshContacts([{...resized,angle:45}]);const fourth=contact(),angleRebuild=fourth!==third&&releases===3;
  kit.refreshContacts([]);const removalRebuild=contact()!==fourth&&releases===4&&kit.contactCount===0;
  for(const m of scene.children)if(m.isInstancedMesh)m.dispose();for(const g of geometries)g.dispose();for(const m of materials)m.dispose();for(const t of textures)t.dispose();
  return {metadataReuse,moveRebuild,sizeRebuild,angleRebuild,removalRebuild};
 });for(const [key,pass] of Object.entries(result))assert(pass,key);return result;
});

await run('hardscape-batching-equivalence',async p=>{
 const objects=[];for(let i=0;i<32;i++)objects.push({id:'stone-'+i,type:'hard',kind:'fieldstoneborder',x:12+(i%8)*7,y:15+Math.floor(i/8)*6,w:5,h:.8,height:.55,angle:i%2?5:0});
 for(let i=0;i<16;i++)objects.push({id:'boulder-'+i,type:'hard',kind:'boulder',x:12+i%8*7,y:46+Math.floor(i/8)*6,w:2.5,h:2,height:1.5,angle:i*13,rockVariant:i%4});
 for(let i=0;i<6;i++)objects.push({id:'bench-'+i,type:'hard',kind:'bench',x:12+i*8,y:68,w:5,h:2,height:3,angle:i*11});
 objects.push({id:'greenhouse',type:'hard',kind:'greenhouse',x:72,y:42,w:12,h:20,height:10,angle:15});
 for(let i=0;i<3;i++){objects.push({id:'deck-'+i,type:'hard',kind:'deck',x:22+i*24,y:84,w:12,h:8,height:2,angle:i*9});objects.push({id:'pergola-'+i,type:'hard',kind:'pergola',x:22+i*24,y:84,w:10,h:7,height:8,angle:i*9,pergola:await p.evaluate(()=>window.StudioPergola.normalize({pergola:{frame:'cedar',timber:'grain'}}))});}
 const m={version:1,width:100,depth:100,grade:{x:0,y:0},objects};await load(p,m);
 const stats=await p.evaluate(async model=>{
   const T=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js'),H=await import('./studio-hardscape.js?v=1472-structures'),S=await import('./studio-structure-materials.js?v=2');
   function collect(enabled){const scene=new T.Scene(),geometries=new Set(),materials=new Set(),geo=g=>{geometries.add(g);return g;},mat=(color,extra)=>{const m=new T.MeshStandardMaterial({color,...extra});materials.add(m);return m;},box=geo(new T.BoxGeometry(1,1,1)),cylinder=geo(new T.CylinderGeometry(.5,.5,1,16)),kit=H.makeHardscapeRenderer(T,{mat,geo,world:(x,y,z=0)=>new T.Vector3(x,z,y),box,cylinder,scene,shadowOn:true,structureModule:S,model,batchOpaque:enabled});
   for(const o of model.objects)kit.add(o,true);const count=kit.finish(),batches=kit.batching,instances=[],triangles=[],matrix=new T.Matrix4(),tint=new T.Color(),round=v=>Math.round(v*1e6)/1e6;
   for(const mesh of scene.children){if(mesh.isInstancedMesh){for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,matrix);tint.copy(mesh.material.color);if(mesh.instanceColor){const c=new T.Color();mesh.getColorAt(i,c);tint.multiply(c);}instances.push(JSON.stringify([mesh.geometry.attributes.position.count,mesh.geometry.index?.count||0,...matrix.elements.map(round),tint.getHexString(),mesh.material.opacity,mesh.material.roughness,mesh.material.side,mesh.castShadow,mesh.receiveShadow]));}}else{const g=mesh.geometry,a=g.attributes;mesh.updateMatrix();for(let i=0;i<a.position.count;i+=3){const data=[...mesh.matrix.elements.map(round),mesh.material.color.getHexString(),mesh.material.roughness,mesh.material.side];for(const k of ['position','normal','color','uv']){const b=a[k];if(b)data.push(...b.array.slice(i*b.itemSize,(i+3)*b.itemSize));}triangles.push(JSON.stringify(data));}}}
   for(const g of geometries)g.dispose();for(const material of materials)material.dispose();return {count,batches,instances:instances.sort(),triangles:triangles.sort()};}
   const a=collect(false),b=collect(true);return {legacy:a.batches,optimized:b.batches,parts:[a.count,b.count],instancesEqual:JSON.stringify(a.instances)===JSON.stringify(b.instances),trianglesEqual:JSON.stringify(a.triangles)===JSON.stringify(b.triangles),instances:a.instances.length,triangles:a.triangles.length};
 },m);
 assert.equal(stats.parts[0],stats.parts[1]);assert(stats.instancesEqual,'Instance transform/tint/opacity/shadow equivalence');assert(stats.trianglesEqual,'Exact static triangle attribute equivalence');assert(stats.optimized.actual<stats.legacy.actual);assert(stats.optimized.fieldBatches<stats.legacy.fieldBatches);assert(stats.optimized.structureBatches<stats.legacy.structureBatches);assert.equal(stats.optimized.structureInstances,stats.legacy.structureInstances);
 const optimized=await enter3(p,0);await screenshot(p,'hardscape-batched');await button(p,'studioClose').click();const url=new URL(base);url.searchParams.set('qaHardscape','legacy');await p.goto(url.href);await button(p,'cv').waitFor({state:'visible'});const legacy=await enter3(p,0);await screenshot(p,'hardscape-legacy');assert.deepEqual((await project(p)).objects,m.objects);
 return {...stats,legacyRender:legacy,optimizedRender:optimized};
});

await run('protected-autosave-recovery',async p=>{
 const damaged='{"version":1,"objects":[';
 await p.evaluate(raw=>localStorage.setItem('glassroot-studio-v1',raw),damaged);await p.reload();await waitText(p,'saved',/protected/i);
 const m={version:1,width:100,depth:100,objects:[{id:'recovery-bench',type:'hard',kind:'bench',x:50,y:50,w:5,h:2,height:3,angle:0}]};
 await button(p,'file').setInputFiles({name:'recovery-test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(m))});await waitText(p,'fileStatus',/Opened recovery-test/);assert.equal(await p.evaluate(()=>localStorage.getItem('glassroot-studio-v1')),damaged);
 await button(p,'recoveryOpen').click();await button(p,'projectRecovery').waitFor({state:'visible'});assert(await button(p,'recoveryReplace').isDisabled());const stored=await download(p,'#recoveryDownloadStored','protected-autosave.json');assert.equal(await readFile(stored,'utf8'),damaged);
 await button(p,'recoveryConfirm').check();await button(p,'recoveryReplace').click();await waitText(p,'saved',/Saved locally/);assert.deepEqual((await project(p)).objects,m.objects);await button(p,'recoveryClose').click();await p.reload();assert.deepEqual((await project(p)).objects,m.objects);return {damagedBytesPreserved:true,explicitReplacement:true,reload:true};
});

await run('autosave-cross-tab-and-quota',async(p,context)=>{
 const a={version:1,width:100,depth:100,objects:[]};await load(p,a);
 const other=await context.newPage();await start(other);const b={...a,width:110};await load(other,b);await waitText(p,'saved',/protected/i);await button(p,'recoveryOpen').click();await button(p,'recoveryRetry').click();assert.equal((await project(p)).width,110);await button(p,'recoveryConfirm').check();await button(p,'recoveryReplace').click();await waitText(p,'saved',/Saved locally/);assert.equal((await project(p)).width,100);await button(p,'recoveryClose').click();await other.close();
 await p.evaluate(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='glassroot-studio-v1')throw new DOMException('QA quota simulation','QuotaExceededError');return original.call(this,k,v);};window.__qaRestoreStorage=()=>{Storage.prototype.setItem=original;};});
 const c={...a,width:120};await button(p,'file').setInputFiles({name:'quota-test.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(c))});await waitText(p,'saved',/unavailable/i);assert.equal((await project(p)).width,100);await p.evaluate(()=>window.__qaRestoreStorage());await button(p,'recoveryOpen').click();await button(p,'recoveryRetry').click();await waitText(p,'saved',/Saved locally/);assert.equal((await project(p)).width,120);await button(p,'recoveryClose').click();return {crossTabProtected:true,quotaPreserved:true,retry:true};
});

await run('saved-view-rename-html-dialog',async p=>{
 await loadClassicGarden(p);await enter3(p,15);await p.locator('#studioViewsPanel > summary').click();
 await p.getByRole('textbox',{name:'Name this view',exact:true}).fill('QA original');await button(p,'studioViewSave').click();
 const original=(await project(p)).views;assert.equal(original.length,1);
 await button(p,'studioViewRename').click();const d=p.getByRole('dialog',{name:'Rename viewpoint',exact:true});await d.waitFor({state:'visible'});
 await d.getByRole('textbox',{name:'Viewpoint name',exact:true}).fill('QA renamed');await d.getByRole('button',{name:'Rename view',exact:true}).click();
 const renamed=(await project(p)).views;assert.equal(renamed[0].name,'QA renamed');assert.equal(renamed[0].id,original[0].id);assert.deepEqual(renamed[0].camera,original[0].camera);
 await button(p,'undo').click();assert.deepEqual((await project(p)).views,original);await button(p,'redo').click();assert.deepEqual((await project(p)).views,renamed);
 await button(p,'studioViewRename').click();await d.getByRole('textbox',{name:'Viewpoint name',exact:true}).fill('discard');await d.getByRole('button',{name:'Cancel',exact:true}).click();assert.deepEqual((await project(p)).views,renamed);
 await button(p,'studioViewRename').click();await d.getByRole('textbox',{name:'Viewpoint name',exact:true}).press('Escape');assert.deepEqual((await project(p)).views,renamed);
 await p.reload();assert.deepEqual((await project(p)).views,renamed);await screenshot(p,'saved-view-rename-result');return {identityAndCameraPreserved:true,undoRedo:true,cancelEscape:true};
});

await run('aerial-calibration-html-dialog',async p=>{
 await load(p,{version:1,width:100,depth:100,objects:[]});
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000"><rect width="1000" height="1000" fill="#aabb88"/><path d="M200 200H800" stroke="#333" stroke-width="8"/></svg>';
 await button(p,'aerialFile').setInputFiles({name:'qa-reference.svg',mimeType:'image/svg+xml',buffer:Buffer.from(svg)});
 await until(p,()=>!!JSON.parse(localStorage.getItem('glassroot-studio-v1'))?.aerial);
 await clickWorld(p,20,20);await clickWorld(p,80,20);
 const d=p.getByRole('dialog',{name:'Calibrate aerial image'});await d.waitFor({state:'visible'});
 await d.getByRole('spinbutton',{name:'Known distance (ft)',exact:true}).fill('30');await d.getByRole('button',{name:'Apply scale',exact:true}).click();
 let m=await project(p);assert(Math.abs(m.aerial.w-50)<.01&&Math.abs(m.aerial.h-50)<.01);assert(Math.abs(m.aerial.x-10)<.01&&Math.abs(m.aerial.y-10)<.01);
 const original=m.aerial;await openDetails(p,'toolsEdit');await p.locator('[data-tool="calibrate"]').click();await clickWorld(p,15,15);await clickWorld(p,30,15);await d.waitFor({state:'visible'});await d.getByRole('button',{name:'Cancel',exact:true}).click();assert.deepEqual((await project(p)).aerial,original);
 await p.reload();assert.deepEqual((await project(p)).aerial,original);await screenshot(p,'aerial-calibration-dialog-result');return {width:m.aerial.w,height:m.aerial.h,anchored:true,cancelPreservedImage:true};
});

await run('accessible-object-dimensions',async p=>{
 await loadClassicGarden(p);await clickWorld(p,42,76);
 for(const name of ['X position (ft)','Y position (ft)','Width (ft)','Depth (ft)','Height (ft)','Rotation (degrees)'])assert.equal(await p.getByRole('spinbutton',{name,exact:true}).count(),1);
 const width=p.getByRole('spinbutton',{name:'Width (ft)',exact:true});await width.fill('7');await width.press('Tab');
 assert.equal((await project(p)).objects.find(o=>o.id==='classic-bench').w,7);await button(p,'undo').click();assert.equal((await project(p)).objects.find(o=>o.id==='classic-bench').w,5);return {namedFields:6,editedAndUndone:true};
});
await run('pond-preview-without-obstructing-scenery',async p=>{
 await load(p,{version:1,width:100,depth:100,objects:[]});await enter3(p,0);await button(p,'studioPondBuilder').click();
 const d=p.getByRole('dialog',{name:'Water Feature Studio'});await d.waitFor({state:'visible'});
 await until(p,()=>{const s=document.querySelector('#pondBuilderDialog [role=status]')?.textContent||'';return s.includes('draw calls')&&s.includes('ponds');},null);
 const status=await d.getByRole('status').innerText();assert(!/[1-9][0-9]* scenic trees/.test(status));
 await screenshot(p,'isolated-pond-preview');await d.getByRole('button',{name:'Cancel',exact:true}).click();assert.equal((await project(p)).objects.length,0);return {status,cancelPreservedProject:true};
});

await run('responsive-canvas-after-resize',async p=>{
  await loadClassicGarden(p);
  const before=await project(p);
  await button(p,'toggleWorkspace').click();
  const sizes=[[390,844],[844,390],[768,1024],[1024,768],[1366,768],[1920,1080]];
  const metrics=[];
  for(const [width,height] of sizes){
    await p.setViewportSize({width,height});
    await until(p,()=>{const c=document.getElementById('canvaswrap').getBoundingClientRect(),l=document.getElementById('workspaceLayout').getBoundingClientRect();return c.height>=100&&c.height<=l.height+1;},null,10000);
    const rect=await button(p,'canvaswrap').boundingBox();
    metrics.push({width,height,canvasWidth:rect.width,canvasHeight:rect.height});
  }
  assert.deepEqual((await project(p)).objects,before.objects,'Resizing must preserve geometry');
  await screenshot(p,'responsive-resize-desktop');
  return metrics;
});

await run('editable-curved-wall-assembly',async p=>{
 await load(p,{version:1,width:100,depth:100,objects:[{id:'old',type:'hard',kind:'fieldstoneborder',x:80,y:80,w:4,h:.5,height:.4,angle:0}]});await button(p,'tab-hard').click();await button(p,'hardscapeType').selectOption('fieldstoneborder');await button(p,'placeHardscape').click();await button(p,'stoneDrawMode').selectOption('curve');await clickWorld(p,15,25);await clickWorld(p,35,25);await clickWorld(p,50,45);await button(p,'finish').click();const first=await project(p),root=first.objects.find(o=>o.wallPath);assert(root);assert.equal(root.wallPath.points.length,3);assert(first.objects.filter(o=>o.wallGroup===root.id).length>2);await button(p,'wall-run-height').fill('1.2');await button(p,'wall-run-height').press('Tab');assert((await project(p)).objects.filter(o=>o.wallGroup===root.id).every(o=>o.height===1.2));await button(p,'wall-edit-points').click();await button(p,'addVertex').click();await clickWorld(p,25,25);assert.equal((await project(p)).objects.find(o=>o.id===root.id).wallPath.points.length,4);await p.reload();const saved=await project(p);assert.equal(saved.objects.find(o=>o.id===root.id).wallPath.points.length,4);assert.deepEqual(saved.objects.find(o=>o.id==='old'),first.objects.find(o=>o.id==='old'));await enter3(p,0);await button(p,'studioMode').selectOption('select');await button(p,'studioPlantPick').selectOption(root.id);const canvas=await p.locator('#studioHost canvas').elementHandle();assert(canvas);await button(p,'wall-run-height').fill('1.5');await button(p,'wall-run-height').press('Tab');await waitText(p,'studioStatus',/1 hardscape layer refreshes/);assert((await project(p)).objects.filter(o=>o.wallGroup===root.id).every(o=>o.height===1.5));assert(await canvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Wall height edit retains canvas');await button(p,'wall-duplicate').click();await waitText(p,'studioStatus',/2 hardscape layer refreshes/);assert.equal((await project(p)).objects.filter(o=>o.wallPath).length,2);await button(p,'undo').click();await waitText(p,'studioStatus',/3 hardscape layer refreshes/);assert.equal((await project(p)).objects.filter(o=>o.wallPath).length,1);assert(await canvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Wall duplication and undo retain canvas');return {wallSections:saved.objects.filter(o=>o.wallGroup===root.id).length,independentRefreshes:3};
});
await run('editor-roundtrip',async p=>{
  await loadClassicGarden(p);await count(p,15);
  await p.locator('[data-tool="plant"]').click();await button(p,'catalogCurrent').click();await clickWorld(p,50,50);await count(p,16);
  await p.locator('[data-tool="select"]').click();await clickWorld(p,50,50);
  const field=p.locator('#selection .field').filter({hasText:'Rotation (degrees)'}).locator('input');
  await field.fill('45');await field.press('Tab');
  const plant=(await project(p)).objects.at(-1);assert.equal(plant.angle,45);
  const box=await button(p,'cv').boundingBox();const s=Math.min((box.width-60)/100,(box.height-60)/100);
  await button(p,'planMove').click();await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.mouse.move(box.x+box.width/2+8*s,box.y+box.height/2+4*s,{steps:5});await p.mouse.up();
  const moved=(await project(p)).objects.find(o=>o.id===plant.id);assert(Math.abs(moved.x-58)<=1&&Math.abs(moved.y-54)<=1);
  await p.locator('#selection').getByRole('button',{name:'Duplicate',exact:true}).click();await count(p,17);
  await p.locator('#selection').getByRole('button',{name:'Delete',exact:true}).click();await count(p,16);
  await button(p,'undo').click();await count(p,17);await button(p,'redo').click();await count(p,16);
  const saved=JSON.parse(await readFile(await download(p,'#save','roundtrip.json'),'utf8'));assert.equal(saved.objects.length,(await project(p)).objects.length);
  assert.match(await button(p,'fileStatus').innerText(),/Download requested: glass-root-project\.json/);
  await p.reload();await count(p,16);await load(p,saved);assert.deepEqual(await project(p),saved);
  await p.locator('.legacy-menu summary').click();await button(p,'view3').click();assert(await button(p,'view3').evaluate(e=>e.classList.contains('active')));
  await button(p,'view2').click();await screenshot(p,'editor-roundtrip');return {plants:16};
});
await run('rain-garden-mass-planting',async p=>{
  await p.locator('#toolsTerrain summary').click();await p.locator('[data-tool="water"]').click();await button(p,'waterKind').selectOption('rain');
  for(const [x,y] of [[20,20],[50,20],[50,50],[20,50]])await clickWorld(p,x,y);
  await button(p,'finish').click();const bed=(await project(p)).objects[0];assert.equal(bed.feature,'rain');assert.equal(bed.basinDepth,.5);
  await button(p,'massTool').click();await button(p,'massBed').selectOption(bed.id);await button(p,'massSpacing').fill('5');
  await button(p,'massPreview').click();await until(p,()=>!document.getElementById('massApply').disabled);
  await button(p,'massApply').click();const n=(await project(p)).objects.filter(o=>o.type==='plant').length;assert(n>0);await screenshot(p,'rain-garden-mass-planting');await button(p,'undo').click();await count(p,0);return {placed:n};
});
await run('residential-client',async(p,context)=>{
  const m=fixture('residential',60,100,100);
  const markers=['QA_PRIVATE_CLIENT_7X','QA_PRIVATE_SITE_7X','QA_PRIVATE_NOTES_7X'];
  m.report={ecology:true,title:'Synthetic proposal',client:markers[0],site:markers[1],notes:markers[2],brand:'Glass Root Garden',numbers:true,aerial:false,costs:true,mulch:3,labor:null,prices:{}};
  await load(p,m);assert.equal((await project(p)).report.client,markers[0]);const metrics=await enter3(p,60);
  await openDetails(p,'studioLightPanel');await button(p,'studioLightStyle').selectOption('evening');await button(p,'studioColorLook').selectOption('cinematic');
  await openDetails(p,'studioBackgroundPanel');await button(p,'studioBackgroundPreset').selectOption('hill');await button(p,'studioAnimate').check();await waitText(p,'studioStatus',/breeze animation|motion paused/);await button(p,'studioAnimate').uncheck();
  await ready3(p,60);await screenshot(p,'residential-orbit');
  await openDetails(p,'studioViewsPanel');await button(p,'studioViewName').fill('Entrance');await button(p,'studioViewSave').click();
  await button(p,'studioMode').selectOption('walk');await waitText(p,'studioStatus',/Walkthrough/);
  await button(p,'studioViewName').fill('Eye level');await button(p,'studioViewSave').click();assert.equal((await project(p)).views.length,2);
  await openDetails(p,'studioExportPanel');metrics.editorPNG=await png(p,'#studioPNG','residential-editor-export.png');
  await openDetails(p,'studioViewsPanel');await openDetails(p,'clientDownloadOptions');
  await button(p,'clientPresentationTitle').fill('Synthetic QA landscape');const path=await download(p,'#clientDownload','residential-client.html');
  const html=await readFile(path,'utf8');for(const marker of markers)assert(!html.includes(marker),'Private report field leaked: '+marker);
  metrics.privateMarkersExcluded=markers.length;
  const q=await context.newPage();await q.goto(pathToFileURL(path).href,{waitUntil:'domcontentloaded'});await ready3(q,60,'status','host');
  assert.equal(await button(q,'heading').innerText(),'Synthetic QA landscape');assert.equal(await q.locator('#tools,#selection,#save').count(),0);
  await button(q,'next').click();await waitText(q,'counter',/2 \/ 2/);await waitText(q,'status',/Walkthrough/);
  await button(q,'mode').click();await waitText(q,'status',/Three\.js/);
  await button(q,'performance').selectOption('fast');await button(q,'motion').check();await waitText(q,'status',/breeze animation|motion paused/);await button(q,'motion').uncheck();
  metrics.clientPNG=await png(q,'#png','residential-client-export.png');
  await button(q,'size').selectOption('1920');metrics.clientPNG1920=await png(q,'#png','residential-client-1920.png');assert.equal(Math.max(metrics.clientPNG1920.width,metrics.clientPNG1920.height),1920);await screenshot(q,'residential-client-view');return metrics;
});
await run('project-reframe',async p=>{
  const large=fixture('large-refit',8,660,660),small=fixture('small-refit',9,100,100),fractional=fixture('fractional-refit',10,Math.sqrt(43560),Math.sqrt(43560));
  async function camera(label){await openDetails(p,'studioViewsPanel');await button(p,'studioViewName').fill(label);await button(p,'studioViewSave').click();return (await project(p)).views.at(-1).camera;}
  await load(p,large);await enter3(p,8);const a=await camera('Large');
  await load(p,small);await ready3(p,9);const b=await camera('Small');
  assert(Math.abs(a.dist-660*1.85)<.001);assert(Math.abs(b.dist-185)<.001);assert.deepEqual(b.target,[0,0,0]);
  await screenshot(p,'project-reframe-small');
  await load(p,fractional);await ready3(p,10);const c=await camera('Fractional');
  assert.equal(await button(p,'area').textContent(),'208.71 × 208.71 ft');assert.equal((await project(p)).width,fractional.width);assert(Math.abs(c.dist-fractional.width*1.85)<.001);
  await button(p,'studioClose').click();await load(p,large);await enter3(p,8);const d=await camera('Reopen large');assert(Math.abs(d.dist-a.dist)<.001);
  return {largeDistance:a.dist,smallDistance:b.dist,fractionalDistance:c.dist,reopenDistance:d.dist};
});
await run('garden-features-and-workspace',async(p,context)=>{
  const kinds=['trellis','rainbarrel','compostbin','nestbox','gardensign'];
  await button(p,'tab-plants').click();await openDetails(p,'advancedPlants');
  await button(p,'filterWater').selectOption('Low');const exact=await p.locator('[data-plant-id]').count();
  await button(p,'filterWater').selectOption('group:low');const broad=await p.locator('[data-plant-id]').count();assert(broad>exact&&exact>0);
  await button(p,'filterWater').selectOption('group:unknown');assert(await p.locator('[data-plant-id]').count()>0);
  await button(p,'clearFilters').click();assert.equal(await p.locator('[data-plant-id]').count(),359);
  await button(p,'tab-hard').click();assert(await p.locator('#hardscapeType option').count()>=45,'Expanded catalog retains the original hardscape collection');
  for(const [i,k] of kinds.entries()){
    await button(p,'tab-hard').click();await button(p,'hardscapeType').selectOption(k);await button(p,'placeHardscape').click();await clickWorld(p,25+i*12,50);
    const saved=await project(p);assert.equal(saved.objects.at(-1).kind,k);
  }
  await p.locator('[data-tool="select"]').click();await clickWorld(p,73,50);
  const angle=p.locator('#selection .field').filter({hasText:'Rotation (degrees)'}).locator('input');
  await angle.fill('35');await angle.press('Tab');assert.equal((await project(p)).objects.at(-1).angle,35);
  const m=await project(p);const saved=JSON.parse(await readFile(await download(p,'#save','garden-features.json'),'utf8'));assert.deepEqual(saved,m);
  await load(p,saved);await button(p,'tab-qty').click();assert.match(await button(p,'hardCounts').textContent(),/Interpretive garden sign: 1 ea/);
  await p.setViewportSize({width:850,height:900});const before=(await button(p,'cv').boundingBox()).width;
  await button(p,'toggleTools').click();await button(p,'toggleWorkspace').click();
  await until(p,before=>document.getElementById('cv').getBoundingClientRect().width>before+100,before);
  assert.equal(await button(p,'toggleTools').getAttribute('aria-expanded'),'false');assert.equal(await button(p,'toggleWorkspace').getAttribute('aria-expanded'),'false');
  await screenshot(p,'garden-workspace-expanded');
  await button(p,'toggleTools').click();await button(p,'toggleWorkspace').click();await p.setViewportSize({width:1440,height:1000});
  await enter3(p,0);await waitText(p,'studioStatus',/5 hardscape \/ [0-9]+ parts/);
  const status=await button(p,'studioStatus').textContent();assert(Number(status.match(/5 hardscape \/ ([0-9]+) parts/)[1])>25);
  await screenshot(p,'garden-features-3d');await openDetails(p,'studioViewsPanel');await openDetails(p,'clientDownloadOptions');const file=await download(p,'#clientDownload','garden-features-client.html');
  const q=await context.newPage();await q.goto(pathToFileURL(file).href,{waitUntil:'domcontentloaded'});await ready3(q,0,'status','host');await waitText(q,'status',/5 hardscape \/ [0-9]+ parts/);
  const clientStatus=await button(q,'status').textContent();assert(Number(clientStatus.match(/5 hardscape \/ ([0-9]+) parts/)[1])>25);
  await screenshot(q,'garden-features-client');return {exact,broad,status,clientStatus};
});
await run('customizable-shade-structures',async(p,context)=>{
  for(const [i,k] of ['pergola','pavilion','gazebo','shadesail'].entries()){
    await button(p,'tab-hard').click();await button(p,'hardscapeType').selectOption(k);await button(p,'placeHardscape').click();await clickWorld(p,22+i*18,50);
    await p.locator('[data-tool="select"]').click();await clickWorld(p,22+i*18,50);
    assert.equal((await project(p)).objects.at(-1).kind,k);
    await p.getByLabel('Frame finish',{exact:true}).selectOption('steel');
    if(k==='pergola'||k==='pavilion'){await p.getByLabel('Roof style',{exact:true}).selectOption('hip');await p.getByLabel('Post count',{exact:true}).selectOption('6');}
    await p.getByLabel('Roof color',{exact:true}).selectOption('green');
    await p.getByLabel('Post width (ft)',{exact:true}).fill('0.75');await p.getByLabel('Post width (ft)',{exact:true}).press('Tab');
    await p.getByLabel('Raised platform',{exact:true}).check();
    if(k==='gazebo')await p.getByLabel('Perimeter railing',{exact:true}).uncheck();
    const o=(await project(p)).objects.at(-1);assert.equal(o.shade.frame,'steel');assert.equal(o.shade.cover,'green');assert.equal(o.shade.postSize,.75);assert.equal(o.shade.deck,true);
  }
  const m=await project(p);const saved=JSON.parse(await readFile(await download(p,'#save','shade-structures.json'),'utf8'));assert.deepEqual(saved,m);await load(p,saved);
  await screenshot(p,'shade-structures-plan');await enter3(p,0);await waitText(p,'studioStatus',/4 hardscape \/ [0-9]+ parts/);
  const status=await button(p,'studioStatus').textContent();assert(Number(status.match(/4 hardscape \/ ([0-9]+) parts/)[1])>30);
  await screenshot(p,'shade-structures-3d');await openDetails(p,'studioViewsPanel');await openDetails(p,'clientDownloadOptions');const file=await download(p,'#clientDownload','shade-structures-client.html');
  const q=await context.newPage();await q.goto(pathToFileURL(file).href,{waitUntil:'domcontentloaded'});await ready3(q,0,'status','host');await waitText(q,'status',/4 hardscape \/ [0-9]+ parts/);
  const payload=JSON.parse(await q.locator('#payload').textContent());assert.deepEqual(payload.project.objects.map(o=>o.shade),m.objects.map(o=>o.shade));
  await screenshot(q,'shade-structures-client');return {status,clientStatus:await button(q,'status').textContent()};
});
for(const [id,n,exotics] of [['builder',8,5],['traditional',554,204],['ecology',512,0]])await run('garden-starter-'+id,async p=>{
 await button(p,'demo').click();await button(p,'gardenExampleDialog').waitFor({state:'visible'});
 assert.equal(await p.locator('[data-garden-example]').count(),3);
 await p.locator('[data-garden-example="'+id+'"]').click();await count(p,n);const m=await project(p);
 assert.equal(m.width,80);assert.equal(m.depth,162);assert.deepEqual(m.boundary,[[0,0],[80,0],[80,136],[0,136]]);
 assert.equal(m.objects.filter(o=>o.type==='house').length,1);
 assert.equal(m.objects.filter(o=>o.type==='plant'&&o.species.startsWith('orn-')).length,exotics);
 assert.equal(m.objects.filter(o=>o.type==='hard'&&o.kind==='woodfence').length,33);
 const h=m.objects.find(o=>o.type==='house');assert.equal(h.x,14);assert.equal(h.y,59);assert.equal(h.w,52);assert.equal(h.h,44);
 if(id==='builder'){
  const trees=m.objects.filter(o=>o.type==='plant'&&['p8','tz-ulmus-crassifolia'].includes(o.species));
  assert.equal(trees.length,3);assert.equal(trees.filter(o=>o.y>103).length,2);assert.equal(trees.filter(o=>o.y<59).length,1);
  assert(trees.every(o=>o.height<=12&&o.w<=6));
  assert.equal(m.objects.filter(o=>o.type==='plant'&&o.species==='orn-boxwood').length,5);
  assert.equal(m.objects.filter(o=>o.type==='bed'&&o.material==='hardwoodmulch').length,5);
  assert(m.objects.some(o=>o.type==='bed'&&o.material==='sod'));
  for(const kind of ['woodgate','pavilion','acunit','utilitycontrol','hosebib','trashcart','recyclingcart'])assert.equal(m.objects.filter(o=>o.kind===kind).length,1);
  assert.equal(m.objects.filter(o=>o.kind==='treestakes').length,3);
  const concrete=(x,y,w,h)=>m.objects.some(o=>o.type==='bed'&&o.material==='concrete'&&Math.abs(o.points[0][0]-x)<1e-6&&Math.abs(o.points[0][1]-y)<1e-6&&Math.abs(o.points[2][0]-x-w)<1e-6&&Math.abs(o.points[2][1]-y-h)<1e-6);
  const driveLeft=h.x+h.w*.26-10;
  assert(concrete(5,84,8.5,9));assert(concrete(1,84,4,26));assert(concrete(1,110,driveLeft-1,4));
  const bins=m.objects.filter(o=>['trashcart','recyclingcart'].includes(o.kind));
  assert(bins.every(o=>o.angle===90&&o.x-o.h/2>=5&&o.x+o.h/2<=13.5&&o.y-o.w/2>=84&&o.y+o.w/2<=93));
  assert(Math.abs(bins[0].y-bins[1].y)>(bins[0].w+bins[1].w)/2);
  const screen=m.objects.find(o=>o.kind==='woodfence'&&o.height===4.5);assert(screen&&screen.y===96&&screen.x-screen.w/2>=5.5&&screen.x+screen.w/2===14);
  const gate=m.objects.find(o=>o.kind==='woodgate');assert.equal(gate.w,4);assert(Math.abs(gate.y-63.18)<1e-6);
  assert(!m.objects.some(o=>o.kind==='woodfence'&&Math.abs(o.y-65)<.001&&o.angle===0&&o.x+o.w/2>73.00001&&o.x-o.w/2<76.99999));
  assert(m.objects.filter(o=>o.kind==='woodfence'&&Math.abs(o.angle-90)<1e-6&&[0,80].includes(o.x)).every(o=>o.y+o.w/2<=65+1e-6));
  assert(m.objects.some(o=>o.type==='bed'&&o.material==='concrete'&&o.points[0][0]===34&&o.points[0][1]===49&&o.points[2][0]===46&&o.points[2][1]===59));
 }
 if(id==='traditional'){
  for(const kind of ['woodgate','pavilion','acunit','utilitycontrol','hosebib','trashcart','recyclingcart','table','grill'])assert.equal(m.objects.filter(o=>o.kind===kind).length,1);
  assert.equal(m.objects.filter(o=>o.species==='orn-crape').length,4);
  const fountain=m.objects.filter(o=>o.kind==='caststonefountain');assert.equal(fountain.length,1);
  assert.deepEqual([fountain[0].x,fountain[0].y,fountain[0].w,fountain[0].h,fountain[0].height],[40,23,4,4,4.5]);
  assert.equal(m.objects.filter(o=>o.species==='orn-boxwood').length,22);
  assert.equal(m.objects.filter(o=>o.species==='tz-stemodia-lanata').length,135);
  assert.equal(m.objects.filter(o=>o.species==='tz-melampodium-leucanthum').length,41);
  assert.equal(m.objects.filter(o=>o.kind==='tropicalpot').length,2);
  assert.equal(m.objects.filter(o=>o.species==='tz-gaillardia-pulchella').length,84);
  assert.equal(m.objects.filter(o=>o.species==='tz-calylophus-berlandieri').length,89);
  assert.equal(m.objects.filter(o=>o.kind==='pathlight').length,7);
  assert.equal(m.objects.filter(o=>o.kind==='uplight').length,4);
  assert.equal(m.objects.filter(o=>o.kind==='bench').length,1);
  assert(m.objects.filter(o=>['pathlight','uplight'].includes(o.kind)).every(o=>o.landscapeLight.enabled&&o.landscapeLight.temperature===2700&&o.landscapeLight.finish==='bronze'));
  assert.equal(m.objects.length,643);
  assert(await p.evaluate(()=>window.StudioToolSections.hardSection('tropicalpot')==='furniture'&&window.StudioYardObjects.parts({kind:'tropicalpot'}).filter(o=>o.shape==='tropical-leaf').length===12));
  assert(await p.evaluate(()=>window.StudioToolSections.hardSection('caststonefountain')==='water'&&window.StudioYardObjects.parts({kind:'caststonefountain'}).length>10));

  assert(m.objects.some(o=>o.kind==='woodfence'&&o.height===4.5&&o.y===96));
  assert(Math.abs(m.objects.find(o=>o.kind==='woodgate').y-63.18)<1e-6);
  const concrete=(x,y,w,d)=>m.objects.some(o=>o.type==='bed'&&o.material==='concrete'&&o.points[0][0]===x&&o.points[0][1]===y&&o.points[2][0]===x+w&&o.points[2][1]===y+d);
  assert(concrete(29,45,27,14));assert(concrete(73,45,4,58));assert(concrete(56,45,17,4));
 }
 if(id==='ecology'){
  for(const kind of ['woodgate','acunit','utilitycontrol','hosebib','trashcart','recyclingcart'])assert.equal(m.objects.filter(o=>o.kind===kind).length,1);
  assert.equal(m.objects.length,631);
  assert.equal(m.objects.filter(o=>o.material==='horseherb').length,4);
  assert.equal(m.objects.filter(o=>o.kind==='planter').length,2);
  for(const kind of ['hollowlog','rockpile','wildlifebasin','nestbox','deadhedge','dormantstems'])assert.equal(m.objects.filter(o=>o.kind===kind).length,1);
  assert.equal(m.objects.filter(o=>o.kind==='rainbarrel').length,2);
  assert.equal(m.objects.filter(o=>o.kind==='downspout').length,2);
  assert.equal(m.objects.filter(o=>o.feature==='rain'&&o.basinDepth===.75).length,1);
  assert.equal(m.objects.filter(o=>o.species==='tz-carex-cherokeensis').length,29);
  assert.equal(m.objects.filter(o=>o.species==='tz-conoclinium-coelestinum').length,10);
  assert.equal(m.objects.filter(o=>o.type==='terrain'&&o.kind==='depression').length,1);
  assert.equal(m.objects.filter(o=>o.type==='terrain'&&o.kind==='berm').length,1);
  assert.equal(m.objects.filter(o=>o.kind==='boulder'&&o.x>21&&o.x<37&&o.y>29&&o.y<42).length,8);
  assert.equal(m.objects.filter(o=>o.material==='riverrock'&&o.points[0][1]>29&&o.points[0][1]<42).length,2);
  assert.equal(m.objects.filter(o=>o.kind==='boulder'&&o.x>54&&o.x<64&&o.y>126).length,5);
  assert(!m.objects.some(o=>o.kind==='boulder'&&Math.abs(o.x-8.5)<.01&&Math.abs(o.y-112)<.01));
  assert.equal(m.objects.filter(o=>o.species==='tz-chasmanthium-latifolium').length,5);
  assert(m.objects.some(o=>o.material==='frogfruit'));assert(m.objects.some(o=>o.material==='buffalograss'));
  assert(m.objects.filter(o=>o.species==='p4').length>10);assert(m.objects.filter(o=>o.species==='tz-calyptocarpus-vialis').length>10);
  assert(m.objects.filter(o=>o.material==='shortgrass'&&o.points[0][1]<136).every(o=>o.points.every(([,y])=>y>=127)));
  assert(Math.abs(m.objects.find(o=>o.kind==='woodgate').y-63.18)<1e-6);
  const concrete=(x,y,w,d)=>m.objects.some(o=>o.type==='bed'&&o.material==='concrete'&&o.points[0][0]===x&&o.points[0][1]===y&&o.points[2][0]===x+w&&o.points[2][1]===y+d);
  assert(concrete(73,45,4,58));assert(concrete(56,51,17,4));assert(concrete(5,84,8.5,9));
 }
 assert(m.objects.every(o=>o.points?o.points.every(([x,y])=>x>=-1e-6&&x<=80+1e-6&&y>=-1e-6&&y<=162+1e-6):o.x>=-1e-6&&o.x<=80+1e-6&&o.y>=-1e-6&&o.y<=136+1e-6));
 await button(p,'demo').click();await button(p,'gardenExampleClose').click();assert.deepEqual(await project(p),m);
 await p.reload();await count(p,n);assert.deepEqual(await project(p),m);
 await screenshot(p,'garden-'+id+'-plan');
 return {plants:n,exotics,lotSqFt:10880,objects:m.objects.length};
});
await run('subdivision-garden-example',async p=>{
 await button(p,'demo').click();assert.equal(await p.locator('[data-garden-example="comparison"]').count(),0);await button(p,'gardenExampleClose').click();await p.evaluate(()=>demo('comparison'));await count(p,1088);const m=await project(p);
 assert.deepEqual(m.boundary,[[80,162],[160,162],[160,298],[80,298]]);
 assert.equal(m.width,240);assert.equal(m.depth,324);
 const homes=m.objects.filter(o=>o.type==='house'),lots=m.objects.filter(o=>['shortgrass','sod'].includes(o.material)&&o.points?.length===4&&o.points[2][0]-o.points[0][0]===80&&o.points[2][1]-o.points[0][1]===136);
 assert.equal(homes.length,6);assert.equal(lots.length,5);assert(m.objects.some(o=>o.material==='buffalograss'&&o.points[0][0]===103&&o.points[0][1]===162));
 for(const l of lots)assert.equal(homes.filter(h=>h.x>=l.points[0][0]&&h.y>=l.points[0][1]&&h.x+h.w<=l.points[2][0]&&h.y+h.h<=l.points[2][1]).length,1);
 const front=homes.filter(h=>h.y>=162);assert.equal(front.length,3);
 for(const h of front){assert.equal(h.w,52);assert.equal(h.h,44);assert.equal(h.y,221);assert.deepEqual(h.architecture,front[0].architecture);}
 // Match the actual Three.js building facade: left garage, right entry.
 const bounds=o=>[Math.min(...o.points.map(p=>p[0])),Math.min(...o.points.map(p=>p[1])),Math.max(...o.points.map(p=>p[0])),Math.max(...o.points.map(p=>p[1]))];
 const overlap=(a,b)=>Math.min(a[2],b[2])-Math.max(a[0],b[0])>1e-6&&Math.min(a[3],b[3])-Math.max(a[1],b[1])>1e-6;
 for(const h of homes){
  const north=h.architecture.front==='north',f=north?h.y:h.y+h.h,gx=h.x+h.w*.26,ex=h.x+h.w*.71,end=north?20:304,sg=north?-1:1;
  const routes=[[gx-10,Math.min(f,end),gx+10,Math.max(f,end)],[ex-2.5,Math.min(f,f+sg*16),ex+2.5,Math.max(f,f+sg*16)],[gx+10,Math.min(f+sg*12,f+sg*16),ex-2.5,Math.max(f+sg*12,f+sg*16)]];
  for(const route of routes){assert(m.objects.some(o=>o.type==='bed'&&o.material==='concrete'&&o.walkway&&bounds(o).every((v,i)=>Math.abs(v-route[i])<1e-6)));
   assert(!m.objects.some(o=>o.type==='bed'&&!o.walkway&&!['shortgrass','sod','horseherb','frogfruit','buffalograss'].includes(o.material)&&overlap(route,bounds(o))));
   assert(!m.objects.some(o=>o.type==='plant'&&o.x>route[0]&&o.x<route[2]&&o.y>route[1]&&o.y<route[3]));}
 }
 const traditionalPlants=m.objects.filter(o=>o.type==='plant'&&o.x>=160&&o.y>=162);assert.equal(traditionalPlants.length,554);const exotic=traditionalPlants.filter(o=>o.species.startsWith('orn-'));
 assert.equal(exotic.length,204);assert(exotic.every(o=>o.species.startsWith('orn-')));assert.equal(new Set(exotic.map(o=>o.species)).size,5);
 assert.equal(m.objects.filter(o=>o.type==='plant'&&o.species.startsWith('orn-')).length,209);
 assert.equal(m.objects.filter(o=>o.type==='hard'&&o.kind==='woodfence').length,147);
 assert(m.objects.some(o=>o.material==='arboristchips'&&o.walkway));
 assert.equal(m.draftNotes.length,3);assert.equal(await button(p,'planStyle').inputValue(),'presentation');
 assert.equal(await p.locator('[data-plant-id^="orn-"]').count(),0);
 await button(p,'tab-plants').click();await button(p,'showNonNative').check();assert.equal(await p.locator('[data-plant-id^="orn-"]').count(),5);await button(p,'showNonNative').uncheck();
 await screenshot(p,'garden-subdivision-plan');await png(p,'#export','garden-subdivision-plan.png');
 await p.reload();await count(p,1088);assert.deepEqual(await project(p),m);
 const info=await enter3(p,1088);await screenshot(p,'garden-subdivision-3d');
 return {plants:1088,nonNative:209,lotSqFt:10880,houses:6,lots:6,...info};
});
await run('illustrated-plan-styles',async p=>{
  await loadClassicGarden(p);await count(p,15);const original=await project(p);
  assert(await p.evaluate(()=>!!window.PlanGraphics));
  const images=[];
  for(const mode of ['technical','illustrated','presentation']){
    await button(p,'planStyle').selectOption(mode);await p.mouse.move(1,1);
    const path=await download(p,'#export','plan-'+mode+'.png'),bytes=await readFile(path);
    assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    assert(bytes.readUInt32BE(16)>100&&bytes.readUInt32BE(20)>100);
    assert.deepEqual(await project(p),original);
    images.push(bytes);await screenshot(p,'plan-'+mode);
  }
  assert(!images[0].equals(images[1])&&!images[1].equals(images[2]));
  // Changing only display mode cannot alter quantities, project history or persisted geometry.
  const presentation=await button(p,'cv').evaluate(c=>c.toDataURL());
  await button(p,'planStyle').selectOption('technical');await button(p,'planStyle').selectOption('presentation');
  assert.equal(await button(p,'cv').evaluate(c=>c.toDataURL()),presentation,'Plan graphics must redraw deterministically');
  await button(p,'seasonMonth').selectOption('0');const winter=await button(p,'cv').evaluate(c=>c.toDataURL());
  assert.notEqual(winter,presentation,'Seasonal plan appearance should change pixels');
  await button(p,'seasonMonth').selectOption('-1');assert.deepEqual(await project(p),original);
  await p.reload();await count(p,15);assert.equal(await button(p,'planStyle').inputValue(),'presentation');
  await button(p,'tab-qty').click();const totals=await button(p,'counts').textContent();
  await button(p,'planStyle').selectOption('technical');assert.equal(await button(p,'counts').textContent(),totals);
  await button(p,'planStyle').selectOption('illustrated');
  await p.locator('[data-tool="plant"]').click();await button(p,'catalogCurrent').click();await clickWorld(p,50,50);await count(p,16);
  await p.locator('[data-tool="select"]').click();await clickWorld(p,50,50);
  const obj=(await project(p)).objects.at(-1),box=await button(p,'cv').boundingBox(),scale=Math.min((box.width-60)/100,(box.height-60)/100);
  await button(p,'planMove').click();await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.mouse.move(box.x+box.width/2+5*scale,box.y+box.height/2+3*scale,{steps:5});await p.mouse.up();
  const moved=(await project(p)).objects.find(o=>o.id===obj.id);assert(Math.abs(moved.x-55)<=1&&Math.abs(moved.y-53)<=1);
  await button(p,'undo').click();await button(p,'undo').click();await count(p,15);assert.deepEqual(await project(p),original);
  const large=fixture('plan-large',5000,660,660);await load(p,large);await count(p,5000);await button(p,'planStyle').selectOption('presentation');await screenshot(p,'plan-large-presentation');
  return {styles:3,originalPlants:15,largePlants:5000,pngBytes:images.map(b=>b.length)};
});
await run('plan-grid-and-annotations',async p=>{
 await loadClassicGarden(p);await count(p,15);const original=await project(p);
 assert.match(await button(p,'gridSize').innerText(),/5 × 5 ft · 25 sq ft/);
 await openDetails(p,'siteProperty');await button(p,'grid').uncheck();assert.equal(await button(p,'gridSize').innerText(),'Grid: off');await button(p,'grid').check();
 const before=await button(p,'cv').evaluate(c=>c.toDataURL());
 await openDetails(p,'planAnnotations');await button(p,'planLabels').selectOption('number');await button(p,'planLegend').check();await button(p,'planDimensions').check();
 assert.match(await button(p,'annotationStatus').textContent(),/\d+ of 15 visible plants labeled/);
 const after=await button(p,'cv').evaluate(c=>c.toDataURL());assert.notEqual(after,before);assert.deepEqual(await project(p),original);
 await button(p,'openPlantKey').click();const rows=await p.locator('#planKeyRows .plan-key-row').allTextContents();assert.equal(rows.length,new Set(original.objects.filter(o=>o.type==='plant').map(o=>o.species)).size);
 assert.equal(rows.reduce((n,row)=>n+Number(row.match(/× (\d+)/)[1]),0),15);
 await screenshot(p,'plan-numbered-key');await png(p,'#export','plan-annotated.png');assert.deepEqual(await project(p),original);
 await openDetails(p,'planAnnotations');await button(p,'planLabels').selectOption('scientific');await button(p,'planLabels').selectOption('common');await button(p,'planLabels').selectOption('none');await button(p,'planLegend').uncheck();await button(p,'planDimensions').uncheck();assert.deepEqual(await project(p),original);
 return {plants:15,species:rows.length,gridFeet:5};
});
await run('grid-spacing-and-saved-drafting',async p=>{
 await loadClassicGarden(p);await count(p,15);const original=await project(p);
 await button(p,'gridToggle').click();assert.equal(await button(p,'gridToggle').getAttribute('aria-pressed'),'false');assert.equal(await button(p,'gridSize').innerText(),'Grid: off');
 await button(p,'gridToggle').click();await button(p,'gridSpacing').selectOption('10');assert.match(await button(p,'gridSize').innerText(),/10 × 10 ft · 100 sq ft/);
 await button(p,'gridSpacing').selectOption('2');assert.match(await button(p,'gridSize').innerText(),/2 × 2 ft · 4 sq ft/);
 assert.deepEqual(await project(p),original);await p.reload();await count(p,15);assert.equal(await button(p,'gridSpacing').inputValue(),'2');
 await openDetails(p,'planAnnotations');await button(p,'addDimension').click();await clickWorld(p,20,25);await clickWorld(p,40,25);
 assert.equal((await project(p)).draftNotes[0].kind,'dimension');assert.equal(Math.hypot(...(await project(p)).draftNotes[0].b.map((v,i)=>v-[20,25][i])),20);
 await openDetails(p,'planAnnotations');await button(p,'draftText').fill('Rain garden');await button(p,'addNote').click();await clickWorld(p,30,40);
 await openDetails(p,'planAnnotations');await button(p,'draftText').fill('Entrance');await button(p,'addCallout').click();await clickWorld(p,55,60);await clickWorld(p,65,70);
 const m=await project(p);assert.equal(m.draftNotes.length,3);assert.deepEqual(m.objects,original.objects);
 await openDetails(p,'planAnnotations');const on=await button(p,'cv').evaluate(c=>c.toDataURL());await button(p,'showDraftNotes').uncheck();assert.notEqual(await button(p,'cv').evaluate(c=>c.toDataURL()),on);await button(p,'showDraftNotes').check();await button(p,'planAnnotations').evaluate(e=>e.open=false);
 await png(p,'#export','saved-drafting.png');const saved=JSON.parse(await readFile(await download(p,'#save','saved-drafting.json'),'utf8'));assert.deepEqual(saved,m);
 await p.reload();await count(p,15);assert.deepEqual(await project(p),m);
 await openDetails(p,'planAnnotations');await p.getByRole('button',{name:'Remove Entrance',exact:true}).click();assert.equal((await project(p)).draftNotes.length,2);await button(p,'planAnnotations').evaluate(e=>e.open=false);await button(p,'undo').click();assert.equal((await project(p)).draftNotes.length,3);
 return {savedNotes:3,gridSpacing:2};
});
await run('presentation-sheets',async p=>{
 await loadClassicGarden(p);await count(p,15);
 const m=await project(p);m.draftNotes=[{id:'dimension-qa',kind:'dimension',a:[20,20],b:[40,20]},{id:'note-qa',kind:'note',a:[40,40],text:'QA Rain garden'}];await load(p,m);
 await button(p,'reportOpen').click();await button(p,'reportTitle').fill('QA native garden');await button(p,'reportBrand').fill('QA design studio');await button(p,'reportPlanStyle').selectOption('presentation');await button(p,'reportPaper').selectOption('tabloid');await button(p,'reportSheetGrid').check();
 const image=p.locator('#reportSheet .sheet-plan-image');await image.waitFor();const first=await image.getAttribute('src');assert(first.startsWith('data:image/png;base64,'));assert.equal(await button(p,'reportSheet').getAttribute('data-paper'),'tabloid');assert.match(await button(p,'reportSheet').innerText(),/Total plants: 15/);
 await button(p,'reportSheetNotes').uncheck();assert.notEqual(await image.getAttribute('src'),first);await button(p,'reportSheetNotes').check();assert.equal(await image.getAttribute('src'),first);
 await button(p,'reportPlanStyle').selectOption('technical');assert.notEqual(await image.getAttribute('src'),first);await button(p,'reportPlanStyle').selectOption('presentation');
 await button(p,'reportSave').click();const saved=await project(p);assert.deepEqual(saved.objects,m.objects);assert.deepEqual(saved.draftNotes,m.draftNotes);assert.equal(saved.report.planStyle,'presentation');assert.equal(saved.report.paper,'tabloid');
 const pngInfo=await png(p,'#reportPlanPNG','professional-plan.png');assert.equal(pngInfo.width,2700);
 await screenshot(p,'presentation-sheet');await p.evaluate(()=>document.body.classList.add('print-report'));const pdf=await p.pdf({preferCSSPageSize:true,printBackground:true,path:resolve(dir,'presentation-sheet.pdf')});assert(pdf.subarray(0,5).toString()==='%PDF-');assert(pdf.length>1000);await p.evaluate(()=>document.body.classList.remove('print-report'));
 await button(p,'reportClose').click();await p.reload();await count(p,15);await button(p,'reportOpen').click();assert.equal(await button(p,'reportPaper').inputValue(),'tabloid');assert.equal(await button(p,'reportPlanStyle').inputValue(),'presentation');assert.equal(await button(p,'reportTitle').inputValue(),'QA native garden');
 return {png:pngInfo,pdfBytes:pdf.length,plants:15};
});
await run('studio-direct-object-selection',async p=>{
 const m={version:1,width:100,depth:100,objects:[
 {id:'large',type:'plant',species:'p7',x:20,y:20,w:16,h:16,height:18,angle:0},
 {id:'small',type:'plant',species:'p0',x:52,y:55,w:3,h:3,height:3,angle:0},
 {id:'forb',type:'plant',species:'p2',x:72,y:26,w:2,h:2,height:2,angle:0},
 {id:'bench',type:'hard',kind:'bench',x:75,y:75,w:6,h:3,height:3,angle:25},
 {id:'house',type:'house',x:16,y:68,w:12,h:10,height:10}
 ]};await load(p,m);await enter3(p,3);
 await openDetails(p,'studioViewsPanel');await button(p,'studioViewName').fill('QA camera');await button(p,'studioViewSave').click();const camera=(await project(p)).views.at(-1).camera;
 await button(p,'studioViewsPanel').evaluate(e=>e.open=false);
 async function screen(x,y,z){const b=await p.locator('#studioHost canvas').boundingBox(),{az,el,dist,target}=camera;
 const pos=[target[0]+dist*Math.cos(el)*Math.sin(az),target[1]+dist*Math.sin(el),target[2]+dist*Math.cos(el)*Math.cos(az)],v=[x-50-pos[0],z-pos[1],y-50-pos[2]],right=[Math.cos(az),0,-Math.sin(az)],up=[-Math.sin(el)*Math.sin(az),Math.cos(el),-Math.sin(el)*Math.cos(az)],forward=[-Math.cos(el)*Math.sin(az),-Math.sin(el),-Math.cos(el)*Math.cos(az)],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),f=b.height/(2*Math.tan(43*Math.PI/360)),d=dot(v,forward);return [b.x+b.width/2+dot(v,right)*f/d,b.y+b.height/2-dot(v,up)*f/d];}
 await button(p,'studioMode').selectOption('select');
 for(const [id,x,y,z] of [['small',52,55,1.5],['forb',72,26,1],['large',20,20,9],['bench',75,75,1.5],['house',22,73,5]]){await p.mouse.click(...await screen(x,y,z));assert.equal(await button(p,'studioPlantPick').inputValue(),id,'Click must select '+id);}
 await p.mouse.click(...await screen(52,55,1.5));await button(p,'studioMode').selectOption('move');await p.mouse.click(...await screen(62,65,0));assert.deepEqual((await project(p)).objects.find(o=>o.id==='small'),{...m.objects[1],x:62,y:65});
 const originalCanvas=await p.locator('#studioHost canvas').elementHandle();assert(originalCanvas);
 await button(p,'studioMode').selectOption('select');await p.mouse.click(...await screen(75,75,1.5));assert.equal(await button(p,'studioPlantPick').inputValue(),'bench');await button(p,'studioMode').selectOption('move');await p.mouse.click(...await screen(85,85,0));await ready3(p,3);assert.equal((await project(p)).objects.find(o=>o.id==='bench').x,85);assert.equal((await project(p)).objects.find(o=>o.id==='bench').y,85);await waitText(p,'studioStatus',/1 in-place hardscape edits/);assert(await originalCanvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Bench translation retains original WebGL canvas');
 const savedBeforeDuplicate=await project(p);await p.locator('#selection').getByRole('button',{name:'Duplicate',exact:true}).click();await waitText(p,'studioStatus',/1 hardscape layer refreshes/);const duplicate=(await project(p)).objects.find(o=>!savedBeforeDuplicate.objects.some(v=>v.id===o.id));assert(duplicate?.kind==='bench');assert(await originalCanvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Duplicate retains original WebGL canvas');
 await p.locator('#selection').getByRole('button',{name:'Delete',exact:true}).click();await waitText(p,'studioStatus',/2 hardscape layer refreshes/);assert.deepEqual((await project(p)).objects,savedBeforeDuplicate.objects);assert(await originalCanvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Delete retains original WebGL canvas');
 await button(p,'undo').click();await waitText(p,'studioStatus',/3 hardscape layer refreshes/);assert((await project(p)).objects.some(o=>o.id===duplicate.id));await button(p,'redo').click();await waitText(p,'studioStatus',/4 hardscape layer refreshes/);assert.deepEqual((await project(p)).objects,savedBeforeDuplicate.objects);assert(await originalCanvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Undo/redo retain original WebGL canvas');
 await screenshot(p,'studio-direct-selection');return {directSelections:5,moved:2,hardscapeCanvasRetained:true,hardscapeMembershipRefreshes:4};
});
await run('plant-catalog-and-live-drag',async p=>{
 await p.locator('[data-tool="plant"]').click();await button(p,'plantCatalog').waitFor({state:'visible'});assert.equal(await p.locator('[data-catalog-id]').count(),315);
 await button(p,'catalogProvisional').check();assert.equal(await p.locator('[data-catalog-id]').count(),359);await button(p,'catalogProvisional').uncheck();
 await button(p,'catalogSort').selectOption('scientific');const names=await p.locator('.catalog-tile strong').allTextContents();assert.deepEqual(names,[...names].sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'})));
 await button(p,'catalogSearch').fill('Muhlenbergia lindheimeri');const tile=p.locator('[data-catalog-id="p1"]');await tile.waitFor();await until(p,()=>{const c=document.querySelector('[data-catalog-thumb="p1"]');return c&&c.getContext('2d').getImageData(64,64,1,1).data[3]>0;});await p.locator('[data-preview-id="p1"]').click();await waitText(p,'catalogPreviewStatus',/Dedicated species geometry.*triangles/);assert(await p.locator('#catalogPreviewHost canvas').isVisible());const original=await project(p);await button(p,'catalogRotateRight').click();await button(p,'catalogZoomIn').click();await button(p,'catalogPreviewReset').click();await screenshot(p,'catalog-3d-preview');assert.deepEqual(await project(p),original);
 await button(p,'catalogSearch').fill('Schizachyrium scoparium');await p.locator('[data-preview-id="p0"]').click();await waitText(p,'catalogPreviewStatus',/Production growth-form geometry.*triangles/);assert.equal(await p.locator('#catalogPreviewHost canvas').count(),1);await button(p,'catalogSearch').fill('Muhlenbergia lindheimeri');await p.locator('[data-preview-id="p1"]').click();await waitText(p,'catalogPreviewStatus',/Dedicated species geometry.*triangles/);await button(p,'catalogPreviewUse').click();assert(!(await button(p,'plantCatalog').isVisible()));await until(p,()=>!document.querySelector('#catalogPreviewHost canvas'));await clickWorld(p,50,50);await count(p,1);
 await enter3(p,1);await button(p,'studioMode').selectOption('place');await button(p,'plantCatalog').waitFor({state:'visible'});await button(p,'catalogCurrent').click();await button(p,'studioMode').selectOption('select');
 await openDetails(p,'studioViewsPanel');await button(p,'studioViewName').fill('QA drag camera');await button(p,'studioViewSave').click();const camera=(await project(p)).views.at(-1).camera;await button(p,'studioViewsPanel').evaluate(e=>e.open=false);
 const canvas=p.locator('#studioHost canvas');const b=await canvas.boundingBox(),{az,el,dist,target}=camera,screen=(x,y,z)=>{const pos=[target[0]+dist*Math.cos(el)*Math.sin(az),target[1]+dist*Math.sin(el),target[2]+dist*Math.cos(el)*Math.cos(az)],v=[x-50-pos[0],z-pos[1],y-50-pos[2]],right=[Math.cos(az),0,-Math.sin(az)],up=[-Math.sin(el)*Math.sin(az),Math.cos(el),-Math.sin(el)*Math.cos(az)],forward=[-Math.cos(el)*Math.sin(az),-Math.sin(el),-Math.cos(el)*Math.cos(az)],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),f=b.height/(2*Math.tan(43*Math.PI/360)),d=dot(v,forward);return [b.x+b.width/2+dot(v,right)*f/d,b.y+b.height/2-dot(v,up)*f/d];};
 const o=(await project(p)).objects[0],start=screen(50,50,o.height*.5),end=screen(65,60,o.height*.5);await p.mouse.move(...start);await p.mouse.down();await p.mouse.move(...end,{steps:6});assert.equal((await project(p)).objects[0].x,50);await screenshot(p,'live-plant-drag');await p.mouse.up();await until(p,()=>JSON.parse(localStorage.getItem('glassroot-studio-v1')).objects[0].x!==50);assert(await canvas.isVisible());await screenshot(p,'plant-catalog-drag-committed');return {approved:315,includingProvisional:359};
});
await run('attached-landscape-edging',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'edged-bed',type:'bed',points:[[10,10],[40,10],[40,30],[10,30]],material:'mulch'},{id:'edged-path',type:'path',x:55,y:20,w:8,h:50,height:0,material:'dg'}]};await load(p,m);
 await clickWorld(p,25,20);await p.locator('#selection details').filter({hasText:'Landscape edging'}).locator('summary').click();await button(p,'edgeMaterial').selectOption('limestone');await button(p,'edge-height').fill('.5');await button(p,'edge-height').press('Tab');
 assert.equal((await project(p)).objects[0].edging.height,.5);assert.equal((await project(p)).objects[0].edging.kind,'limestone');
 await clickWorld(p,59,40);await p.locator('#selection details').filter({hasText:'Landscape edging'}).locator('summary').click();await button(p,'edgeMaterial').selectOption('steel');
 const saved=await project(p);assert.equal(saved.objects[1].edging.kind,'steel');await button(p,'tab-qty').click();assert.match(await button(p,'hardCounts').innerText(),/Limestone edging: 100.0 linear ft/);assert.match(await button(p,'hardCounts').innerText(),/Steel edging: 116.0 linear ft/);
 await png(p,'#export','edging-plan.png');await button(p,'reportOpen').click();assert.match(await button(p,'reportSheet').innerText(),/Limestone edging/);await button(p,'reportClose').click();
 await enter3(p,0);await waitText(p,'studioStatus',/edging parts/);await screenshot(p,'edging-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);await clickWorld(p,59,40);await button(p,'edgeMaterial').selectOption('');assert.equal((await project(p)).objects[1].edging,undefined);await button(p,'undo').click();assert.equal((await project(p)).objects[1].edging.kind,'steel');return {attachedBorders:2,linearFeet:216};
});
await run('natural-stone-details',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'limestone',type:'hard',kind:'limestoneblock',x:20,y:25,w:5,h:2,height:1.5,angle:15},{id:'sandstone',type:'hard',kind:'sandstonewall',x:50,y:50,w:20,h:1.5,height:3,angle:0},{id:'border',type:'hard',kind:'limestoneborder',x:65,y:75,w:25,h:.65,height:.42,angle:15},{id:'edged',type:'bed',points:[[10,60],[30,60],[30,80],[10,80]],edging:{kind:'sandstone',width:.65,height:.42,piece:1.1}}]};await load(p,m);await clickWorld(p,50,50);await button(p,'stoneFinish').selectOption('sawn');await button(p,'stone-piece').fill('2');await button(p,'stone-piece').press('Tab');await button(p,'stone-course').fill('.75');await button(p,'stone-course').press('Tab');await button(p,'stoneCap').uncheck();await button(p,'stoneLayout').selectOption('irregular');const saved=await project(p);assert.deepEqual(saved.objects[1].stone,{finish:'sawn',piece:2,course:.75,cap:false,layout:'irregular'});await png(p,'#export','natural-stone-plan.png');await enter3(p,0);await waitText(p,'studioStatus',/edging parts/);await screenshot(p,'natural-stone-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);await button(p,'reportOpen').click();assert.match(await button(p,'reportSheet').innerText(),/Stacked sandstone wall/);return {stoneObjects:3,attachedSandstone:true};
});
await run('stone-slabs-and-material-finishes',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'slab',type:'hard',kind:'limestoneslab',x:25,y:25,w:7,h:2.5,height:.4,angle:12},{id:'sand',type:'hard',kind:'sandstoneslab',x:70,y:25,w:5,h:3,height:.35,angle:25},...['corten','blacksteel','agedbrick','timber'].map((kind,j)=>({id:kind,type:'bed',points:[[5+j*23,60],[22+j*23,60],[22+j*23,78],[5+j*23,78]],edging:{kind,width:.35,height:.25,piece:1}}))]};await load(p,m);await clickWorld(p,25,25);await button(p,'stoneFinish').selectOption('sawn');assert.equal((await project(p)).objects[0].stone.finish,'sawn');assert.equal(await button(p,'stone-piece').count(),0);await png(p,'#export','stone-finishes-plan.png');await enter3(p,0);await waitText(p,'studioStatus',/edging parts/);await screenshot(p,'stone-finishes-3d');await button(p,'studioClose').click();await p.reload();assert.equal((await project(p)).objects[0].stone.finish,'sawn');return {slabs:2,finishes:4};
});
await run('fitted-fieldstone-and-flagstone',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'rock',type:'hard',kind:'fieldstone',x:15,y:15,w:4,h:3,height:1.4,angle:12},{id:'paving',type:'hard',kind:'flagstonepaving',x:45,y:30,w:30,h:5,height:.16,angle:0},{id:'wall',type:'hard',kind:'fieldstonewall',x:55,y:55,w:24,h:1.4,height:3,angle:0},{id:'border',type:'hard',kind:'fieldstoneborder',x:40,y:75,w:22,h:1,height:.65,angle:0},{id:'edged',type:'bed',points:[[75,65],[92,65],[92,85],[75,85]],edging:{kind:'fieldlimestone',width:.85,height:.55,piece:1.1}}]};await load(p,m);await clickWorld(p,45,30);await button(p,'fieldMaterial').selectOption('sandstone');await button(p,'field-gap').fill('.08');await button(p,'field-gap').press('Tab');assert.equal((await project(p)).objects[1].stone.gap,.08);await clickWorld(p,55,55);await button(p,'field-course').fill('.7');await button(p,'field-course').press('Tab');assert.equal((await project(p)).objects[2].stone.course,.7);const saved=await project(p);await png(p,'#export','fieldstone-plan.png');await enter3(p,0);await waitText(p,'studioStatus',/irregular stone pieces/);await waitText(p,'studioStatus',/edging parts/);await screenshot(p,'fieldstone-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);await button(p,'reportOpen').click();assert.match(await button(p,'reportSheet').innerText(),/Fitted irregular flagstone/);return {objects:5};
});
await run('brick-pattern-paving',async p=>{
 const kinds=['runningbond','runningstackbond','herringbone','basketweave','singlebasketweave','boxbasketweave'];
 const objects=kinds.map((kind,i)=>({id:'brick-'+i,type:'path',x:8+(i%3)*30,y:10+Math.floor(i/3)*35,w:22,h:24,material:'concrete',paving:{kind,material:'clay',piece:2/3,gap:.0125,irregularity:0,angle:kind==='herringbone'?45:0}}));
 await load(p,{version:1,width:100,depth:100,objects});
 const available=await button(p,'newPaving').locator('option').evaluateAll(opts=>opts.map(o=>o.value));
 for(const kind of kinds)assert(available.includes(kind));
 await clickWorld(p,79,57);await button(p,'browsePaving').click();await button(p,'materialCatalogSearch').fill('brick');
 assert.equal(await p.locator('#materialCatalogGrid [data-material-key]').count(),6);
 await p.locator('[data-material-key="singlebasketweave"]').click();assert.equal((await project(p)).objects[5].paving.kind,'singlebasketweave');
 await button(p,'undo').click();assert.equal((await project(p)).objects[5].paving.kind,'boxbasketweave');await clickWorld(p,79,57);
 await button(p,'paving-angle').fill('30');await button(p,'paving-angle').press('Tab');
 await button(p,'paving-gap').fill('.02');await button(p,'paving-gap').press('Tab');
 await button(p,'pavingMaterial').selectOption('buff');
 const saved=await project(p);assert.equal(saved.objects[5].paving.angle,30);assert.equal(saved.objects[5].paving.gap,.02);assert.equal(saved.objects[5].paving.material,'buff');
 await png(p,'#export','brick-patterns-plan.png');await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);
 await enter3(p,0);await waitText(p,'studioStatus',/irregular stone pieces/);await screenshot(p,'brick-patterns-3d');await button(p,'studioClose').click();
 await button(p,'reportOpen').click();assert.match(await button(p,'reportSheet').innerText(),/box basketweave/);assert.match(await button(p,'reportSheet').innerText(),/running & stack bond/);
 return {patterns:6,objects:objects.length};
});
await run('visual-material-catalog',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'material-bed',type:'bed',points:[[10,10],[40,10],[40,40],[10,40]],material:'mulch',edging:{kind:'limestone',width:.9,height:.55,piece:1.2}}]};await load(p,m);await clickWorld(p,20,20);await button(p,'browseSelectedSurface').click();assert(await p.locator('#materialCatalogGrid [data-material-key]').count()>=7);await p.waitForFunction(()=>{const c=document.querySelector('#materialCatalogGrid [data-material-key="gravel"] canvas');return c&&c.getContext('2d').getImageData(40,40,1,1).data[3]>0;});await p.locator('#materialCatalogGrid [data-material-key="gravel"]').click();assert.equal((await project(p)).objects[0].material,'gravel');await button(p,'browseEdging').click();assert(await p.locator('#materialCatalogGrid [data-material-key]').count()>=15);await p.locator('#materialCatalogGrid [data-material-key="limestone"]').click();assert.equal((await project(p)).objects[0].edging.width,.9);await button(p,'browseEdging').click();await button(p,'materialCatalogSearch').fill('stacked sandstone');assert.equal(await p.locator('#materialCatalogGrid [data-material-key]').count(),1);await p.locator('#materialCatalogGrid [data-material-key="stacksandstone"]').click();assert.equal((await project(p)).objects[0].edging.kind,'stacksandstone');await revealSelectionDetails(p,'browsePaving');await button(p,'browsePaving').click();assert(await p.locator('#materialCatalogGrid [data-material-key]').count()>=5);await p.locator('#materialCatalogGrid [data-material-key="mixed"]').click();const saved=await project(p);assert.equal(saved.objects[0].paving.kind,'mixed');await revealSelectionDetails(p,'browsePaving');await button(p,'browsePaving').click();await button(p,'materialCatalogClose').click();assert.deepEqual((await project(p)).objects,saved.objects);await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return {surface:7,edging:14,paving:4};
});
await run('tight-natural-paving-coverage',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'tight',type:'path',x:15,y:15,w:22,h:7,material:'mulch',paving:{kind:'mixed',material:'limestone',piece:1.7,gap:.22,irregularity:.65}}]};await load(p,m);await clickWorld(p,25,18);await button(p,'pavingTight').click();const saved=await project(p);assert.equal(saved.objects[0].paving.gap,.06);const coverage=await p.evaluate(o=>{const P=window.StudioPaving,pts=P.outline(o,v=>v.points),a=P.pieces(o,pts);return a.reduce((n,c)=>n+Math.abs(P.area(c.poly)),0)/Math.abs(P.area(pts));},saved.objects[0]);assert(coverage>.82);await enter3(p,0);await waitText(p,'studioStatus',/irregular stone pieces/);await screenshot(p,'tight-natural-paving');await button(p,'studioClose').click();await p.reload();assert.equal((await project(p)).objects[0].paving.gap,.06);return {coverage};
});
await run('random-natural-rock-placement',async p=>{const m={version:1,width:100,depth:100,objects:[{id:'existing',type:'hard',kind:'boulder',x:10,y:10,w:3,h:2.5,height:2,angle:0}]};await load(p,m);await button(p,'tab-hard').click();await button(p,'hardscapeType').selectOption('boulder');await button(p,'placeHardscape').click();for(const x of [25,35,45,55])await clickWorld(p,x,50);const saved=await project(p),rocks=saved.objects.slice(1);assert.equal(rocks.length,4);assert(rocks.every(o=>Number.isInteger(o.rockVariant)&&o.rockVariant>=0&&o.rockVariant<16));assert(rocks.slice(1).every((o,i)=>o.rockVariant!==rocks[i].rockVariant));assert.deepEqual(saved.objects[0],m.objects[0]);await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return {variants:rocks.map(o=>o.rockVariant)};});
await run('multi-point-stone-border',async p=>{const m={version:1,width:100,depth:100,objects:[{id:'existing',type:'hard',kind:'boulder',x:10,y:10,w:3,h:2.5,height:2,angle:0}]};await load(p,m);await button(p,'tab-hard').click();await button(p,'hardscapeType').selectOption('fieldstoneborder');await button(p,'placeHardscape').click();await button(p,'stoneDrawMode').selectOption('curve');for(const [x,y] of [[20,30],[40,30],[50,50],[70,55]])await clickWorld(p,x,y);assert.equal((await project(p)).objects.length,1);await button(p,'finish').click();const saved=await project(p),runs=saved.objects.slice(1);assert(runs.length>3&&runs.every(o=>o.kind==='fieldstoneborder'&&o.w>0));assert.deepEqual(saved.objects[0],m.objects[0]);await button(p,'undo').click();assert.deepEqual((await project(p)).objects,m.objects);await button(p,'redo').click();assert.deepEqual((await project(p)).objects,saved.objects);await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return {sections:runs.length};});
await run('natural-paving-and-hardscape-catalog',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'patio',type:'path',x:10,y:10,w:20,h:10,material:'dg'},{id:'curve',type:'bed',walkway:true,points:[[40,10],[55,10],[65,20],[65,35],[59,35],[59,23],[52,16],[40,16]],material:'soil'}]};await load(p,m);await clickWorld(p,20,15);await revealSelectionDetails(p,'pavingStyle');await button(p,'pavingStyle').selectOption('fitted');await button(p,'pavingMaterial').selectOption('sandstone');await clickWorld(p,49,13);await revealSelectionDetails(p,'pavingStyle');await button(p,'pavingStyle').selectOption('stepping');await button(p,'paving-gap').fill('.8');await button(p,'paving-gap').press('Tab');const saved=await project(p);assert.equal(saved.objects[1].paving.gap,.8);
 const stats=await p.evaluate(m=>{const P=window.StudioPaving;return m.objects.map(o=>{const pts=P.outline(o,v=>v.points),a=P.pieces(o,pts);return {count:a.length,deterministic:JSON.stringify(a)===JSON.stringify(P.pieces(o,pts)),inside:a.every(c=>c.poly.every(v=>P.inside(v,pts)))};});},saved);assert(stats.every(a=>a.count>0&&a.deterministic&&a.inside));
 await button(p,'tab-hard').click();await button(p,'openHardCatalog').click();await p.waitForFunction(()=>{const c=document.querySelector('[data-hard-catalog-id="bench"] canvas');return c&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(v=>v!==0);});await button(p,'hardCatalogSearch').fill('bench');await p.locator('[data-hard-catalog-id="bench"]').click();assert.equal(await button(p,'hardscapeType').inputValue(),'bench');await clickWorld(p,80,80);await png(p,'#export','natural-paving-plan.png');await enter3(p,0);await waitText(p,'studioStatus',/irregular stone pieces/);await screenshot(p,'natural-paving-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects.slice(0,2),saved.objects);return stats;
});
await run('buried-slab-and-natural-outcrop',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'slab',type:'hard',kind:'buriedslab',x:20,y:25,w:8,h:5,height:1.4,angle:20},{id:'outcrop',type:'hard',kind:'rockoutcrop',x:55,y:50,w:15,h:10,height:3,angle:12}]};await load(p,m);
 const metrics=await p.evaluate(()=>{const F=window.StudioFieldstone,o={id:'test',kind:'rockoutcrop',w:12,h:8,height:2,stone:{burial:35,fragments:8}},a=F.plan(o),b=F.plan(o),slab=F.plan({...o,kind:'buriedslab'})[0];return {deterministic:JSON.stringify(a)===JSON.stringify(b),count:a.length,finite:a.every(c=>c.poly.flat().every(Number.isFinite)&&Number.isFinite(c.offset)&&c.thickness>0),buried:slab.offset-slab.thickness/2+o.height/2<0,exposed:slab.offset+slab.thickness/2+o.height/2>0};});assert(metrics.deterministic&&metrics.finite&&metrics.buried&&metrics.exposed);assert.equal(metrics.count,9);
 await clickWorld(p,55,50);await button(p,'fieldMaterial').selectOption('sandstone');await button(p,'field-burial').fill('55');await button(p,'field-burial').press('Tab');await button(p,'field-fragments').fill('7');await button(p,'field-fragments').press('Tab');const saved=await project(p);assert.deepEqual(saved.objects[1].stone,{material:'sandstone',burial:55,fragments:7});await png(p,'#export','natural-outcrop-plan.png');await enter3(p,0);await waitText(p,'studioStatus',/irregular stone pieces/);await screenshot(p,'natural-outcrop-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);await button(p,'reportOpen').click();assert.match(await button(p,'reportSheet').innerText(),/Layered natural rock outcrop/);return metrics;
});
await run('loose-natural-slab-edging',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'slabbed',type:'bed',points:[[10,10],[42,10],[42,30],[10,30]],edging:{kind:'fieldlimestone',width:1.1,height:.42,piece:1.5}},{id:'stacked',type:'bed',points:[[55,10],[85,10],[85,30],[55,30]],edging:{kind:'stacklimestone',width:1.2,height:.85,piece:1.5}},{id:'naturalwall',type:'hard',kind:'fieldstonewall',x:50,y:50,w:32,h:1.6,height:2.1,angle:12}]};await load(p,m);
 const data=await p.evaluate(()=>{const F=window.StudioFieldstone,E=window.StudioEdging,pts=Array.from({length:120},(_,k)=>[20+10*Math.cos(k*Math.PI/60),20+10*Math.sin(k*Math.PI/60)]),ed=E.defaults('stacklimestone'),a=E.pieces(pts,ed,'test'),b=E.pieces(pts,ed,'test'),slabs=F.slabs({id:'wall',kind:'fieldstonewall',w:20,h:1.2,height:2,stone:{course:.5}});return {deterministic:JSON.stringify(a)===JSON.stringify(b),count:a.length,heights:new Set(a.map(x=>x.h)).size,upper:a.some(x=>x.z>ed.height/2),rows:new Set(slabs.map(x=>x.row)).size,finite:a.every(x=>[x.x,x.y,x.l,x.w,x.h,x.z,x.angle].every(Number.isFinite)),capped:E.pieces(pts,ed,'test',20).length<=20};});assert(data.deterministic&&data.finite&&data.upper&&data.capped);assert(data.count<120&&data.heights>2&&data.rows===4);
 await clickWorld(p,70,20);await button(p,'edgeMaterial').selectOption('stacksandstone');assert.equal((await project(p)).objects[1].edging.kind,'stacksandstone');const saved=await project(p);await png(p,'#export','loose-natural-slab-plan.png');await enter3(p,0);await waitText(p,'studioStatus',/edging parts/);await screenshot(p,'loose-natural-slab-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return data;
});
await run('ecological-workspace-and-leaf-litter',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'leaves',type:'bed',points:[[10,10],[30,10],[30,30],[10,30]],material:'leaflitter'},{id:'brush',type:'hard',kind:'brushpile',x:50,y:50,w:9,h:7,height:3,angle:0}]};await load(p,m);await button(p,'tab-ecodesign').click();assert.match(await button(p,'ecoDesignInventory').innerText(),/Leaf litter.*400 sq ft/);assert.match(await button(p,'ecoDesignInventory').innerText(),/Wildlife brush pile.*1 ea/);await button(p,'ecoBrowseHabitat').click();assert.equal(await button(p,'hardCatalogGroup').inputValue(),'Ecological habitat');await button(p,'hardCatalogClose').click();await p.locator('[data-eco-surface="leaflitter"]').click();assert.equal(await button(p,'surface').inputValue(),'leaflitter');await button(p,'tab-ecodesign').click();await button(p,'ecoShallowPool').click();assert.equal(await button(p,'waterKind').inputValue(),'pond');await clickWorld(p,60,10);await clickWorld(p,80,10);await clickWorld(p,80,30);await clickWorld(p,60,30);await button(p,'finish').click();const saved=await project(p);assert.equal(saved.objects.at(-1).basinDepth,.25);await button(p,'tab-ecodesign').click();await button(p,'ecoDesignReport').click();assert.match(await button(p,'ecoContent').innerText(),/Designed habitat features/);await button(p,'ecoClose').click();await png(p,'#export','ecological-workspace-plan.png');await enter3(p,0);await screenshot(p,'ecological-workspace-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return {habitatInventory:true,leafLitter:true,shallowPool:true};
});
await run('surface-selection-under-objects',async p=>{const m={version:1,width:100,depth:100,objects:[{id:'pad',type:'bed',points:[[20,20],[30,20],[30,28],[20,28]],material:'gravel'},{id:'lid',type:'hard',kind:'utilitylid',x:25,y:24,w:2.1,h:2.1,height:.12,angle:0}]};await load(p,m);await p.locator('#surfaceSelectPanel').evaluate(e=>e.open=true);await p.locator('#surfacePick').selectOption('pad');await p.locator('#surfaceCenterX').fill('29');await p.locator('#surfaceCenterX').press('Tab');await until(p,()=>JSON.parse(localStorage.getItem('glassroot-studio-v1'))?.objects.find(o=>o.id==='pad')?.points[0][0]===24);const next=await project(p);assert.deepEqual(next.objects.find(o=>o.id==='lid'),m.objects[1]);assert.deepEqual(next.objects.find(o=>o.id==='pad').points,[[24,20],[34,20],[34,28],[24,28]]);await enter3(p,0);await p.locator('#surfaceSelectPanel').evaluate(e=>e.open=true);await button(p,'surfacePick').selectOption('pad');const canvas=await p.locator('#studioHost canvas').elementHandle();assert(canvas);await button(p,'surfaceCenterX').fill('32');await button(p,'surfaceCenterX').press('Tab');await waitText(p,'studioStatus',/1 surface layer refreshes/);assert.deepEqual((await project(p)).objects.find(o=>o.id==='pad').points,[[27,20],[37,20],[37,28],[27,28]]);assert(await canvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Moving a bed retains the original WebGL canvas');await button(p,'selectedSurface').selectOption('concrete');await waitText(p,'studioStatus',/2 surface layer refreshes/);assert.equal((await project(p)).objects.find(o=>o.id==='pad').material,'concrete');await button(p,'undo').click();await waitText(p,'studioStatus',/3 surface layer refreshes/);assert.equal((await project(p)).objects.find(o=>o.id==='pad').material,'gravel');assert(await canvas.evaluate(e=>e===document.querySelector('#studioHost canvas')),'Material and undo retain canvas');return {movedSurface:true,independentSurfaceRefreshes:3};});
await run('grouped-property-example-menu',async p=>{
 await button(p,'demo').click();const dialog=button(p,'gardenExampleDialog');await dialog.waitFor({state:'visible'});
 assert.equal(await dialog.locator('[data-example-group]').count(),4);assert.equal(await dialog.locator('[data-property-example]').count(),7);
 assert.deepEqual(await dialog.locator('[data-property-example]').evaluateAll(a=>a.map(b=>b.dataset.propertyExample)),['builder','traditional','ecology','modern','country','wooded','monarch']);
 await dialog.locator('[data-example-group="acreage"] summary').click();assert(!(await dialog.locator('[data-property-example="country"]').isVisible()));await dialog.locator('[data-example-group="acreage"] summary').click();
 await button(p,'gardenExampleClose').click();const previous=await project(p);
 await p.setViewportSize({width:390,height:844});await button(p,'mobileMore').click();await button(p,'demo').click();await dialog.waitFor({state:'visible'});
 const box=await dialog.boundingBox();assert(box&&box.width<=390&&box.height<=844);
 await dialog.locator('[data-property-example="modern"]').click();await count(p,63);assert(!(await dialog.isVisible()));
 await button(p,'undo').click();assert.deepEqual(await project(p),previous);
 return {groups:4,examples:7,mobile:true,undo:true};
});
await run('monarch-waystation-example',async p=>{await button(p,'demo').click();await p.locator('[data-property-example="monarch"]').click();await count(p,40);const m=await project(p);assert.deepEqual(m.boundary,[[0,0],[20,0],[20,20],[0,20]]);assert.equal(m.depth,20);assert.equal(m.objects.length,43);const bed=m.objects.find(o=>o.type==='bed'&&o.material==='arboristchips');assert.deepEqual(bed.points,[[5,5],[15,5],[15,15],[5,15]]);for(const [id,n] of Object.entries({"p4":6,"p2":6,"p0":6,"p3":6,"tz-ageratina-havanensis":2,"tz-symphyotrichum-oblongifolium":4,"tz-asclepias-viridis":5,"tz-asclepias-tuberosa":5}))assert.equal(m.objects.filter(o=>o.type==='plant'&&o.species===id).length,n);await png(p,'#export','monarch-waystation-plan.png');const info=await enter3(p,40);await screenshot(p,'monarch-waystation-3d');return {plants:40,milkweeds:10,area:100,...info};});
await run('modern-townhome-example',async p=>{await button(p,'demo').click();await p.locator('[data-property-example="modern"]').click();await count(p,63);const m=await project(p);assert.deepEqual(m.boundary,[[0,0],[36,0],[36,96],[0,96]]);assert.equal(m.objects.length,109);const home=m.objects.find(o=>o.type==='house');assert.equal(home.architecture.roof,'flat');assert.equal(home.architecture.pitch,0);for(const [kind,n] of [['modernfountain',1],['modernplanter',2],['slatscreen',12],['pergola',1],['outdoorsofa',1],['outdoorarmchair',2]])assert.equal(m.objects.filter(o=>o.kind===kind).length,n);assert(await p.evaluate(()=>window.StudioToolSections.hardSection('modernfountain')==='water'&&window.StudioYardObjects.parts({kind:'modernfountain'}).length>10));await png(p,'#export','modern-townhome-plan.png');const info=await enter3(p,63);await screenshot(p,'modern-townhome-3d');return {plants:63,objects:109,...info};});
await run('country-acreage-example',async p=>{await button(p,'demo').click();await p.locator('[data-property-example="country"]').click();await count(p,805);const m=await project(p);assert.deepEqual(m.boundary,[[0,0],[150,0],[150,290],[0,290]]);assert.equal(m.objects.length,879);assert(m.objects.some(o=>o.groundHabitat?.mowing==='none'&&o.points.length>4));assert(m.objects.some(o=>o.groundHabitat?.mowing==='reduced'&&o.points.length>4));assert.equal(m.objects.filter(o=>o.kind==='pergola').length,1);assert.equal(m.objects.filter(o=>o.kind==='diningchair').length,4);assert.equal(m.objects.filter(o=>o.kind==='pathlight').length,4);assert.equal(m.objects.filter(o=>o.walkway&&o.material==='arboristchips').length,12);await png(p,'#export','country-acreage-plan.png');const info=await enter3(p,805);await screenshot(p,'country-acreage-3d');return {plants:805,objects:879,...info};});
await run('anonymous-wooded-acreage-example',async p=>{
 await button(p,'demo').click();await p.locator('[data-property-example="wooded"]').click();await until(p,()=>JSON.parse(localStorage.getItem('glassroot-studio-v1'))?.width===150);
 const m=await project(p);assert.equal(m.depth,290);assert(!m.geo&&!m.aerial);assert.equal(m.objects.length,311);
 assert.equal(new Set(m.objects.map(o=>o.id)).size,m.objects.length);
 for(const [type,n] of [['plant',61],['hard',199],['bed',50],['house',1]])assert.equal(m.objects.filter(o=>o.type===type).length,n);
 const trails=m.objects.filter(o=>o.walkway&&o.material==='arboristchips');assert.equal(trails.length,7);assert(trails.every(o=>o.points.length>=4));
 assert.equal(m.objects.filter(o=>o.material==='horseherb').length,3);
 assert.equal(m.objects.filter(o=>o.material==='shortgrass').length,3);
 assert.equal(m.objects.filter(o=>o.material==='tallgrass').length,24);
 const roots=m.objects.filter(o=>o.wallPath);assert.equal(roots.length,7);
 for(const o of m.objects.filter(o=>o.wallGroup))assert(roots.some(r=>r.id===o.wallGroup),'Wall member resolves to retained centerline');
 for(const o of m.objects.filter(o=>o.deckMount))assert(m.objects.some(d=>d.id===o.deckMount.deck&&d.kind==='deck'),'Deck furniture reference resolves');
 assert.equal(m.views.length,15);assert.equal(new Set(m.views.map(v=>v.id)).size,15);
 assert(m.views.every(v=>v.mode==='walk'&&Number.isFinite(v.camera.walk.yaw)));assert.deepEqual(m.grade,{x:-.8,y:-2});
 await png(p,'#export','acreage-example-plan.png');const info=await enter3(p,61);await screenshot(p,'acreage-example-3d');
 await openDetails(p,'studioViewsPanel');const deck=m.views.find(v=>v.name.includes('Deck looking'))||m.views[0];
 await button(p,'studioSavedViews').selectOption(deck.id);await button(p,'studioViewRecall').click();await until(p,()=>document.getElementById('studioMode').value==='walk');
 await button(p,'studioClose').click();await button(p,'undo').click();assert.notEqual((await project(p)).width,150);await button(p,'redo').click();assert.deepEqual(await project(p),m);
 return {objects:311,plants:61,linkedWalls:7,views:15,...info};
});
await run('ground-habitat-management',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'litter',type:'bed',points:[[10,10],[30,10],[30,30],[10,30]],material:'leaflitter'},{id:'meadow',type:'bed',points:[[45,10],[65,10],[65,30],[45,30]],material:'grass',groundHabitat:{coverage:'patchy',mowing:'none'}},{id:'rocks',type:'hard',kind:'rockpile',x:50,y:60,w:6,h:5,height:2,angle:0}]};await load(p,m);await clickWorld(p,20,20);await p.locator('details').filter({has:p.getByText('Ground habitat & management',{exact:true})}).locator('summary').click();await button(p,'eco-ground-coverage').selectOption('sparse');await clickWorld(p,50,60);await button(p,'field-fragments').fill('20');await button(p,'field-fragments').press('Tab');const saved=await project(p);assert.equal(saved.objects[0].groundHabitat.coverage,'sparse');assert.equal(saved.objects[2].stone.fragments,20);await button(p,'tab-ecodesign').click();assert.match(await button(p,'ecoDesignInventory').innerText(),/No-mow area.*400 sq ft/);await png(p,'#export','ground-habitat-plan.png');await enter3(p,0);await screenshot(p,'ground-habitat-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return {groundHabitat:true,rockpile:true};
});
await run('ecological-habitat-expansion',async p=>{
 const kinds=['wildlifebasin','deadhedge','dormantstems'],m={version:1,width:100,depth:100,objects:[...kinds.map((kind,j)=>({id:kind,type:'hard',kind,x:20+j*25,y:50,w:kind==='deadhedge'?12:4,h:3,height:kind==='wildlifebasin'?.5:3,angle:0})),{id:'seasonal',type:'bed',feature:'pond',points:[[10,10],[30,10],[30,30],[10,30]],basinDepth:.65,seasonalState:'filled'}]};await load(p,m);await clickWorld(p,20,50);await button(p,'eco-object-water').selectOption('dry');await clickWorld(p,45,50);await button(p,'eco-object-density').fill('18');await button(p,'eco-object-density').press('Tab');await clickWorld(p,20,20);await button(p,'seasonalPoolState').selectOption('dry');const saved=await project(p);assert.equal(saved.objects[0].ecoObject.water,'dry');assert.equal(saved.objects[1].ecoObject.density,18);assert.equal(saved.objects[3].seasonalState,'dry');await button(p,'tab-ecodesign').click();assert.match(await button(p,'ecoDesignInventory').innerText(),/Seasonal pool \(dry\)/);await png(p,'#export','ecological-expansion-plan.png');await enter3(p,0);await screenshot(p,'ecological-expansion-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return {newObjects:3,seasonalPool:true};
});
await run('ecological-deadwood-habitat',async p=>{
 const kinds=['brushpile','deadwoodsnag','hollowlog','rootedstump'],m={version:1,width:100,depth:100,objects:kinds.map((kind,j)=>({id:kind,type:'hard',kind,x:20+j*20,y:40,w:kind==='hollowlog'?9:6,h:kind==='hollowlog'?3:5,height:kind==='deadwoodsnag'?12:3,angle:15}))};await load(p,m);await clickWorld(p,20,40);await button(p,'habitatDecay').selectOption('2');await button(p,'habitatDensity').fill('45');await button(p,'habitatDensity').press('Tab');const saved=await project(p);assert.deepEqual(saved.objects[0].habitat,{decay:2,density:45});const stats=await p.evaluate(m=>m.objects.map(o=>{const H=window.StudioHabitat,a=H.pieces(o);return {kind:o.kind,parts:a.length,hollow:a.some(v=>v.hollow>0),finite:a.every(v=>v.radii.every(r=>r>0)&&v.pts.flat().every(Number.isFinite)&&H.rings(v).flat(2).every(Number.isFinite)),deterministic:JSON.stringify(a)===JSON.stringify(H.pieces(o))};}),saved);assert(stats.every(a=>a.finite&&a.deterministic));assert(stats.slice(1).every(a=>a.hollow));await button(p,'tab-hard').click();await button(p,'openHardCatalog').click();await button(p,'hardCatalogGroup').selectOption('Ecological habitat');assert(await p.locator('#hardCatalogGrid [data-hard-catalog-id]').count()>=9);for(const k of kinds)assert.equal(await p.locator('#hardCatalogGrid [data-hard-catalog-id="'+k+'"]').count(),1);await button(p,'hardCatalogClose').click();await png(p,'#export','ecological-habitat-plan.png');await enter3(p,0);await screenshot(p,'ecological-habitat-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return stats;
});
await run('rustic-fence-collection',async p=>{
 const kinds=['splitrail','cedarposts','ranchwire','wovenbranch'],m={version:1,width:100,depth:100,objects:kinds.map((kind,j)=>({id:kind,type:'hard',kind,x:50,y:15+j*20,w:32,h:.8,height:4,angle:0}))};await load(p,m);await clickWorld(p,50,15);await button(p,'fenceWildness').selectOption('2');await button(p,'fence-spacing').fill('4');await button(p,'fence-spacing').press('Tab');await button(p,'fence-rails').fill('3');await button(p,'fence-rails').press('Tab');const saved=await project(p);assert.deepEqual(saved.objects[0].fence,{wildness:2,spacing:4,rails:3});const stats=await p.evaluate(m=>m.objects.map(o=>{const F=window.StudioFences,a=F.pieces(o);return {kind:o.kind,parts:a.length,posts:a.filter(v=>v.kind==='post').length,finite:a.every(v=>v.radius>0&&v.pts.flat().every(Number.isFinite)),deterministic:JSON.stringify(a)===JSON.stringify(F.pieces(o))};}),saved);assert(stats.every(a=>a.finite&&a.deterministic&&a.posts>=2));assert.equal(stats[0].posts,9);await button(p,'tab-hard').click();await button(p,'openHardCatalog').click();await button(p,'hardCatalogGroup').selectOption('Wood & structures');for(const k of kinds)assert.equal(await p.locator('#hardCatalogGrid [data-hard-catalog-id="'+k+'"]').count(),1);await button(p,'hardCatalogClose').click();await png(p,'#export','rustic-fence-plan.png');await enter3(p,0);await screenshot(p,'rustic-fences-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return stats;
});
await run('rustic-log-edging-and-habitat',async p=>{
 const m={version:1,width:100,depth:100,objects:[{id:'fallen',type:'hard',kind:'habitatlog',x:20,y:25,w:12,h:1.6,height:1.4,angle:20},{id:'border',type:'hard',kind:'rusticlogborder',x:50,y:50,w:30,h:1,height:.8,angle:0},{id:'bed',type:'bed',points:[[10,65],[35,65],[35,85],[10,85]],edging:{kind:'rusticlog',width:1,height:.8,piece:6}}]};await load(p,m);await clickWorld(p,50,50);await button(p,'logWildness').selectOption('2');await button(p,'logPiece').fill('4');await button(p,'logPiece').press('Tab');assert.deepEqual((await project(p)).objects[1].log,{wildness:2,piece:4});await clickWorld(p,20,75);await button(p,'edgeWildness').selectOption('2');assert.equal((await project(p)).objects[2].edging.wildness,2);const saved=await project(p);await png(p,'#export','rustic-log-plan.png');await enter3(p,0);await waitText(p,'studioStatus',/edging parts/);await screenshot(p,'rustic-log-3d');await button(p,'studioClose').click();await p.reload();assert.deepEqual((await project(p)).objects,saved.objects);return {rusticObjects:3};
});
for(const [name,n,w,h] of [['one-acre',1000,220,198],['restoration',5000,660,660],...(process.env.QA_STRESS==='1'?[['stress',19990,1320,660]]:[])]){
  await run(name,async p=>{await load(p,fixture(name,n,w,h));const metrics=await enter3(p,n);await button(p,'studioMode').selectOption('walk');await waitText(p,'studioStatus',/Walkthrough/);metrics.walk=await ready3(p,n);await screenshot(p,name+'-walk');await button(p,'studioMode').selectOption('orbit');await waitText(p,'studioStatus',/Three\.js/);metrics.orbit=await ready3(p,n);await screenshot(p,name+'-orbit');return metrics;});
}
}finally{await browser.close();await writeFile(resolve(dir,'results.json'),JSON.stringify(results,null,2));}
if(results.some(r=>!r.passed))process.exitCode=1;
