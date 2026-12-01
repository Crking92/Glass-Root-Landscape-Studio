/* MIT. Local recovery guard; never silently replace unreadable or externally changed autosaves. */
(function(g){'use strict';
const key='glassroot-studio-v1';
function create(getStorage,validate){
 let expected=null,known=false,protectedData=false,dirty=false,state='ready',reason='';
 const read=()=>getStorage().getItem(key);
 function parse(raw){if(raw===null)return null;try{const m=JSON.parse(raw);return validate(m)?m:null;}catch{return null;}}
 function snapshot(){return {state,reason,dirty,protectedData};}
 function issue(next,message){state=next;reason=message;return snapshot();}
 function load(){try{expected=read();known=true;const model=parse(expected);protectedData=expected!==null&&!model;if(protectedData)issue('protected','Stored project could not be validated. Original autosave is protected.');else issue('ready','');return {...snapshot(),model};}catch{known=false;return {...issue('unavailable','Browser storage could not be read.'),model:null};}}
 function save(model){dirty=true;try{const raw=read();if(!known||raw!==expected){protectedData=true;return issue('protected','Autosave changed in another tab or could not be read earlier. Review recovery before replacing it.');}if(protectedData)return issue('protected','Existing autosave is protected. Download or review it before replacing.');const next=JSON.stringify(model);getStorage().setItem(key,next);expected=next;known=true;dirty=false;return issue('saved','');}catch{return issue('unavailable','Local autosave failed. Your current design is still in memory; download a JSON backup.');}}
 function inspect(){try{const raw=read();return {ok:true,raw,model:parse(raw)};}catch{return {ok:false,raw:null,model:null};}}
 function replace(model,reviewed){dirty=true;try{if(!reviewed?.ok||read()!==reviewed.raw){protectedData=true;return issue('protected','Stored data changed since review. Reopen recovery to review the latest copy.');}const next=JSON.stringify(model);getStorage().setItem(key,next);expected=next;known=true;protectedData=false;dirty=false;return issue('saved','');}catch{return issue('unavailable','Could not replace autosave. Download your current design before leaving.');}}
 function external(){try{if(!known||read()!==expected){protectedData=true;return issue('protected','Another tab changed the local autosave. Review recovery before editing or replacing.');}return snapshot();}catch{return issue('unavailable','Browser storage could not be read.');}}
 return {load,save,inspect,replace,external,snapshot};
}
g.StudioRecovery={key,create};})(globalThis);
