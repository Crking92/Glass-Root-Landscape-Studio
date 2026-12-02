// Original shared building geometry; feet, local center, Y up. No image assets.
(function(g){'use strict';
function profile(o){const a=o.architecture||{},pick=(v,allowed,d)=>allowed.includes(v)?v:d,roof=pick(a.roof,['gable','crossgable','hip','shed','flat'],'gable'),pitch=Number.isFinite(a.pitch)?Math.max(0,Math.min(12,a.pitch)):5,x=roof==='crossgable'?!(a.front==='east'||a.front==='west'):a.ridge==='x'||a.ridge!=='z'&&o.w>=o.h,span=x?o.h:o.w,floor=Number.isFinite(a.floorHeight)?Math.min(Math.max(0,a.floorHeight),o.height*.65):0,rise=roof==='flat'?0:Math.min((o.height-floor)*.48,span*(roof==='shed'?1:.5)*pitch/12);return {roof,pitch,x,rise,floor,eave:o.height-rise,rearDoor:a.rearDoor===true,finish:pick(a.finish,['limestone','brick','siding','verticalsiding','stucco'],'limestone'),roofFinish:pick(a.roofFinish,['charcoal','metal','brown'],'charcoal'),front:pick(a.front,['south','north','east','west'],'south'),windows:a.windows!==false,garage:a.garage===true,porch:a.porch===true};}
function envelope(o,p=profile(o)){const a=(p.x?o.w:o.h)/2,b=(p.x?o.h:o.w)/2,h=p.eave,H=o.height,r=Math.max(0,a-b),q=pts=>pts.map(([x,y,z])=>p.x?[x,y,z]:[z,y,x]),A=[-a,h,-b],B=[a,h,-b],C=[a,h,b],D=[-a,h,b],E=[-a,H,0],F=[a,H,0];let roof=[],walls=[];if(p.rise<.001)roof=[[A,B,C,D]];else if(p.roof==='crossgable'){
 const u=Math.min(a*.32,b*.70),v=b-u,M=[0,h,b],L=[-u,h,b],R=[u,h,b],K=[0,h+p.rise*u/b,b],V=[0,h+p.rise*u/b,v];
 roof=[[A,B,F,E],[D,L,V,E],[R,C,F,V],[E,V,F],[L,K,V],[K,R,V]];
 walls=[[A,D,E],[B,F,C],[L,R,K]];
 if((p.x&&p.front==='north')||(!p.x&&p.front==='west')){const flip=pts=>pts.map(([x,y,z])=>[x,y,-z]);roof=roof.map(flip);walls=walls.map(flip);}
 }else if(p.roof==='gable'){roof=[[A,B,F,E],[D,E,F,C]];walls=[[A,D,E],[B,F,C]];}else if(p.roof==='hip'){const U=[-r,H,0],V=[r,H,0];roof=r>0?[[A,B,V,U],[D,U,V,C],[A,U,D],[B,C,V]]:[[A,B,U],[B,C,U],[C,D,U],[D,A,U]];}else{const U=[-a,H,b],V=[a,H,b];roof=[[A,B,V,U]];walls=[[A,D,U],[B,V,C],[D,C,V,U]];}return {roof:roof.map(q),walls:walls.map(q)};}

// Individual, conceptual photovoltaic modules on one slope of a gable roof.
// All coordinates match the building envelope; no electrical or structural claims.
function solarPanels(o,p=profile(o)){
 const side=o.architecture?.solar;if(p.roof!=='gable'||p.rise<.01||!['negative','positive'].includes(side))return [];
 const along=p.x?o.w:o.h,half=(p.x?o.h:o.w)/2,sign=side==='negative'?-1:1;
 const slope=Math.hypot(half,p.rise),across=5.5*half/slope;
 if(half<across+1.5||along<5.5)return [];
 const n=Math.min(8,Math.floor((along-2)/3.5)),start=-n*3.5/2,near=(half-across)/2,far=near+across;
 const q=(u,t)=>{const h=o.height-p.rise*t/half+.09;return p.x?[u,h,sign*t]:[sign*t,h,u];};
 return Array.from({length:n},(_,i)=>{const a=start+i*3.5+.06,b=a+3.38;return [q(a,near),q(b,near),q(b,far),q(a,far)];});
}
g.StudioHouseShape=Object.freeze({profile,envelope,solarPanels});})(globalThis);
