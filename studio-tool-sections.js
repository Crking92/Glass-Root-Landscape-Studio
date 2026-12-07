/* MIT original. Preferences change creation menus only, not project data. */
(function(g){'use strict';
const sections=[['plants','Plants',true],['beds','Beds & mulch',true],['patios','Concrete & patios',true],['stone','Rock, walls & edging',true],['wood','Wood & structures',true],['water','Water features',false],['furniture','Outdoor furniture',false],['lights','Landscape lighting',false],['terrain','Terrain & drainage',true],['irrigation','Irrigation',true],['eco','Ecological habitat',false],['utility','Garden & utility',true],['growing','Growing & Nursery',true]];
const groups=[
 ['Outdoor furniture','furniture','adirondack loungechair outdoorsofa outdoorarmchair diningchair diningtable coffeetable patioumbrella firepit fireplace grill gardenpot tropicalpot bench table'],
 ['Landscape lighting','lights','pathlight uplight welllight downlight steplight bollardlight wallwasher decklight lanternlight pedestrianlantern basketlantern'],
 ['Wood & structures','wood','deck crossing pergola pavilion gazebo shadesail rusticlogborder woodfence slatscreen splitrail cedarposts ranchwire hogpanel wovenbranch shed trellis planter modernplanter wirearch boxtrellis'],
 ['Stone & walls','stone','segmentalwall smoothwall tumbledwall largeblockwall buriedslab rockoutcrop fieldstone fieldstoneborder fieldstonewall boulder limestoneblock sandstoneblock limestoneslab sandstoneslab limestoneborder sandstoneborder wall sandstonewall'],
 ['Patios & paving','patios','flagstonepaving stepping'],
 ['Steps & ramps','patios','concretestairs limestonestairs blockstairs timberstairs floatingstairs concreteramp paverramp curbramp'],
 ['Water features','water','caststonefountain parkfountain modernfountain birdbath rainbarrel galvanizedcistern'],
 ['Irrigation components','irrigation','irspray irrotor irbubbler iremitter irdrip irmain irlateral irvalve irbackflow ircontroller irfilter irmeter irbooster irquickcoupler'],
 ['Drainage components','terrain','catchbasin rounddrain popupemitter drainoutlet downspout rainwaterpipe channeldrain solidpipe frenchdrain draincleanout'],
 ['Ecological habitat','eco','rockpile brushpile deadwoodsnag hollowlog rootedstump habitatlog wildlifebasin deadhedge dormantstems vinepatch grassclump compostbin nestbox gardensign'],
 ['Growing & Nursery','growing','greenhouse hoophouse shadehouse nurserybench pottingbench metalraisedbed coldframe lowtunnel diyshade outdoorsink compoststation ibctank plugtray nurserypot mistbench propagationrack containerpad hardeningpad'],
 ['Municipal & commercial','utility','waterTower utilitypole overheadspan parkinglight monumentsign hvaccabinet coirlog ironpicketfence darkpicketfence brickcapcolumn commercialbench bikerack parktrash parkrecycle parkrestroom parkflagpole historicmarker petwastestation'],
 ['Playground equipment','utility','playtower playclimber playhexlarge playhexjunior playswingbelt playswingmixed playroundabout playroundaboutcanopy playmoundtunnel playtrackride playagejunior playagesenior playdoublerocker playmetallophone playdrum'],
 ['Garden & utility','utility','acunit utilitylid utilitycontrol trashcart recyclingcart roundtrashcan wheelbarrow gardenwagon hosereel wateringcan gardenbucket deckbox']].map(([label,id,keys])=>[label,id,keys.split(' ')]);
const surfaceSection=k=>g.StudioGroundCatalog?.info(k)?.section||(['concrete','asphalt','roadpaintwhite','roadpaintblue','parkingcurb'].includes(k)?'patios':['gravel','dg'].includes(k)?'stone':k==='leaflitter'?'eco':'beds');
const hardSection=k=>groups.find(v=>v[2].includes(k))?.[1]||'utility';
const preset=name=>Object.fromEntries(sections.map(([id,n,e])=>[id,name==='all'||name==='everyday'&&e]));
function normalize(v){const a=preset('all');if(v&&typeof v==='object'&&!Array.isArray(v))for(const [id] of sections)if(typeof v[id]==='boolean')a[id]=v[id];return a;}
function availableGroups(state,catalog){const listed=new Set(groups.flatMap(v=>v[2])),extra=Object.keys(catalog).filter(k=>!listed.has(k));return groups.filter(v=>state[v[1]]).map(([label,id,keys])=>[label,[...keys,...(label==='Garden & utility'?extra:[])].filter(k=>Object.hasOwn(catalog,k))]).filter(v=>v[1].length);}
function allowed(t,s,k){if(t==='plant'||t==='group')return s.plants;if(t==='bed')return s.beds||s.patios||s.stone||s.eco;if(t==='path'||t==='curvepath')return s.patios||s.stone||s.beds;if(t==='house')return s.wood;if(t==='water')return s.water;if(t==='landform')return s.terrain;if(t==='object'||t==='fence')return k?!!s[hardSection(k)]:groups.some(v=>s[v[1]]);return true;}
g.StudioToolSections={sections,groups,surfaceSection,hardSection,preset,normalize,availableGroups,allowed};
})(globalThis);