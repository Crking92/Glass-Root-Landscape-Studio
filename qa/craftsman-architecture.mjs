import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../studio-house-shape.js';
import {drawCraftsmanFacade} from '../studio-facade-craftsman.js';
const {profile,envelope}=globalThis.StudioHouseShape;
let n=0;
for(const front of ['south','north','east','west'])for(const w of [24,34,52])for(const height of [16,27,34]){
 const o={w,h:44,height,architecture:{front,roof:'gable',ridge:['south','north'].includes(front)?'x':'z',pitch:5}};
 const normal=envelope(o),p=profile(o);o.architecture.frontGables='double';const detailed=envelope(o);
 assert.equal(detailed.roof.length,normal.roof.length+4);assert.equal(detailed.walls.length,normal.walls.length+2);
 for(const face of [...detailed.roof,...detailed.walls])for(const pt of face){assert(pt.every(Number.isFinite));assert(Math.abs(pt[0])<=w/2+1e-7);assert(Math.abs(pt[2])<=o.h/2+1e-7);assert(pt[1]<=height+1e-7);}
 for(const garage of [false,true]){const boxes=[];drawCraftsmanFacade({s:{span:w,box:(m,u,y,b,h,d,off)=>boxes.push({m,u,y,b,h,d,off})},F:0,WH:p.eave,material:k=>k,trim:'trim',glass:'glass',door:'door',darkTrim:'dark',paleDoor:'garage',shutter:'shutter',garage});
 assert(boxes.some(b=>b.m==='limestone'));assert(boxes.some(b=>b.m==='glass'));assert(boxes.every(b=>[b.u,b.y,b.b,b.h,b.d,b.off].every(Number.isFinite)&&b.b>0&&b.h>0&&b.d>0));assert.equal(boxes.some(b=>b.m==='garage'),garage);n++;}
 o.architecture.roof='hip';assert.equal(envelope(o).roof.length,envelope({...o,architecture:{...o.architecture,frontGables:'none'}}).roof.length);
}
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8'),client=fs.readFileSync(new URL('../studio-client.js',import.meta.url),'utf8');for(const key of ['frontFacade','frontGables','eastFinish']){assert(index.includes(key));assert(client.includes("'"+key+"'"));}
console.log(n+' facade/roof combinations passed; browser rendering not covered.');
