/* MIT original seed schedule math. Supplier figures are linked facts, not a recipe. */
(function(g){'use strict';
const ACRE=43560;
const presets={pocket:{name:'Native American Seed — Pocket Prairie Mix',url:'https://seedsource.com/pocket-prairie-mix/',rates:{garden:ACRE/2500,open:9},basis:'product'}};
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
g.StudioSeedMix={ACRE,presets,defaults,eligible,valid,style,preset,factor,quantities,visualRows,pick};
})(globalThis);
