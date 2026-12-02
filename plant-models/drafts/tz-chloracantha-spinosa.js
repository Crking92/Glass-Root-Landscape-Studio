// MIT — original procedural spiny chloracantha, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rand=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
const p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const v=cross(sub(b,a),sub(d,a));if(Math.hypot(...v)<1e-12)return;const u=unit(v);for(const q of [a,b,d]){p.push(...q);n.push(...u);c.push(...col)}}
const lod=detail==='high'?2:detail==='medium'?1:0, sides=[4,5,7][lod];
function tube(a,b,r,t,col){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);const ring=(o,k,i)=>add(o,mul(add(mul(u,Math.cos(i*2*Math.PI/sides)),mul(v,Math.sin(i*2*Math.PI/sides))),k));for(let i=0;i<sides;i++){const A=ring(a,r,i),B=ring(a,r,i+1),C=ring(b,t,i+1),D=ring(b,t,i);tri(A,B,C,col);tri(A,C,D,col)}}
function leaf(o,az){const d=[Math.cos(az),.35,Math.sin(az)],v=[-Math.sin(az),0,Math.cos(az)],tip=add(o,mul(d,.033)),mid=add(o,mul(d,.016)),a=add(mid,mul(v,.004)),b=add(mid,mul(v,-.004));tri(o,a,tip,[.24,.42,.12]);tri(o,tip,b,[.24,.42,.12])}
function head(o,az){const u=[Math.cos(az),0,Math.sin(az)],v=[-Math.sin(az),0,Math.cos(az)],center=add(o,[0,.004,0]),count=lod===2?13:8;for(let j=0;j<count;j++){const a=j*2*Math.PI/count,d=add(mul(u,Math.cos(a)),mul(v,Math.sin(a))),side=add(mul(u,-Math.sin(a)),mul(v,Math.cos(a))),base=add(center,mul(d,.003)),tip=add(center,mul(d,.013));tri(add(base,mul(side,.0014)),tip,add(base,mul(side,-.0014)),[.96,.96,.88]);tri(center,add(center,mul(d,.004)),add(center,mul(add(mul(u,Math.cos(a+.4)),mul(v,Math.sin(a+.4))),.004)),[.83,.65,.19])}}
const green=stage==='dry'?[.39,.37,.22]:[.22,.43,.19], woody=[.38,.33,.22],count=dc([7,11,16][lod],3),laterals=dc([5,8,11][lod],2),branchlets=dc([2,3,4][lod],1),scale=stage==='young'?.72:1;
for(let i=0;i<count;i++){const az=i*2.39996+rand()*.4,h=(.85+rand()*.65)*scale,r=(.22+rand()*.45)*scale,root=[Math.cos(az)*.07,0,Math.sin(az)*.07],bend=[Math.cos(az)*r*.35,h*.45,Math.sin(az)*r*.35],tip=[Math.cos(az)*r,h,Math.sin(az)*r];tube(root,bend,.009,.006,woody);tube(bend,tip,.006,.002,green);
for(let j=0;j<laterals;j++){const f=(j+1)/(laterals+1),o=add(bend,mul(sub(tip,bend),f)),a=az+(j%2?1:-1)*(1.0+rand()*.7),len=(.13+rand()*.23)*(1-f*.5)*scale,b=add(o,[Math.cos(a)*len,len*.65,Math.sin(a)*len]),end=add(b,[Math.cos(a)*len*.25,len*.35,Math.sin(a)*len*.25]);tube(o,b,.0028,.0015,green);tube(b,end,.0015,.00025,green);
for(let k=0;k<branchlets;k++){const q=add(o,mul(sub(b,o),(k+1)/(branchlets+1))),aa=a+(k%2?1:-1)*1.2,sp=add(q,[Math.cos(aa)*.045,.025,Math.sin(aa)*.045]);tube(q,sp,.0013,.00012,green);if((stage==='leafy'||stage==='young')&&rand()<.45)leaf(q,aa)}
if(stage==='mature'||stage==='fall'){head(end,a);if(lod>0&&rand()<.6)head(add(b,[0,.025,0]),a+.8)}else if(stage==='dry'){for(let k=0;k<5;k++){const a=k*1.256; tube(end,add(end,[Math.cos(a)*.009,.012,Math.sin(a)*.009]),.0005,.0001,[.72,.67,.52])}}
}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata={
  "id": "tz-chloracantha-spinosa",
  "scientific": "Chloracantha spinosa",
  "common": "Spiny Chloracantha",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CHSP11",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=CHSP11",
  "notes": "Original upright spreading green-stemmed thorny shrub with sparse narrow early leaves, pointed branchlets, small white-rayed yellow-centered heads and dry seed tufts. Geometry and seasonal density are artistic approximations; reference URL from queue, not independently retrieved.",
  "triangleCounts": {
  "leafy": {
    "high": 15842,
    "medium": 4848,
    "low": 1278
  },
  "young": {
    "high": 15842,
    "medium": 4848,
    "low": 1278
  },
  "mature": {
    "high": 22694,
    "medium": 6940,
    "low": 1792
  },
  "fall": {
    "high": 22694,
    "medium": 6940,
    "low": 1792
  },
  "dry": {
    "high": 27552,
    "medium": 9020,
    "low": 2632
  }
},
  "tests": 75,
  "stageLabels": {
    "leafy": "Sparse green leaves",
    "young": "Young shoots",
    "mature": "Flowering shrub",
    "fall": "Late bloom",
    "dry": "Dry seed heads"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Adds upright shoots, ascending laterals and pointed branchlets as the clump develops; leaf-sparse and flowering seasonal states retained. Rhizomes represented by shoot count only, not modeled belowground.",
  "growthProfile": {
  "scientific": "Chloracantha spinosa",
  "habit": "Rhizomatous perennial subshrub with erect green stems and ascending lateral branches; sparse short-lived leaves",
  "reference": {
    "height": [
      1,
      9
    ],
    "spread": null,
    "foliage": null
  },
  "design": {
    "height": 5,
    "spread": 5,
    "initialHeight": 0.8,
    "initialSpread": 0.7,
    "heightYears": 3,
    "spreadYears": 4
  },
  "sources": [
    [
      "Texas A&M Plants of Texas Rangelands",
      "https://rangeplants.tamu.edu/plant/spiny-aster-wolfweed-mexican-devil-weed/"
    ],
    [
      "University of Arizona Extension",
      "https://yavapaiplants.extension.arizona.edu/chloracantha-spinosa"
    ]
  ],
  "note": "Texas A&M and Arizona Extension report 1–9 ft height and rhizomatous colonies. No verified spread range; 5 x 5 ft represents existing palette design patch, not a maximum colony extent. Stock and timing estimated. Wildflower Center species page unavailable during this pass."
},
  "ready": true
};
