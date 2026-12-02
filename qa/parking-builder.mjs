import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const ctx={};vm.runInNewContext(readFileSync(new URL('../studio-parking.js',import.meta.url),'utf8'),ctx);
const P=ctx.StudioParking,area=p=>Math.abs(p.reduce((n,a,i)=>{const b=p[(i+1)%p.length];return n+a[0]*b[1]-b[0]*a[1]},0))/2;
let cases=0,objects=0;
for(const modules of [1,2,4])for(const stalls of [2,10,40])for(const island of [0,6,15])for(const accessible of [0,2,6])for(const angle of [0,37,90,180]){
 const cfg={...P.defaults,modules,stalls,island,accessible,angle,x:1000,y:1000};let id=0;
 const r=P.build(cfg,()=>String(++id)),paved=r.objects.filter(o=>o.material===cfg.material).reduce((n,o)=>n+area(o.points),0);
 assert(Math.abs(paved-r.pavementArea)<1e-5);
 assert.equal(r.accessible,accessible);assert.equal(r.islands,4*modules*Number(island>0));
 assert.equal(new Set(r.objects.map(o=>o.id)).size,r.objects.length);
 assert(r.objects.every(o=>o.points.length>=3&&o.points.flat().every(Number.isFinite)&&area(o.points)>1e-6));
 assert.equal(r.objects.filter(o=>o.material==='roadpaintblue').length,accessible);
 assert.equal(r.objects.filter(o=>!o.walkway).length,r.islands);
 assert(r.objects.filter(o=>o.points.length===12).length===accessible);
 cases++;objects+=r.objects.length;
}
for(const bad of [{modules:0},{stalls:41},{accessible:7},{angle:NaN},{material:'invalid'}])assert.throws(()=>P.build(bad));
console.log('PASS parking builder: '+cases+' layouts and '+objects+' polygons, material totals, unique IDs and accessibility-symbol geometry');
