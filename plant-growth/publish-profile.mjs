// Publish size data only. Botanical source review and mesh validation are separate steps.
import {readFile,writeFile,rename} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import vm from 'node:vm';

export async function publishProfile({draft,catalog='index.html',output='plant-growth/reviewed-profiles.json',replace=false,dryRun=false}){
 const context={};vm.runInNewContext(await readFile(new URL('../studio-growth.js',import.meta.url),'utf8'),context);
 const G=context.StudioGrowth;
 const {metadata}=await import(pathToFileURL(resolve(draft)).href+'?growthReview='+Date.now());
 if(!metadata||typeof metadata.id!=='string'||typeof metadata.scientific!=='string')throw Error('Draft identity is missing');
 const profile=metadata.growthProfile;
 if(!profile)return {status:'needs-review',id:metadata.id,missing:['Size / habit profile not supplied; keep draft resumable under GROWTH-CONTRACT.md']};
 if(!G.validProfile(profile))throw Error('Invalid growth profile for '+metadata.id);
 if(profile.scientific!==metadata.scientific)throw Error('Growth profile scientific name does not match draft');
 const text=await readFile(catalog,'utf8'),start=text.indexOf('const species=');
 if(start<0)throw Error('Studio palette not found');
 const values=JSON.parse(text.slice(start+'const species='.length,text.indexOf(';\n',start)));
 const species=values.find(s=>s.id===metadata.id);
 if(!species||species.latin!==metadata.scientific)throw Error('Draft does not match an existing exact Studio palette ID and taxon');
 if(G.coreIds.includes(metadata.id))return {status:'core-preserved',id:metadata.id};
 const data=JSON.parse(await readFile(output,'utf8'));
 if(!G.validPublished(data))throw Error('Existing published growth data is invalid');
 if(Object.hasOwn(data.profiles,metadata.id)&&!replace)return {status:'already-published',id:metadata.id};
 data.profiles[metadata.id]=profile;
 if(!G.validPublished(data))throw Error('Proposed published growth data is invalid');
 if(!dryRun){
  const dest=resolve(output),temp=resolve(dirname(dest),'.growth-profile-'+process.pid+'.tmp');
  await writeFile(temp,JSON.stringify(data,null,2)+'\n');await rename(temp,dest);
 }
 return {status:dryRun?'validated':'published',id:metadata.id,output};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const args=process.argv.slice(2),draft=args.shift();
 const option=name=>{const i=args.indexOf(name);if(i<0)return undefined;if(!args[i+1]||args[i+1].startsWith('--'))throw Error('Missing '+name+' value');return args[i+1];};
 try{
  if(!draft)throw Error('Usage: node plant-growth/publish-profile.mjs <draft.js> [--catalog index.html] [--output plant-growth/reviewed-profiles.json] [--dry-run]');
  console.log(JSON.stringify(await publishProfile({draft,catalog:option('--catalog'),output:option('--output'),replace:args.includes('--replace'),dryRun:args.includes('--dry-run')})));
 }catch(e){console.error(e.message);process.exitCode=1;}
}
