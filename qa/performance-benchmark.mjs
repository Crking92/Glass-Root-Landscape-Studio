// Reproducible editor benchmark. Controlled A/B: same revision and fixture; baseline intercepts
// the renderer module ONLY in the benchmark browser to force updateModel to return false.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir,writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { cpus,totalmem,platform,release } from 'node:os';
const base=process.env.STUDIO_URL||'http://127.0.0.1:8765/',dir=resolve(process.env.BENCH_OUTPUT||'benchmark-results');
const sizes=[['residential',100,80,136],['subdivision',500,80,136],['acreage',1500,220,198],['restoration',5000,660,660],['stress-10k',10000,900,660],['stress-15k',15000,1100,660]];
const requested=process.env.BENCH_COUNTS?new Set(process.env.BENCH_COUNTS.split(',').map(Number)):null;
const reps=Math.max(1,Math.min(5,Number(process.env.BENCH_REPS)||3));
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const results=[],metadata={schema:1,revision:process.env.GITHUB_SHA||null,utc:new Date().toISOString(),browser:browser.version(),backend:'Chromium headless, SwiftShader software WebGL',platform:platform()+' '+release(),cpu:cpus()[0]?.model,cpuCount:cpus().length,ramBytes:totalmem(),viewport:{width:1440,height:1000},deviceScaleFactor:1,reps,notes:'Synthetic ten-species fixtures; CPU/frame from Studio is smoothed CPU time, not GPU FPS. Status intervals are render-completion notifications, not display FPS. Baseline forces full rebuild in a routed copy of the same renderer; no production files changed. First render includes module/asset startup; edit latency begins at DOM change dispatch.'};
await mkdir(dir,{recursive:true});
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
function median(a){if(!a.length)return null;const b=[...a].sort((x,y)=>x-y),i=Math.floor(b.length/2);return b.length%2?b[i]:(b[i-1]+b[i])/2;}
function stats(a){const sorted=[...a].sort((x,y)=>x-y);return {n:a.length,medianMs:median(a),p95Ms:a.length?sorted[Math.ceil(a.length*.95)-1]:null,rawMs:a};}
function parseStatus(status){const number=re=>{const v=status.match(re)?.[1];return v===undefined?null:Number(v.replaceAll(',',''));};return {status,triangles:number(/([\d,]+) plant triangles/),drawCalls:number(/([\d,]+) draw calls/),smoothedCpuMs:number(/([\d.]+) ms CPU\/frame/),plantMeshMiB:number(/([\d.]+) MiB plant mesh arrays/),meshBuilds:number(/([\d,]+) mesh builds/),batchBuilds:number(/([\d,]+) batch builds/),cacheEvictions:number(/([\d,]+) cache evictions/),lodPasses:number(/([\d,]+) LOD passes/),hardscapeEdits:number(/([\d,]+) in-place hardscape edits/),layerRefreshes:number(/([\d,]+) hardscape layer refreshes/)};}
async function save(){const report={metadata,results};await writeFile(resolve(dir,'results.json'),JSON.stringify(report,null,2));const cols=['name','plants','mode','passed','firstRenderMs','plantEditMedianMs','benchEditMedianMs','plantCanvasRetained','benchCanvasRetained','triangles','drawCalls','plantMeshMiB','navigationMedianIntervalMs','failure'];const esc=v=>'"'+String(v??'').replaceAll('"','""')+'"';const rows=results.map(x=>[x.name,x.plants,x.mode,x.passed,x.firstRenderMs,x.plantEdit?.medianMs,x.benchEdit?.medianMs,x.plantCanvasRetained,x.benchCanvasRetained,x.rest?.triangles,x.rest?.drawCalls,x.rest?.plantMeshMiB,x.navigation?.medianMs,x.failure]);await writeFile(resolve(dir,'results.csv'),[cols,...rows].map(row=>row.map(esc).join(',')).join('\n')+'\n');}
async function measure(p,{id=null,label=null,value=null,n}){
 return p.evaluate(({id,label,value,n})=>new Promise((resolve,reject)=>{
  const status=document.getElementById('studioStatus'),host=document.getElementById('studioHost'),old=host.querySelector('canvas'),expected=n.toLocaleString('en-US')+' plants ·';
  const start=performance.now();let timer;const observer=new MutationObserver(()=>{const text=status.textContent||'',canvas=host.querySelector('canvas');if(canvas&&text.includes(expected)&&text.includes('draw calls')){observer.disconnect();clearTimeout(timer);resolve({ms:performance.now()-start,retained:!!old&&old===canvas,status:text});}});
  observer.observe(status,{childList:true,characterData:true,subtree:true});timer=setTimeout(()=>{observer.disconnect();reject(new Error('Timed out waiting for rendered status: '+status.textContent));},120000);
  try{if(id)document.getElementById(id).click();else{const input=[...document.querySelectorAll('#selection input')].find(e=>e.getAttribute('aria-label')===label);if(!input)throw Error('Missing inspector field '+label);input.value=String(value);input.dispatchEvent(new Event('change',{bubbles:true}));}}catch(e){observer.disconnect();clearTimeout(timer);reject(e);}
 }),{id,label,value,n});
}
async function scenario(name,n,w,h,mode){
 const item={name,plants:n,width:w,depth:h,mode,passed:false};results.push(item);
 const ctx=await browser.newContext({viewport:metadata.viewport,deviceScaleFactor:1,locale:'en-US',reducedMotion:'no-preference'});ctx.setDefaultTimeout(120000);const p=await ctx.newPage();const errors=[];let patched=false;
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(/shader error|VALIDATE_STATUS.*false|THREE\.WebGLProgram.*error|context lost/i.test(m.text()))errors.push(m.text());});
 try{
  if(mode==='forced-full-rebuild')await p.route(/\/studio-three\.js(?:\?|$)/,async route=>{const response=await route.fetch(),body=await response.text(),needle='function updateModel(next){if(disposed)return false;';if(body.split(needle).length!==2)throw Error('Baseline interception no longer matches current renderer');patched=true;await route.fulfill({response,body:body.replace(needle,needle+'return false;')});});
  await p.goto(base,{waitUntil:'domcontentloaded'});await p.locator('#cv').waitFor({state:'visible'});await p.waitForFunction(()=>document.querySelectorAll('[data-plant-id]').length>100);
  const m=fixture(name,n,w,h);await p.locator('#file').setInputFiles({name:'benchmark.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(m))});await p.waitForFunction(({n,name})=>{const m=JSON.parse(localStorage.getItem('glassroot-studio-v1'));return m?.objects.length===n+6&&m.objects[0]?.id===name+'-house';},{n,name});
  const initial=await measure(p,{id:'viewStudio',n});item.firstRenderMs=initial.ms;item.initial=parseStatus(initial.status);assert(item.initial.triangles>0&&item.initial.triangles<=1800000);if(mode==='forced-full-rebuild')assert(patched,'Baseline not intercepted');
  await p.waitForTimeout(400);await p.locator('#studioMode').selectOption('orbit');await p.waitForTimeout(200);
  const box=await p.locator('#studioHost canvas').boundingBox();assert(box);await p.evaluate(()=>{const s=document.getElementById('studioStatus'),times=[];window.__benchNavigation={times,observer:new MutationObserver(()=>{if(s.textContent.includes('draw calls'))times.push(performance.now());})};window.__benchNavigation.observer.observe(s,{childList:true,subtree:true,characterData:true});});
  await p.mouse.move(box.x+box.width*.48,box.y+box.height*.45);await p.mouse.down();await p.mouse.move(box.x+box.width*.68,box.y+box.height*.52,{steps:16});await p.mouse.up();await p.waitForTimeout(400);
  const times=await p.evaluate(()=>{const b=window.__benchNavigation;b.observer.disconnect();delete window.__benchNavigation;return b.times;});item.navigation=stats(times.slice(1).map((t,i)=>t-times[i]));
  await p.locator('#studioMode').selectOption('select');
  for(const [type,id,label,field] of [['plant',name+'-p0','Height (ft)','height'],['bench',name+'-bench','Rotation (degrees)','angle']]){
   await p.locator('#studioPlantPick').selectOption(id);await p.waitForTimeout(300);const samples=[],retained=[];
   const original=m.objects.find(o=>o.id===id)[field];
   for(let i=0;i<reps;i++){const value=original+(i%2===0?(type==='plant'?.2:15):0),a=await measure(p,{label,value,n});samples.push(a.ms);retained.push(a.retained);const stored=await p.evaluate(({id,field})=>JSON.parse(localStorage.getItem('glassroot-studio-v1')).objects.find(o=>o.id===id)[field],{id,field});assert.equal(stored,value);await p.waitForTimeout(300);}
   item[type+'Edit']=stats(samples);item[type+'CanvasRetained']=retained.every(Boolean);assert.equal(item[type+'CanvasRetained'],mode==='incremental',type+' canvas retention');
  }
  item.rest=parseStatus(await p.locator('#studioStatus').textContent());assert.deepEqual(errors,[]);item.passed=true;
 }catch(e){item.failure=String(e.stack||e);try{await p.screenshot({path:resolve(dir,name+'-'+mode+'-failure.png')});}catch{}}
 finally{item.errors=errors;await ctx.close();await save();console.log(JSON.stringify(item));}
}
try{for(const [name,n,w,h] of sizes)if(!requested||requested.has(n)){await scenario(name,n,w,h,'incremental');await scenario(name,n,w,h,'forced-full-rebuild');}}finally{await browser.close();await save();}
if(!results.length||results.some(x=>!x.passed))process.exitCode=1;
