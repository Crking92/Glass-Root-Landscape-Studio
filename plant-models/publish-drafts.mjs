// MIT — local, deterministic Mesh Lab prototype publisher. No production promotion.
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {validate} from './validate-mesh.mjs';
import {validateDevelopment} from './validate-growth.mjs';
import vm from 'node:vm';
const base=resolve('plant-models'),regPath=resolve(base,'registry.js'),logPath=resolve(base,'model-review-log.json');
const original=await readFile(regPath,'utf8'),ledger=JSON.parse(await readFile(logPath,'utf8'));
const {plantModels}=await import(pathToFileURL(regPath).href);
const queue=JSON.parse(await readFile(resolve(base,'automation-queue.json'),'utf8'));
const assigned=new Map(queue.lanes.flatMap(l=>l.species).map(s=>[s.id,s]));
// Explicit owner-authorized supplemental visualization exceptions only; never expand the regional lane queue.
const supplementalPalette=JSON.parse((await readFile('index.html','utf8')).split('const species=')[1].split('];')[0]+']');
for(const [id,scientific] of [['supp-lippia-graveolens','Lippia graveolens'],['supp-nassella-tenuissima','Nassella tenuissima'],['tz-viguiera-stenoloba','Viguiera stenoloba']]){const p=supplementalPalette.find(x=>x.id===id);if(p?.supplemental===true&&p.latin===scientific&&!(p.eco?.months?.length||p.eco?.nectar||p.eco?.larval||p.eco?.bird||p.eco?.attractBird||p.eco?.hummingbird||p.eco?.beeGenus))assigned.set(id,{id,scientific});}
// Owner-authorized existing ornamentals only; no new palette taxa or native eligibility.
for(const [id,scientific] of [["orn-boxwood","Buxus microphylla"],["orn-loropetalum","Loropetalum chinense"],["orn-crape","Lagerstroemia indica"],["orn-mondo","Ophiopogon japonicus"],["orn-rosemary","Salvia rosmarinus"],["orn-knockout-rose","Rosa 'Radrazz'"],["orn-apricot-drift-rose","Rosa 'Meimirrote'"],["orn-stella-daylily","Hemerocallis 'Stella de Oro'"],["orn-wintergem-boxwood","Buxus microphylla 'Winter Gem'"],["orn-babygem-boxwood","Buxus microphylla 'Gregem'"],["orn-agapanthus","Agapanthus africanus"],["orn-mexican-bush-sage","Salvia leucantha"],["orn-powis-castle","Artemisia 'Powis Castle'"],["orn-longin-russian-sage","Salvia yangii 'Longin'"]]){const p=supplementalPalette.find(x=>x.id===id);if(p?.nonNative===true&&!p.retired&&p.latin===scientific&&!(p.eco?.nectar||p.eco?.larval||p.eco?.bird||p.eco?.attractBird||p.eco?.hummingbird||p.eco?.beeGenus))assigned.set(id,{id,scientific});}
const ids=new Set(plantModels.map(x=>x.id)),names=new Set(plantModels.map(x=>x.scientific));
const veto=new Set(ledger.needsRevision.map(x=>typeof x==='string'?x:x.id));
const approved=new Set(ledger.ownerApproved),pending=new Set(ledger.publishedPending);
let source=original;const report=[];
const growthPath=resolve('plant-growth/reviewed-profiles.json'),growthData=JSON.parse(await readFile(growthPath,'utf8'));
const growthContext={};vm.runInNewContext(await readFile('studio-growth.js','utf8'),growthContext);const G=growthContext.StudioGrowth;
if(!G.validPublished(growthData))throw Error('Existing published growth data is invalid');
const profiles={...G.profiles,...growthData.profiles};
const addedProfiles=[];
for(const file of (await readdir(resolve(base,'drafts'))).sort()){
 if(!/^[a-z0-9-]+\.js$/.test(file))continue;
 const id=file.slice(0,-3);if(ids.has(id)||veto.has(id)||!assigned.has(id))continue;
 try{
 const path=resolve(base,'drafts',file),bytes=await readFile(path),{metadata:m,buildSpecies}=await import(pathToFileURL(path).href);
 if(m?.ready!==true)continue;
 if(m.id!==id||m.scientific!==assigned.get(id).scientific||names.has(m.scientific))throw Error('Assignment or taxonomic identity mismatch');
 for(const k of ['common','primary','morphology','notes','triangleCounts','tests','stageLabels','framing'])if(m[k]==null)throw Error('Missing '+k);
 const result=validate(buildSpecies);if(!result.passed){report.push({id,status:'failed',...result});continue;}
 const development=validateDevelopment(buildSpecies,m);if(!development.passed){report.push({id,status:'growth-hold',...development});continue;}
 if(!G.validProfile(m.growthProfile))throw Error('Growth profile fails shared publication schema');
 if(profiles[id]&&profiles[id].scientific!==m.scientific)throw Error('Existing profile identity mismatch');
 const hash=createHash('sha256').update(bytes).digest('hex').slice(0,12),generator='auto_'+id.replace(/-/g,'_');
 const entry={id,scientific:m.scientific,common:m.common,generator,growthArchitecture:true,status:'prototype',integrated:false,primary:m.primary,morphology:m.morphology,notes:m.notes,stageLabels:m.stageLabels,framing:m.framing};
 const end='\n]);\nconst ids=',dispatch='const raw=';
 if(!source.includes(end)||!source.includes(dispatch))throw Error('Registry structure changed');
 source="import {buildSpecies as "+generator+"} from './drafts/"+file+"?v="+hash+"';\n"+source;
 source=source.replace(end,',\n Object.freeze('+JSON.stringify(entry)+')'+end);
 source=source.replace(dispatch,dispatch+"model.generator==='"+generator+"'?"+generator+"(seed,stage,detail,age):");
 if(!profiles[id])addedProfiles.push([id,m.growthProfile]);
 ids.add(id);names.add(m.scientific);if(!approved.has(id))pending.add(id);
 report.push({id,status:'eligible',cases:result.cases,developmentCases:development.cases,warnings:result.warnings});
 }catch(e){report.push({id,status:'failed',errors:[String(e)]});}
}
ledger.publishedPending=[...pending];
for(const [id,profile] of addedProfiles)growthData.profiles[id]=profile;
if(!G.validPublished(growthData))throw Error('Proposed growth registry is invalid');
await writeFile('plant-publication-report.json',JSON.stringify(report,null,2)+'\n');
if(process.argv.includes('--apply')&&source!==original){const htmlPath=resolve('species-mesh-lab/index.html');const html=await readFile(htmlPath,'utf8');const version=createHash('sha256').update(source).digest('hex').slice(0,12);if(!/registry\.js\?v=[^"']+/.test(html))throw Error('Mesh Lab registry cache key missing');const updated=html.replace(/registry\.js\?v=[^"']+/,'registry.js?v='+version);
if(addedProfiles.length)await writeFile(growthPath,JSON.stringify(growthData,null,2)+'\n');
await writeFile(regPath,source);await writeFile(logPath,JSON.stringify(ledger,null,2)+'\n');await writeFile(htmlPath,updated);}
console.log(JSON.stringify(report,null,2));
