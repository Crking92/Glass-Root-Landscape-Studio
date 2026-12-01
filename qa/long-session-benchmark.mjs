// Long-session benchmark; resource instrumentation exists only in a routed test-browser copy.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir,writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const base=process.env.STUDIO_URL||'http://127.0.0.1:8765/',dir=resolve(process.env.SESSION_OUTPUT||'session-results');
const counts=(process.env.SESSION_COUNTS||'500,5000').split(',').map(Number).filter(n=>Number.isInteger(n)&&n>=100&&n<=15000);
const cycles=Math.max(3,Math.min(40,Math.floor(Number(process.env.SESSION_CYCLES)||12)));
await mkdir(dir,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const report={revision:process.env.GITHUB_SHA||null,browser:browser.version(),backend:'headless Chromium / SwiftShader',cycles,notes:'Resource counts are renderer/session-owned counts, not GPU bytes. CDP heap after optional GC includes editor history, caches and DOM. Identical-state cycle checkpoints after two warmup cycles; report heap trend without a hard heap threshold.',results:[]};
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
const save=()=>writeFile(resolve(dir,'results.json'),JSON.stringify(report,null,2));
const median=a=>{const v=[...a].sort((x,y)=>x-y),i=Math.floor(v.length/2);return v.length?v.length%2?v[i]:(v[i-1]+v[i])/2:null;};
async function edit(p,action,n){
 return p.evaluate(({action,n})=>new Promise((resolve,reject)=>{
  const s=document.getElementById('studioStatus'),host=document.getElementById('studioHost'),old=host.querySelector('canvas'),start=performance.now();let timer;
  const observer=new MutationObserver(()=>{const text=s.textContent||'',canvas=host.querySelector('canvas');if(canvas&&text.includes(n.toLocaleString('en-US')+' plants ·')&&text.includes('draw calls')){observer.disconnect();clearTimeout(timer);resolve({ms:performance.now()-start,retained:old===canvas,status:text});}});
  observer.observe(s,{childList:true,characterData:true,subtree:true});timer=setTimeout(()=>{observer.disconnect();reject(Error('render timeout '+s.textContent));},120000);
  try{if(action.id)document.getElementById(action.id).click();else if(action.button){const b=[...document.querySelectorAll('#selection button')].find(e=>e.textContent.trim()===action.button);if(!b)throw Error('Missing '+action.button);b.click();}else{const e=action.field?document.getElementById(action.field):[...document.querySelectorAll('#selection input')].find(e=>e.getAttribute('aria-label')===action.label);if(!e)throw Error('Missing inspector field');e.value=String(action.value);e.dispatchEvent(new Event('change',{bubbles:true}));}}catch(e){observer.disconnect();clearTimeout(timer);reject(e);}
 }),{action,n});
}
async function scenario(n){
 const item={plants:n,passed:false,checkpoints:[],operations:[],errors:[]};report.results.push(item);
 const ctx=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1,locale:'en-US',reducedMotion:'no-preference'});ctx.setDefaultTimeout(120000);const p=await ctx.newPage(),cdp=await ctx.newCDPSession(p);
 let patched=false;p.on('pageerror',e=>item.errors.push(e.message));p.on('console',m=>{if(/shader error|VALIDATE_STATUS.*false|THREE\.WebGLProgram.*error|context lost/i.test(m.text()))item.errors.push(m.text());});
 try{
  await p.route(/\/studio-three\.js(?:\?|$)/,async route=>{const res=await route.fetch(),body=await res.text(),needle='function request(){if(!disposed&&!frame)frame=requestAnimationFrame(draw);}';if(body.split(needle).length!==2)throw Error('Resource hook no longer matches renderer');patched=true;const probe='window.__sessionResources=()=>({geometries:geometries.size,materials:materials.size,textures:textures.size,cleanupCallbacks:cleanup.size,meshCacheEntries:meshCache.size,costCacheEntries:costCache.size,activePlantMeshes:activeMeshes.size,qualityEntries:previousQuality.size,plantMeshBytes:meshBytes,geometryBuilds,bucketBuilds,cacheEvictions,rendererGeometries:renderer.info.memory.geometries,rendererTextures:renderer.info.memory.textures,sceneNodes:(()=>{let n=0;scene.traverse(()=>n++);return n;})()});';await route.fulfill({response:res,body:body.replace(needle,probe+needle)});});
  await p.goto(base,{waitUntil:'domcontentloaded'});await p.locator('#cv').waitFor({state:'visible'});await p.waitForFunction(()=>document.querySelectorAll('[data-plant-id]').length>100);
  const name='session-'+n,m=fixture(name,n,n>1000?660:220,n>1000?660:198);m.objects=m.objects.filter(o=>!o.feature);m.objects.splice(1,0,{id:name+'-bed',type:'bed',material:'gravel',points:[[10,10],[24,10],[24,20],[10,20]]});
  await p.locator('#file').setInputFiles({name:'session.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(m))});await p.waitForFunction(({id,len})=>{const s=JSON.parse(localStorage.getItem('glassroot-studio-v1'));return s?.objects.length===len&&s.objects[0].id===id;},{id:m.objects[0].id,len:m.objects.length});
  await p.locator('#viewStudio').click();await p.waitForFunction(n=>document.getElementById('studioStatus').textContent.includes(n.toLocaleString('en-US')+' plants ·')&&document.getElementById('studioStatus').textContent.includes('draw calls'),n);assert(patched);
  const canvas=await p.locator('#studioHost canvas').elementHandle();assert(canvas);
  const project=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('glassroot-studio-v1')));
  const original=(await project()).objects;
  async function checkpoint(cycle){await p.waitForTimeout(250);let heap=null;try{await cdp.send('HeapProfiler.collectGarbage');heap=await cdp.send('Runtime.getHeapUsage');}catch{}const resource=await p.evaluate(()=>window.__sessionResources());item.checkpoints.push({cycle,...resource,heapUsedBytes:heap?.usedSize??null,heapTotalBytes:heap?.totalSize??null});}
  async function op(label,action,expected=n){const x=await edit(p,action,expected);assert(x.retained,label+' unexpectedly rebuilt canvas');item.operations.push({cycle,label,ms:x.ms});}
  let cycle=0;await checkpoint(0);
  for(cycle=1;cycle<=cycles;cycle++){
   await p.locator('#studioPlantPick').selectOption(name+'-p0');await p.waitForTimeout(100);await op('plant height',{label:'Height (ft)',value:3.2});await op('plant undo',{id:'undo'});
   await p.locator('#studioPlantPick').selectOption(name+'-bench');await p.waitForTimeout(100);await op('bench rotate',{label:'Rotation (degrees)',value:40});await op('bench undo',{id:'undo'});
   await p.locator('#studioPlantPick').selectOption(name+'-bench');await p.waitForTimeout(100);await op('bench duplicate',{button:'Duplicate'});await op('bench delete',{button:'Delete'});await op('delete undo',{id:'undo'});await op('delete redo',{id:'redo'});
   await p.locator('#surfaceSelectPanel').evaluate(e=>e.open=true);await p.locator('#surfacePick').selectOption(name+'-bed');await p.waitForTimeout(100);await op('surface material',{field:'selectedSurface',value:'concrete'});await op('surface undo',{id:'undo'});
   assert.deepEqual((await project()).objects,original,'Cycle must return to identical property');assert(await canvas.evaluate(e=>e===document.querySelector('#studioHost canvas')));
   await checkpoint(cycle);await save();
  }
  const warm=item.checkpoints.find(x=>x.cycle===2),last=item.checkpoints.at(-1),keys=['geometries','materials','textures','cleanupCallbacks','activePlantMeshes','rendererGeometries','rendererTextures','sceneNodes','meshCacheEntries','costCacheEntries','plantMeshBytes'];
  item.steadyStateDelta=Object.fromEntries(keys.map(k=>[k,last[k]-warm[k]]));item.heapDeltaBytes=last.heapUsedBytes!==null&&warm.heapUsedBytes!==null?last.heapUsedBytes-warm.heapUsedBytes:null;
  item.latency={firstThreeMedianMs:median(item.operations.filter(o=>o.cycle<=3).map(o=>o.ms)),lastThreeMedianMs:median(item.operations.filter(o=>o.cycle>cycles-3).map(o=>o.ms))};
  item.resourceGrowthFlags=keys.filter(k=>last[k]>warm[k]);item.stableOwnedResources=['materials','textures','cleanupCallbacks','activePlantMeshes','sceneNodes'].every(k=>last[k]<=warm[k]);assert(last.costCacheEntries<=2048,'Cost cache exceeded cap');assert.deepEqual(item.errors,[]);item.passed=true;
 }catch(e){item.failure=String(e.stack||e);try{await p.screenshot({path:resolve(dir,'session-'+n+'-failure.png')});}catch{}}
 finally{await ctx.close();await save();console.log(JSON.stringify({plants:n,passed:item.passed,failure:item.failure,operations:item.operations.length,steadyStateDelta:item.steadyStateDelta,heapDeltaBytes:item.heapDeltaBytes,latency:item.latency,resourceGrowthFlags:item.resourceGrowthFlags,stableOwnedResources:item.stableOwnedResources,checkpoints:item.checkpoints}));}
}
try{for(const n of counts)await scenario(n);}finally{await browser.close();await save();}
if(!report.results.length||report.results.some(x=>!x.passed))process.exitCode=1;
