import {validate} from './validate-mesh.mjs';
const text=v=>typeof v==='string'&&v.trim().length>0;
const dim=v=>Number.isFinite(v)&&v>=.01&&v<=2000;
const yrs=v=>Number.isFinite(v)&&v>=.25&&v<=200;
const range=v=>v===null||Array.isArray(v)&&v.length===2&&v.every(x=>Number.isFinite(x)&&x>=0&&x<=2000)&&v[1]>=v[0]&&v[1]>0;
export function validateGrowthProfile(m){
 const errors=[],p=m?.growthProfile,d=p?.design,r=p?.reference;
 if(m?.growthArchitecture!==true||!text(m?.architectureNote))errors.push('Missing independent developmental architecture declaration');
 if(!p||p.scientific!==m.scientific||!text(p.habit)||!text(p.note))errors.push('Missing or mismatched growth profile identity, habit or note');
 if(!r||!['height','spread','foliage'].every(k=>range(r[k]))||!['height','spread','foliage'].some(k=>Array.isArray(r[k])))errors.push('Reference ranges missing or invalid; unknowns must be null; at least one measured range required');
 if(!d||!['height','spread','initialHeight','initialSpread'].every(k=>dim(d[k]))||d.initialHeight>d.height||d.initialSpread>d.spread||!yrs(d.heightYears)||!yrs(d.spreadYears))errors.push('Invalid design sizes or estimated times');
 if(!Array.isArray(p?.sources)||!p.sources.length||!p.sources.every(s=>Array.isArray(s)&&s.length===2&&text(s[0])&&typeof s[1]==='string'&&/^https:\/\//.test(s[1])))errors.push('Missing source URLs');
 return errors;
}
export function validateDevelopment(build,m){
 const errors=validateGrowthProfile(m),warnings=[],counts={};let cases=0;
 if(errors.length)return {passed:false,cases,errors,warnings,counts};
 // Mature compatibility plus actual topological changes; tests do not establish botanical accuracy.
 const equal=(a,b)=>['positions','normals','colors'].every(k=>a[k].length===b[k].length&&a[k].every((v,i)=>v===b[k][i]));
 try{
  for(const seed of [42,73])for(const stage of ['leafy','young','mature','fall','dry'])for(const detail of ['high','medium','low'])if(!equal(build(seed,stage,detail),build(seed,stage,detail,1)))errors.push('Default differs from explicit mature: '+[seed,stage,detail].join('/'));
  for(const development of [0,.25,.5,.75,1]){
   const result=validate((seed,stage,detail)=>build(seed,stage,detail,development),{seeds:[42,73]});cases+=result.cases;counts[development]=result.counts;
   errors.push(...result.errors.map(e=>development+': '+e));warnings.push(...result.warnings.map(e=>development+': '+e));
  }
  for(const detail of ['high','medium','low']){
   const n=[0,.25,.5,.75,1].map(a=>counts[a]?.mature?.[detail]);
   if(n.some(v=>!Number.isFinite(v))||new Set(n).size<3||n[0]===n[4])errors.push('Development must change topology across at least three maturity states: '+detail);
  }
 }catch(e){errors.push(String(e));}
 return {passed:!errors.length&&!warnings.length,cases,errors,warnings,counts};
}
