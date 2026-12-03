import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {spawnSync} from 'node:child_process';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8'),lines=html.split('\n');
for(const script of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))if(!/\bsrc=/.test(script[1])&&script[2].trim()){
 if(/type=["']module["']/.test(script[1])){const result=spawnSync(process.execPath,['--input-type=module','--check'],{input:script[2],encoding:'utf8'});assert.equal(result.status,0,result.stderr);}
 else new vm.Script(script[2]);
}
const paletteStart=html.indexOf('const species='),palette=vm.runInNewContext(html.slice(paletteStart,html.indexOf(';\n',paletteStart)+1)+';species');
const helenium=palette.find(s=>s.id==='tz-helenium-amarum');
assert.equal(helenium.latin,'Helenium amarum');assert.equal(helenium.name,'Yellow Sneezeweed');assert.equal(helenium.family,'Asteraceae');assert(!helenium.aliases.includes('Hyacinth'));
const clone=o=>JSON.parse(JSON.stringify(o));
const plant={id:'qa-plant',type:'plant',species:'p4',x:11,y:13,w:2,h:2,height:.5,angle:0,growth:{basis:'existing'}};
let current=clone(plant),actions=0,snapshots=[];
const document={createElement:tag=>({tag,children:[],append(...v){this.children.push(...v);},setAttribute(k,v){this[k]=v;}})};
const box={document,object:()=>current,model:{objects:[]},window:{StudioAssembly:{eligible:()=>false}},action:fn=>{snapshots.push(clone(current));actions++;fn();}};
vm.runInNewContext(lines.find(l=>l.startsWith('function field(')),box);
function edit(key,value,min=.1,max=2000){const parent=document.createElement('div');box.field(parent,key,key,current[key]??0,min,max);const input=parent.children[0].children[1];input.value=String(value);input.onchange();}
edit('w',2.1);assert.equal(current.w,2.1);assert.equal(current.h,2.1);assert.equal(actions,1);assert.deepEqual(snapshots[0],plant);
assert.deepEqual({...current,w:2,h:2},plant,'Spread edit preserves identity, position, height and explicit growth settings');
const resized=clone(current);edit('angle',.1,-360,360);assert.deepEqual({...current,angle:0},resized);
let before=clone(current),n=actions;edit('w','NaN');edit('w',2001);edit('w',-.1);assert.deepEqual(current,before);assert.equal(actions,n,'Invalid edits do not create history entries');
current={...clone(plant),w:5,h:4};edit('angle',15,-360,360);assert.equal(current.h,4,'Unrelated edits preserve an imported elliptical footprint');
current={id:'qa-path',type:'path',x:2,y:2,w:3,h:8};edit('w',4);assert.equal(current.w,4);assert.equal(current.h,8,'Independent nonplant depth remains unchanged');
const begin=html.indexOf('function reportData('),end=html.indexOf('\nfunction reportPlan(',begin);
const reportBox={isWater:()=>false,areaOf:ps=>Math.abs(ps.reduce((a,p,i)=>{const q=ps[(i+1)%ps.length];return a+p[0]*q[1]-q[0]*p[1];},0))/2,bedPoints:o=>o.points,materialOf:o=>o.material,materials:{mulch:['Mulch'],concrete:['Concrete']},plantCompare:()=>0,plantById:id=>({id,name:'Frogfruit',latin:'Phyla nodiflora'}),niceQty:n=>String(n),window:{StudioGroundCatalog:{group:k=>k==='mulch'?'mulch':'paving'},StudioMeadow:{active:()=>false}}};
vm.runInNewContext(html.slice(begin,end),reportBox);
const model={objects:[{id:'bed',type:'bed',points:[[0,0],[24,0],[24,24],[0,24]],material:'mulch'},{id:'pave',type:'path',x:10,y:-3,w:2,h:30,material:'concrete'},plant]};
before=JSON.stringify(model);const data=reportBox.reportData(model,{mulch:3,prices:{},labor:0});
assert.equal(data.lines.find(l=>l.key==='surface:mulch').qty,576*3/324);assert.equal(data.lines.find(l=>l.key==='surface:concrete').qty,60);assert.equal(data.schedule[0].qty,1);assert.equal(JSON.stringify(model),before);
for(const line of data.lines.filter(l=>l.key.startsWith('surface:')))assert.match(line.detail,/gross/i);
assert.match(html,/Quantity basis: gross horizontal plan areas/);assert.match(lines.find(l=>l.startsWith("$('reportCSV').onclick=")),/overlaps not deducted/);
assert(!html.includes('Shift + right-drag orbits;'));
const hints=lines.find(l=>l.startsWith('const studioCameraHelp='));assert.match(hints,/middle-drag or Shift-drag pans/);
console.log('PASS audit repairs: inline syntax; stable botanical identity; plant spread event, validation and history boundary; independent path depth; imported footprint preservation; gross overlap quantities and export disclosure. Browser gestures, visual rendering and download delivery remain unverified.');
