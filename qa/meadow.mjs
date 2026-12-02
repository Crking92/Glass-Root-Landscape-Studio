import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const g={};vm.runInNewContext(readFileSync(new URL('../studio-meadow.js',import.meta.url),'utf8'),g);
const M=g.StudioMeadow,polys=[[[0,0],[80,0],[80,40],[0,40]],[[0,0],[100,0],[100,15],[30,15],[30,75],[0,75]],[[0,0],[45,5],[80,60],[0,85]]];
let cases=0,count=0;
for(const pts of polys)for(const density of [.05,.4,.8,1])for(const grass of [0,.7,1])for(const patchiness of [0,.55,1]){
 const o={id:'test',type:'bed',material:'grass',meadow:{density,grass,patchiness,seed:1220,savedStage:'0',height:2.5}},before=JSON.stringify(o);let prior=0;
 for(const st of M.stages){const a=M.snapshot(o,st),p=M.points(a,pts,1200);assert(M.valid(a));assert(p.length>=prior&&p.length<=1200);assert(p.every(v=>M.inside(v.x,v.y,pts)&&[v.x,v.y,v.rad,v.h].every(Number.isFinite)));assert.equal(JSON.stringify(p),JSON.stringify(M.points(a,pts,1200)));if(st==='0')assert.equal(p.length,0);assert(p.every(v=>M.bloom(v,0)===null));prior=p.length;count+=p.length;cases++;}
 assert.equal(JSON.stringify(o),before);
}
assert(!M.valid({type:'plant',meadow:{}}));assert(!M.valid({type:'bed',meadow:{density:1.2}}));assert(!M.valid({type:'bed',meadow:{savedStage:'bad'}}));
console.log('PASS meadow: '+cases+' stages, '+count+' bounded samples, deterministic patterns, polygon containment and non-mutating previews');
