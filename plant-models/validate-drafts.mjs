import {readdir,writeFile,readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {validate} from './validate-mesh.mjs';
import {validateDevelopment} from './validate-growth.mjs';
const queue=JSON.parse(await readFile('plant-models/automation-queue.json','utf8'));
const legacy=new Set(queue.growthMigration?.legacyDrafts||[]);
const paths=process.argv.slice(2);
const files=paths.length?paths:(await readdir('plant-models/drafts')).filter(x=>x.endsWith('.js')).map(x=>'plant-models/drafts/'+x);
const results=[];for(const file of files){try{const {buildSpecies,metadata}=await import(pathToFileURL(resolve(file)).href);if(!metadata?.ready){results.push({file,status:'incomplete'});continue;}const result=validate(buildSpecies);const required=['id','scientific','common','primary','morphology','notes','triangleCounts','tests','stageLabels','framing'];for(const k of required)if(metadata[k]==null)result.errors.push('Missing metadata '+k);if(metadata.id!==file.split('/').pop().replace(/\.js$/,''))result.errors.push('ID mismatch');if(metadata.growthArchitecture||!legacy.has(metadata.id)){const growth=validateDevelopment(buildSpecies,metadata);result.growth=growth;result.errors.push(...growth.errors,...growth.warnings);}
result.passed=result.errors.length===0;results.push({file,id:metadata.id,status:result.passed?'passed':'failed',...result});}catch(e){results.push({file,status:'failed',errors:[String(e)]});}}
await writeFile('plant-validation.json',JSON.stringify(results,null,2));for(const r of results)console.log(r.file,r.status,r.cases??0,r.errors??[]);if(results.some(r=>r.status==='failed'))process.exitCode=1;
