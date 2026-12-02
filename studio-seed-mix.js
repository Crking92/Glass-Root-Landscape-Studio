/* MIT original seed schedule math. Supplier figures are linked facts, not a recipe. */
(function(g){'use strict';
const ACRE=43560;
// Product identifiers, coverage and headline height/bloom fields checked against linked supplier pages 2026-12-02.
// Visual grass fraction and target height are independent illustrative defaults, not supplier recipe or measured abundance.
const presetRows=[
 [
  "pocket",
  "Pocket Prairie Mix",
  "pocket-prairie-mix",
  2500,
  9,
  "1818",
  "Mixed prairie",
  0.7,
  2.5,
  0.5,
  6,
  "Feb–Dec"
 ],
 [
  "blackland",
  "Blackland Prairie Mix",
  "blackland-prairie-mix",
  2000,
  12,
  "2800",
  "Mixed prairie",
  0.7,
  3,
  0.5,
  6,
  "Feb–Dec"
 ],
 [
  "starter",
  "Prairie Starter Mix",
  "prairie-starter-mix",
  1500,
  12,
  "2021",
  "Grass only",
  1,
  3,
  0.5,
  6,
  "Apr–Dec"
 ],
 [
  "nativeTexas",
  "Native Texas Mix",
  "native-texas-mix",
  3000,
  8,
  "1001",
  "Wildflower only",
  0,
  2,
  1,
  3,
  "Apr–Nov"
 ],
 [
  "roadside",
  "TX-OK Native Roadside Mix",
  "tx-ok-native-roadside-mix",
  1500,
  14,
  "1810",
  "Wildflower only",
  0,
  1.8,
  0.5,
  3,
  "Mar–Nov"
 ],
 [
  "riparian",
  "Riparian Recovery Mix",
  "riparian-recovery-mix",
  2000,
  9,
  "4506",
  "Mixed prairie",
  0.65,
  3,
  0.5,
  6,
  "Feb–Nov"
 ],
 [
  "trail",
  "Native Trail Mix",
  "native-trail-mix",
  2500,
  9,
  "1811",
  "Mixed prairie",
  0.35,
  2.5,
  0.5,
  6,
  "Feb–Dec"
 ],
 [
  "caliche",
  "Caliche Mix",
  "caliche-mix",
  1750,
  12,
  "2860",
  "Grass only",
  1,
  2.5,
  0.5,
  6,
  "Apr–Dec"
 ],
 [
  "beeHappy",
  "Bee Happy Mix",
  "bee-happy-mix",
  2000,
  12,
  "4505",
  "Wildflower only",
  0,
  2.5,
  0.5,
  6,
  "Mar–Dec"
 ],
 [
  "pollinator",
  "Pollinator Essentials Mix",
  "pollinator-essentials-mix",
  2000,
  10,
  "4507",
  "Wildflower only",
  0,
  1.8,
  0.5,
  3,
  "Mar–Oct"
 ],
 [
  "thunder",
  "Thunder Turf",
  "thunder-turf",
  340,
  32,
  "2863",
  "Shortgrass turf",
  1,
  0.65,
  0.5,
  1.5,
  "Apr–Dec"
 ],
 [
  "sunTurf",
  "Native Sun Turf",
  "native-sun-turf",
  340,
  33,
  "2849",
  "Shortgrass turf",
  1,
  0.55,
  0.5,
  1.5,
  "Apr–Dec"
 ],
 [
  "legacy",
  "Lady Bird's Legacy Mix",
  "lady-birds-legacy-mix",
  3000,
  7,
  "1814",
  "Wildflower only",
  0,
  2,
  1,
  3,
  "Mar–Oct"
 ]
];
const presets=Object.fromEntries(presetRows.map(([id,name,slug,gardenSqft,open,item,category,grass,height,minHeight,maxHeight,bloom])=>[id,{name:'Native American Seed — '+name,url:'https://seedsource.com/'+slug+'/',item,category,gardenSqft,rates:{garden:ACRE/gardenSqft,open},basis:'product',heightRange:[minHeight,maxHeight],bloom,visual:{grass,height},checked:'2026-12-02'}]));
function visualProfile(key){const p=presets[key];return p?{...p.visual}:null;}
const defaults={name:'Custom native seed mix',preset:'custom',method:'broadcast',basis:'bulk',rate:null,area:null,rows:[]};
const eligible=s=>s&&['grass','forb','ground'].includes(s.kind);
const finite=(n,a,b)=>Number.isFinite(n)&&n>=a&&n<=b;
function valid(o,lookup){const a=o.seedMix;if(a===undefined)return true;if(!['bed','path'].includes(o.type)||!a||typeof a!=='object'||Array.isArray(a))return false;
 return Object.keys(a).every(k=>Object.hasOwn(defaults,k))&&typeof a.name==='string'&&a.name.trim().length>0&&a.name.length<=100&&['custom',...Object.keys(presets)].includes(a.preset)&&['broadcast','drill','hydroseed','unspecified'].includes(a.method)&&['bulk','pls','product'].includes(a.basis)&&(a.rate===null||finite(a.rate,0,1000))&&(a.area===null||finite(a.area,.01,4000000))&&Array.isArray(a.rows)&&a.rows.length<=80&&new Set(a.rows.map(v=>v?.species)).size===a.rows.length&&a.rows.every(v=>v&&Object.keys(v).every(k=>['species','weight','visual','purity','germination','dormant'].includes(k))&&typeof v.species==='string'&&v.species.length>0&&v.species.length<=150&&(!lookup||eligible(lookup(v.species)))&&(v.weight===null||finite(v.weight,0,100))&&finite(v.visual,0,100)&&['purity','germination','dormant'].every(k=>v[k]===null||finite(v[k],0,100))&&(v.germination===null||v.dormant===null||v.germination+v.dormant<=100+1e-8));
}
function style(o){return {...defaults,...o.seedMix};}
function preset(key){if(key==='custom')return {...defaults,rows:[]};const p=presets[key];if(!p)throw Error('Unknown seed mix');return {...defaults,name:p.name,preset:key,basis:p.basis,method:'unspecified',rows:[]};}
function factor(row){if(row.purity===null||row.germination===null)return null;return row.purity/100*(row.germination+(row.dormant??0))/100;}
function quantities(a,drawnArea){const sqft=a.area??drawnArea,acres=sqft/ACRE,total=a.rate===null?null:acres*a.rate,complete=a.rows.length>0&&a.rows.every(v=>v.weight!==null)&&Math.abs(a.rows.reduce((n,v)=>n+v.weight,0)-100)<1e-6,rows=a.rows.map(v=>{const amount=total!==null&&complete&&a.basis!=='product'?total*v.weight/100:null,f=factor(v);return {...v,amount,bulk:a.basis==='bulk'?amount:amount!==null&&f>0?amount/f:null,pls:a.basis==='pls'?amount:amount!==null&&f!==null?amount*f:null};});return {sqft,acres,total,complete,rows,bulk:a.basis==='bulk'?total:a.basis==='pls'&&complete&&rows.every(v=>v.bulk!==null)?rows.reduce((n,v)=>n+v.bulk,0):null,pls:a.basis==='pls'?total:a.basis==='bulk'&&complete&&rows.every(v=>v.pls!==null)?rows.reduce((n,v)=>n+v.pls,0):null};}
function visualRows(o,lookup){if(!lookup||!o.seedMix)return [];return o.seedMix.rows.filter(v=>v.visual>0).map(v=>({weight:v.visual,s:lookup(v.species)})).filter(v=>eligible(v.s));}
function pick(rows,t){const total=rows.reduce((n,v)=>n+v.weight,0);let p=t*total;for(const v of rows){p-=v.weight;if(p<0)return v.s;}return rows.at(-1)?.s;}
g.StudioSeedMix={ACRE,presets,visualProfile,defaults,eligible,valid,style,preset,factor,quantities,visualRows,pick};
})(globalThis);
