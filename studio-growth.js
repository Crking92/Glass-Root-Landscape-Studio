/* Size/habit references are reviewed separately from original design assumptions.
 * Installation stock, patch diameters and calendar curves remain editable illustrations.
 * Reference-data terms: DATA-AND-LICENSE-NOTICES.md; evidence: docs/growth-calibration.md. */
(function(root){
 'use strict';
 const stages=Object.freeze([['saved','Saved sizes'],['0','Installation'],['1','Year 1'],['3','Year 3'],['5','Year 5'],['10','Year 10'],['mature','Mature / target']]);
 const assumptions=Object.freeze({
  tree:{years:25,spread:.16,height:.24},shrub:{years:6,spread:.25,height:.3},
  grass:{years:3,spread:.28,height:.3},forb:{years:2,spread:.3,height:.35},
  ground:{years:3,spread:.2,height:.45},vine:{years:5,spread:.25,height:.2},
  succulent:{years:10,spread:.25,height:.3},fern:{years:4,spread:.3,height:.35}
 });
 const wfc=code=>'https://www.wildflower.org/plants/result.php?id_plant='+code;
 const coreProfiles=Object.freeze({
  p4:{scientific:'Phyla nodiflora',habit:'Spreading mat',reference:{height:[0,.5],spread:null,foliage:null},
   design:{height:.5,spread:5,initialHeight:1/6,initialSpread:.5,heightYears:1,spreadYears:5},
   sources:[['Wildflower Center',wfc('PHNO2')]],
   note:'Height reference reaches about 6 inches. Patch diameter is an editable design allowance, not a botanical maximum or verified annual spread rate.'},
  p0:{scientific:'Schizachyrium scoparium',habit:'Bunchgrass',reference:{height:null,spread:null,foliage:[1.5,2]},
   design:{height:3.5,spread:1.5,initialHeight:.75,initialSpread:.4,heightYears:3,spreadYears:5},
   sources:[['Wildflower Center',wfc('SCSC')]],
   note:'Foliage mounds and flowering culms have different heights. Source describes culms reaching 5 ft or more, with a 7-ft size note; the 3.5-ft design target is not a species maximum. Spread is a design allowance.'},
  p1:{scientific:'Muhlenbergia lindheimeri',habit:'Large bunchgrass',reference:{height:[2,5],spread:[3,4],foliage:null},
   design:{height:4,spread:3.5,initialHeight:1,initialSpread:.75,heightYears:3,spreadYears:5},
   sources:[['Wildflower Center',wfc('MULI')],['NC State Extension','https://plants.ces.ncsu.edu/plants/muhlenbergia-lindheimeri/']],
   note:'Overall size includes the flower/seed stalks. A separate numerical foliage height has not been verified.'},
  'tz-salvia-farinacea':{scientific:'Salvia farinacea',habit:'Flowering mound',reference:{height:[2,3],spread:[2,3],foliage:null},
   design:{height:2.5,spread:2.5,initialHeight:.5,initialSpread:.5,heightYears:2,spreadYears:4},
   sources:[['Wildflower Center',wfc('SAFA2')]],
   note:'Reference describes a mound approximately as wide as tall. Overall height includes flowering stems; a separate foliage-only height is unverified.'},
  'tz-melampodium-leucanthum':{scientific:'Melampodium leucanthum',habit:'Low flowering mound',reference:{height:[.5,1],spread:[1,2],foliage:null},
   design:{height:.75,spread:1.5,initialHeight:.25,initialSpread:.4,heightYears:2,spreadYears:4},
   sources:[['Wildflower Center',wfc('MELE2')]],
   note:'Source descriptions differ: commonly 6–12 inches tall, one size note nearer 6 inches, with occasional 1–2-ft plants. The design target uses the low mound, not the occasional upper extreme.'},
  'tz-asclepias-tuberosa':{scientific:'Asclepias tuberosa',habit:'Stem clump',reference:{height:[1,2],spread:[1,1.5],foliage:null},
   design:{height:1.75,spread:1.5,initialHeight:.5,initialSpread:.4,heightYears:3,spreadYears:5},
   sources:[['Wildflower Center',wfc('ASTU')],['Ohio State University','https://u.osu.edu/plants/asclepias-tuberosa/']],
   note:'Reference heights differ regionally; the design target follows the Wildflower Center range. Does not simulate seedling recruitment or flowering establishment.'},
  'tz-asclepias-asperula':{scientific:'Asclepias asperula',habit:'Sprawling stem clump',reference:{height:[1,2],spread:null,foliage:null},
   design:{height:1.5,spread:2,initialHeight:.35,initialSpread:.5,heightYears:3,spreadYears:5},
   sources:[['Wildflower Center',wfc('ASAS')]],
   note:'Upright and sprawling stems share a low clump. Target spread is a design allowance; a separate published spread range has not been verified.'},
  'tz-asclepias-viridis':{scientific:'Asclepias viridis',habit:'Low stem clump',reference:{height:[.8125,2.125],spread:null,foliage:null},
   design:{height:1.5,spread:1.75,initialHeight:.5,initialSpread:.5,heightYears:3,spreadYears:5},
   sources:[['Wildflower Center',wfc('ASVI2')]],
   note:'Height range converts the reference measurements from inches. Target spread is an editable design allowance, not a verified clonal expansion rate.'}
 });
 let profiles=coreProfiles,publishedLoad=null;
 const coreIds=Object.freeze(Object.keys(coreProfiles));
 const numericKeys=['initialSpread','initialHeight','targetSpread','targetHeight','years','heightYears'];
 const positive=v=>typeof v==='number'&&Number.isFinite(v)&&v>=.01&&v<=2000;
 const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
 function validProfile(p){
  const text=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.length<=max;
  const range=v=>v===null||Array.isArray(v)&&v.length===2&&v.every(n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=2000)&&v[1]>0&&v[0]<=v[1];
  if(!p||typeof p!=='object'||Array.isArray(p)||!text(p.scientific,160)||!text(p.habit,120)||!text(p.note,2000))return false;
  const r=p.reference,d=p.design;
  if(!r||!['height','spread','foliage'].every(k=>range(r[k]))||![r.height,r.spread,r.foliage].some(v=>v!==null))return false;
  if(!d||!['height','spread','initialHeight','initialSpread'].every(k=>positive(d[k]))||d.initialHeight>d.height||d.initialSpread>d.spread)return false;
  if(!['heightYears','spreadYears'].every(k=>typeof d[k]==='number'&&Number.isFinite(d[k])&&d[k]>=.25&&d[k]<=200))return false;
  return Array.isArray(p.sources)&&p.sources.length>0&&p.sources.length<=8&&p.sources.every(v=>Array.isArray(v)&&v.length===2&&text(v[0],100)&&typeof v[1]==='string'&&v[1].length<=2000&&/^https:\/\/[a-z0-9][a-z0-9.-]*(?::\d+)?(?:[/?#][^\s]*)?$/i.test(v[1]));
 }
 function validPublished(data){
  if(!data||data.schema!==1||!data.profiles||typeof data.profiles!=='object'||Array.isArray(data.profiles))return false;
  const entries=Object.entries(data.profiles);
  return entries.length<=1000&&entries.every(([id,p])=>/^[a-z0-9][a-z0-9_-]{0,119}$/i.test(id)&&!coreIds.includes(id)&&validProfile(p));
 }
 function applyPublishedProfiles(data){
  if(!validPublished(data))throw Error('Invalid published growth profiles');
  const added=JSON.parse(JSON.stringify(data.profiles));
  profiles=Object.freeze({...added,...coreProfiles});
  return {status:'loaded',count:Object.keys(added).length};
 }
 function loadPublishedProfiles(fetcher){
  if(publishedLoad)return publishedLoad;
  if(!fetcher&&typeof root.fetch==='function')fetcher=root.fetch.bind(root);
  if(typeof fetcher!=='function')return Promise.resolve({status:'unavailable',count:0});
  publishedLoad=Promise.resolve().then(()=>fetcher('./plant-growth/reviewed-profiles.json',{cache:'no-store'})).then(response=>{
   if(!response.ok)throw Error('Growth profile data unavailable');return response.json();
  }).then(applyPublishedProfiles).catch(()=>{publishedLoad=null;return {status:'unavailable',count:0};});
  return publishedLoad;
 }
 function valid(o){
  if(o.growth===undefined)return true;
  const g=o.growth;
  return o.type==='plant'&&g!==null&&typeof g==='object'&&!Array.isArray(g)&&
   Object.keys(g).every(k=>k==='basis'||numericKeys.includes(k))&&
   ['target','installation','existing','profile'].includes(g.basis)&&
   numericKeys.every(k=>g[k]===undefined||(['years','heightYears'].includes(k)?Number.isFinite(g[k])&&g[k]>=.25&&g[k]<=200:positive(g[k])));
 }
 function profile(o,s={}){const p=profiles[o.species||s.id];return p&&s.latin===p.scientific?p:null;}
 function paletteSize(s){const p=profile({species:s.id},s);return p?{w:p.design.spread,h:p.design.height,note:p.note}:null;}
 function preparePlant(o,s){return o.type==='plant'&&o.growth===undefined&&profile(o,s)?{...o,growth:{basis:'profile'}}:o;}
 function sizes(o,s={}){
  const g=valid(o)?o.growth||{}:{},a=assumptions[s.kind]||assumptions.forb,p=profile(o,s);
  const spread=Math.max(.01,o.w),height=Math.max(.01,o.height),basis=g.basis==='profile'&&!p?'target':g.basis||(p?'profile':'target');
  if(basis==='existing')return {basis,initialSpread:spread,initialHeight:height,targetSpread:spread,targetHeight:height,years:g.years||a.years,heightYears:g.heightYears||g.years||a.years};
  if(basis==='profile'&&p){
   const d=p.design,targetSpread=g.targetSpread||d.spread,targetHeight=g.targetHeight||d.height;
   return {basis,initialSpread:clamp(g.initialSpread||d.initialSpread,.01,targetSpread),initialHeight:clamp(g.initialHeight||d.initialHeight,.01,targetHeight),
    targetSpread,targetHeight,years:g.years||d.spreadYears,heightYears:g.heightYears||d.heightYears,habit:p.habit,reviewed:true};
  }
  // Saved geometry is an intentional design target unless the user identifies installed sizes.
  const targetSpread=basis==='installation'?Math.max(spread,g.targetSpread||(positive(s.w)?s.w:spread)):spread;
  const targetHeight=basis==='installation'?Math.max(height,g.targetHeight||(positive(s.h)?s.h:height)):height;
  return {basis,initialSpread:basis==='installation'?spread:clamp(g.initialSpread||targetSpread*a.spread,.01,targetSpread),
   initialHeight:basis==='installation'?height:clamp(g.initialHeight||targetHeight*a.height,.01,targetHeight),
   targetSpread,targetHeight,years:g.years||a.years,heightYears:g.heightYears||g.years||a.years};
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
  const t=fraction(stage,v.years),ht=fraction(stage,v.heightYears),lerp=(a,b,f)=>f===0?a:f===1?b:a+(b-a)*f,w=lerp(v.initialSpread,v.targetSpread,t);
  return {...o,w,h:w,height:lerp(v.initialHeight,v.targetHeight,ht)};
 }
 function development(o,s,stage='saved'){
  if(o.type!=='plant'||stage==='saved'||!stages.some(v=>v[0]===stage))return 1;
  const v=sizes(o,s);if(v.basis==='existing')return 1;
  return Math.round((fraction(stage,v.years)*.65+fraction(stage,v.heightYears)*.35)*4)/4;
 }
 function snapshot(model,lookup,stage='saved'){
  if(stage==='saved')return model;
  return {...model,objects:model.objects.map(o=>plant(o,typeof lookup==='function'?lookup(o.species):lookup?.[o.species],stage))};
 }
 // Colony fill is a view-only assumption, independent of architectural maturity.
 // Fractions refer to the additional mat layer's capacity, not field-measured cover.
 const colonyProfiles=Object.freeze({
  p4:Object.freeze({scientific:'Phyla nodiflora',mechanism:'rooting creeping stems',fill:Object.freeze([0,.30,.72,.92,1,1])}),
  'tz-calyptocarpus-vialis':Object.freeze({scientific:'Calyptocarpus vialis',mechanism:'spreading mat and recruitment',fill:Object.freeze([0,.25,.68,.90,1,1])}),
  'tz-bouteloua-dactyloides':Object.freeze({scientific:'Bouteloua dactyloides',mechanism:'stolons and recruitment',fill:Object.freeze([0,.40,.80,.96,1,1])}),
  'tz-chasmanthium-latifolium':Object.freeze({scientific:'Chasmanthium latifolium',mechanism:'rhizomatous upright stand; seed recruitment documented but not simulated',fill:Object.freeze([0,.15,.45,.70,1,1])})
 });
 function colonyFill(o,s,stage='saved'){
  if(o.type!=='plant'||stage==='saved'||o.growth?.basis==='existing')return 0;
  const p=colonyProfiles[o.species];if(!p||p.scientific!==s?.latin)return 0;
  const i=stages.findIndex(v=>v[0]===stage)-1;return i>=0?p.fill[i]:0;
 }
 function label(stage){return stages.find(v=>v[0]===stage)?.[1]||'Saved sizes';}
 function caption(stage){return stage==='saved'?'':'Estimated growth · '+label(stage);}
 root.StudioGrowth=Object.freeze({stages,assumptions,coreIds,get profiles(){return profiles;},profile,paletteSize,preparePlant,validProfile,validPublished,applyPublishedProfiles,loadPublishedProfiles,valid,sizes,plant,development,colonyFill,colonyProfiles,snapshot,label,caption});
})(typeof window==='undefined'?globalThis:window);


