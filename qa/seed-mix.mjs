import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const g={};for(const file of ['studio-seed-mix.js','studio-meadow.js'])vm.runInNewContext(readFileSync(new URL('../'+file,import.meta.url),'utf8'),g);
const S=g.StudioSeedMix,M=g.StudioMeadow,lookup=id=>({a:{id:'a',kind:'grass',h:4,color:'#9e9b63',eco:{months:[8,9]}},b:{id:'b',kind:'forb',h:1,color:'#d96b7f',eco:{months:[2,3,4]}}}[id]);
const rows=[{species:'a',weight:60,visual:3,purity:90,germination:70,dormant:10},{species:'b',weight:40,visual:1,purity:80,germination:80,dormant:0}];
let cases=0;
for(const area of [312,13872,43560,435600])for(const rate of [0,9,17.424,30])for(const basis of ['bulk','pls','product']){
 const a={...S.defaults,basis,rate,area,rows};assert(S.valid({type:'bed',seedMix:a},lookup));const q=S.quantities(a,999),expected=area/43560*rate;assert(Math.abs(q.total-expected)<1e-9);
 if(basis==='bulk')assert(Math.abs(q.pls-expected*(.6*.72+.4*.64))<1e-9);
 if(basis==='pls')assert(Math.abs(q.bulk-expected*(.6/.72+.4/.64))<1e-9);
 if(basis==='product')assert(q.rows.every(v=>v.amount===null));cases++;
}
const a={...S.defaults,basis:'pls',rate:10,rows:[{...rows[0],weight:null},rows[1]]};assert.equal(S.quantities(a,43560).bulk,null);
assert(!S.valid({type:'bed',seedMix:{...a,rows:[rows[0],rows[0]]}},lookup));
assert(!S.valid({type:'bed',seedMix:{...a,rows:[{...rows[0],dormant:50}]}},lookup));
const pts=[[0,0],[80,0],[80,60],[0,60]],o={id:'test',type:'bed',material:'grass',meadow:{savedStage:'3'},seedMix:{...S.defaults,rows}},before=JSON.stringify(o),p=M.points(o,pts,1000,lookup);assert.equal(p.length,1000);assert(p.every(v=>v.species&&M.inside(v.x,v.y,pts)));assert(p.some(v=>v.species==='a')&&p.some(v=>v.species==='b'));assert.equal(JSON.stringify(p),JSON.stringify(M.points(o,pts,1000,lookup)));assert.equal(JSON.stringify(o),before);assert(p.filter(v=>v.species==='b').every(v=>M.bloom(v,0)===null&&M.bloom(v,3)==='#d96b7f'));
console.log('PASS seed mix: '+cases+' quantity cases and '+p.length+' deterministic visual samples');
