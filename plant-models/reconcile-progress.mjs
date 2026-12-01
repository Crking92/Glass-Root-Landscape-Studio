// MIT. Reconcile lane cursors from actual registered IDs and ready drafts.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
export async function reconcile(root=process.cwd()){
 const base=resolve(root,'plant-models');
 const queue=JSON.parse(await readFile(resolve(base,'automation-queue.json'),'utf8'));
 const {plantModels}=await import(pathToFileURL(resolve(base,'registry.js')).href);
 const registered=new Set(plantModels.map(x=>x.id)), results=[];
 await mkdir(resolve(base,'progress'),{recursive:true});
 for(const lane of queue.lanes){
 let index=0;
 for(const sp of lane.species){
 if(registered.has(sp.id)){index++;continue;}
 const path=resolve(base,'drafts',sp.id+'.js');
 try{await readFile(path);}catch(e){if(e.code==='ENOENT')break;throw e;}
 try{const {metadata,buildSpecies}=await import(pathToFileURL(path).href);if(metadata?.ready!==true||metadata.id!==sp.id||typeof buildSpecies!=='function')break;}catch(e){console.error(sp.id,String(e));break;}
 index++;
 }
 const state={schema:'glass-root-lane-progress-v1',lane:lane.lane,nextIndex:index,next:lane.species[index]??null,total:lane.species.length,rule:'Advance only after verifying current draft ready or registered; never skip incomplete drafts. Queue remains authoritative.'};
 await writeFile(resolve(base,'progress','lane-'+lane.lane+'.json'),JSON.stringify(state,null,2)+'\n');results.push(state);
 }
 return results;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)console.log(JSON.stringify(await reconcile(),null,2));
