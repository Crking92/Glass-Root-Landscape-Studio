// Original procedural asset, MIT. Species-specific developmental shoots and reproductive geometry.
const K="lizard";
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),count=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bud=stage==='young',bloom=stage!=='leafy'&&!dry, sage=K==='engel'||K==='texana',liz=K==='lizard',night=K==='night',riv=K==='rivina';
const green=dry?[.33,.29,.16]:fall?[.47,.46,.22]:sage?[.35,.49,.27]:[.22,.48,.19],stem=dry?[.43,.32,.19]:[.29,.42,.18],fl=K==='engel'?[.64,.67,.93]:K==='texana'?[.29,.25,.74]:riv?[.95,.78,.83]:[.96,.95,.87];
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[6,5,3][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1);tri(A(a,M(x,r)),A(a,M(z,r)),A(b,M(x,s)),col);tri(A(a,M(z,r)),A(b,M(z,s)),A(b,M(x,s)),col)}}
function berry(p,r,c){const top=A(p,[0,r,0]),bot=A(p,[0,-r,0]),n=[8,6,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(top,a,b,c);tri(bot,b,a,M(c,.77))}}
function leaf(p,a,len,w,shape){let base=A(p,R(a,len*.14,.012)),tip=A(base,R(a,len,.012)),ridge=A(base,R(a,len*.42,.018)),side=R(a+1.5708,w),back=A(base,R(a,-len*.10,.004)),prev=base,prevR=base;let steps=[5,4,3][L];for(let j=1;j<=steps;j++){let t=j/steps,amp=shape==='heart'?Math.sin(Math.PI*t)**.55*(1.3-.65*t):shape==='triangle'?(1-t)*Math.min(1,t*7):Math.sin(Math.PI*t)**.7;let mid=A(base,R(a,len*t,.012*Math.sin(Math.PI*t))),left=A(mid,M(side,amp)),right=S(mid,M(side,amp));if(j===1&&shape==='heart'){left=A(left,S(back,base));right=A(right,S(back,base))}let pm=A(base,R(a,len*(j-1)/steps,.012*Math.sin(Math.PI*(j-1)/steps)));tri(prev,left,mid,green);tri(prev,mid,pm,green);tri(prevR,pm,mid,M(green,.84));tri(prevR,mid,right,M(green,.84));prev=left;prevR=right;}tube(p,base,.0015,.0008,stem,3);}
function flower(p,a,r){if(sage){let b=A(p,R(a,r*.7,.003)),t=A(p,R(a,r*1.7,.008));tube(p,b,r*.20,r*.35,fl,4);const side=R(a+1.5708,r*.5);tri(b,A(t,side),A(t,[0,-r*.25,0]),fl);tri(b,A(t,[0,-r*.25,0]),S(t,side),fl);tri(b,A(t,[0,r*.4,0]),A(t,side),M(fl,.85));}else{for(let j=0;j<(night?5:4);j++){let ang=j*6.283185/(night?5:4),tip=A(p,R(ang,r,.001)),side=R(ang+1.5708,r*.27);tri(p,A(A(p,R(ang,r*.48)),side),tip,fl);tri(p,tip,S(A(p,R(ang,r*.48)),side),fl)}berry(A(p,[0,r*.17,0]),r*.22,[.87,.69,.12]);}}
const n=count((sage?[24,16,10]:liz?[17,12,8]:riv?[13,9,6]:[15,10,7])[L],2);
for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,H=(sage?.37:liz?.55:riv?.59:.40)*(.75+rnd()*.40),rad=sage?.19:liz?.26:riv?.23:.37;let base=R(a,(liz?rad*.65:.035)*(i/n),0),prev=base, nodes=count(sage?8:7,3);for(let j=1;j<=nodes;j++){let t=j/nodes,p=A(base,R(a,rad*t*t,H*t));tube(prev,p,(sage?.0028:.004)*(1-.65*t),.0013,stem,night?3:undefined);
if(!dry&&(sage?t<.68:t<.96)){let len=(sage?.087:liz?.13:riv?.105:.085)*(1-.4*t)*(.8+rnd()*.4),w=len*(sage?.12:liz?.46:riv?.31:.31);leaf(p,a+j*2.399,len,w,liz?'heart':night?'triangle':'oval');if(sage)leaf(p,a+j*2.399+Math.PI,len,w,'oval');}
if(!sage&&!liz&&j>nodes/2&&j<nodes&&age>.2){let az=a+j*2.399,b=A(p,R(az,rad*.29,.07));tube(p,b,.0018,.0009,stem,3);if(!dry)leaf(b,az,.06,.019,night?'triangle':'oval');if(bloom){if(night){for(let k=0;k<3;k++){let z=A(b,R(k*2.399,.015,-.008));tube(b,z,.001,.0005,stem,3);if(fall)berry(z,.006,[.78,.08,.04]);else flower(z,k,.008)}}else{for(let k=0;k<5;k++){let z=A(b,R(k*2.399,.009,.009*k));tube(b,z,.0008,.0004,stem,3);if(fall||k<2&&!bud)berry(z,.004,[.86,.055,.035]);else flower(z,k,.0035)}}}}
prev=p;}
if(sage){const spike=(K==='engel'?.14:.10)*(.85+rnd()*.3);let prev2=prev;for(let j=1;j<=count(7,3);j++){let p=A(prev,[0,spike*j/7,0]);tube(prev2,p,.0016,.0009,stem,4);if(bloom||dry)for(let k=0;k<[5,4,3][L];k++){let az=k*6.283185/[5,4,3][L]+j*.4,z=A(p,R(az,.004));if(fall||dry)berry(z,.0025,[.41,.29,.17]);else if(bud)berry(z,.0035,fl);else flower(z,az,K==='engel'?.009:.0065)}prev2=p;}}
if(liz){let old=prev;for(let j=1;j<=count(12,5);j++){let t=j/12,p=A(prev,R(a,.12*t*t,.17*t-.15*t*t*t));tube(old,p,.0026,.0015,stem,4);if(bloom||dry)for(let k=0;k<[6,4,3][L];k++)berry(A(p,R(k*6.283185/[6,4,3][L],.004)),.0027,fall||dry?[.43,.34,.19]:fl);old=p;}}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-saururus-cernuus",
  "scientific": "Saururus cernuus",
  "common": "Lizard's Tail",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SACE",
  "morphology": "Emergent wetland herb with heart-shaped leaves and curved, drooping white flower spikes.",
  "notes": "Spreading rhizomatous wetland perennial; recommend upright stand fill only in suitable wet substrate, not a flat mat. Visual fill timing unmeasured. Original stylized geometry, no copied source imagery. Leaf shape and organ counts simplified; seasonal stages illustrative. County BONAP status not independently rechecked; preserve palette decision.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Flowering / fruiting",
    "fall": "Late season",
    "dry": "Dormant stems"
  },
  "growthArchitecture": true,
  "architectureNote": "Development independently adds basal shoots, nodes, lateral branches or inflorescence subdivisions; no uniform mesh scaling. Rhizomes implied by spaced shoots for lizard's tail; no off-footprint spread.",
  "growthProfile": {
    "scientific": "Saururus cernuus",
    "habit": "Emergent wetland herb with heart-shaped leaves and curved, drooping white flower spikes.",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2,
      "initialHeight": 0.4,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/saururus-cernuus/common-name/lizard-tail/"
      ]
    ],
    "note": "Source-linked typical dimensions. Spreading rhizomatous wetland perennial; recommend upright stand fill only in suitable wet substrate, not a flat mat. Visual fill timing unmeasured. Design, installation sizes and growth durations are editable illustrative estimates, not field measurements. Unknown width remains null."
  },
  "triangleCounts": {
    "leafy": {
      "high": 5508,
      "medium": 3432,
      "low": 1872
    },
    "young": {
      "high": 25092,
      "medium": 10344,
      "low": 4176
    },
    "mature": {
      "high": 25092,
      "medium": 10344,
      "low": 4176
    },
    "fall": {
      "high": 25092,
      "medium": 10344,
      "low": 4176
    },
    "dry": {
      "high": 22644,
      "medium": 8904,
      "low": 3408
    }
  },
  "ready": true,
  "tests": "Repository functions executed in connector: 75 base, 150 development; profile errors 0; visual/browser review pending. []"
};
