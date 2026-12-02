/* Original illustrative growth preview. Times/fractions are editable design assumptions,
 * not researched species growth rates, nursery sizes, or site-specific predictions. */
(function(root){
 'use strict';
 const stages=Object.freeze([['saved','Saved sizes'],['0','Installation'],['1','Year 1'],['3','Year 3'],['5','Year 5'],['10','Year 10'],['mature','Mature / target']]);
 const assumptions=Object.freeze({
  tree:{years:25,spread:.16,height:.24},shrub:{years:6,spread:.25,height:.3},
  grass:{years:3,spread:.28,height:.3},forb:{years:2,spread:.3,height:.35},
  ground:{years:3,spread:.2,height:.45},vine:{years:5,spread:.25,height:.2},
  succulent:{years:10,spread:.25,height:.3},fern:{years:4,spread:.3,height:.35}
 });
 const numericKeys=['initialSpread','initialHeight','targetSpread','targetHeight','years'];
 const positive=v=>typeof v==='number'&&Number.isFinite(v)&&v>=.01&&v<=2000;
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 function valid(o){
  if(o.growth===undefined)return true;
  const g=o.growth;
  return o.type==='plant'&&g!==null&&typeof g==='object'&&!Array.isArray(g)&&
   Object.keys(g).every(k=>k==='basis'||numericKeys.includes(k))&&
   ['target','installation','existing'].includes(g.basis)&&
   numericKeys.every(k=>g[k]===undefined||(k==='years'?Number.isFinite(g[k])&&g[k]>=.25&&g[k]<=200:positive(g[k])));
 }
 function sizes(o,s={}){
  const g=valid(o)?o.growth||{}:{},a=assumptions[s.kind]||assumptions.forb;
  const spread=Math.max(.01,o.w),height=Math.max(.01,o.height),basis=g.basis||'target';
  if(basis==='existing')return {basis,initialSpread:spread,initialHeight:height,targetSpread:spread,targetHeight:height,years:g.years||a.years};
  // Saved geometry is an intentional design target unless the user identifies installed sizes.
  const targetSpread=basis==='installation'?Math.max(spread,g.targetSpread||(positive(s.w)?s.w:spread)):spread;
  const targetHeight=basis==='installation'?Math.max(height,g.targetHeight||(positive(s.h)?s.h:height)):height;
  return {basis,initialSpread:basis==='installation'?spread:clamp(g.initialSpread||targetSpread*a.spread,.01,targetSpread),
   initialHeight:basis==='installation'?height:clamp(g.initialHeight||targetHeight*a.height,.01,targetHeight),
   targetSpread,targetHeight,years:g.years||a.years};
 }
 function fraction(stage,years){
  if(stage==='mature')return 1;
  const t=clamp(Number(stage)/years,0,1);
  // Ease-out, bounded at the target; a tree is not forced mature at year ten.
  return 1-(1-t)**2;
 }
 function plant(o,s,stage='saved'){
  if(o.type!=='plant'||stage==='saved'||!stages.some(v=>v[0]===stage))return o;
  const v=sizes(o,s);
  if(v.basis==='existing')return o;
  const t=fraction(stage,v.years),lerp=(a,b)=>t===0?a:t===1?b:a+(b-a)*t,w=lerp(v.initialSpread,v.targetSpread);
  return {...o,w,h:w,height:lerp(v.initialHeight,v.targetHeight)};
 }
 function snapshot(model,lookup,stage='saved'){
  if(stage==='saved')return model;
  return {...model,objects:model.objects.map(o=>plant(o,typeof lookup==='function'?lookup(o.species):lookup?.[o.species],stage))};
 }
 function label(stage){return stages.find(v=>v[0]===stage)?.[1]||'Saved sizes';}
 function caption(stage){return stage==='saved'?'':'Estimated growth · '+label(stage);}
 root.StudioGrowth=Object.freeze({stages,assumptions,valid,sizes,plant,snapshot,label,caption});
})(typeof window==='undefined'?globalThis:window);
