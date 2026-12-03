// Original procedural geometry, MIT. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[];
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),count=(n,m=1)=>Math.round(m+(n-m)*age),D={high:3,medium:2,low:1}[detail],dry=stage==='dry',fall=stage==='fall',flower=stage==='mature'||stage==='young',TAU=2*Math.PI;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),unit=a=>mul(a,1/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>add(a,mul(sub(b,a),t)),dir=a=>[Math.cos(a),0,Math.sin(a)];
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),l=Math.hypot(...n);if(l<1e-12)return;n=mul(n,1/l);for(let p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,r,t,col,k=3+D){let u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v),ring=(p,r,i)=>add(p,add(mul(v,r*Math.cos(i*TAU/k)),mul(w,r*Math.sin(i*TAU/k))));for(let i=0;i<k;i++)quad(ring(a,r,i),ring(a,r,i+1),ring(b,t,i+1),ring(b,t,i),col)}
function leaf(o,a,len,w,lift,col,shape='ellipse',tipDrop=0){let u=dir(a),v=dir(a+Math.PI/2),n=3+2*D,last;for(let i=0;i<=n;i++){let t=i/n,b=Math.pow(Math.sin(Math.PI*t),shape==='grass'?.55:.75);if(shape==='scallop')b*=i%2?.78:1;if(shape==='heart')b*=1.22-.50*t;if(shape==='grass')b*=1-t*.72;let p=add(o,add(mul(u,len*t),[0,lift*t-tipDrop*t*t,0])),h=w*b,row=[add(p,mul(v,h)),add(p,[0,h*.19,0]),add(p,mul(v,-h))];if(last)for(let j=0;j<2;j++){quad(last[j],row[j],row[j+1],last[j+1],col);quad(last[j+1],row[j+1],row[j],last[j],mul(col,.82))}last=row}}
function bulb(o,r,col){let top=add(o,[0,r,0]),bot=add(o,[0,-r,0]),k=4+D;for(let i=0;i<k;i++){let a=add(o,mul(dir(i*TAU/k),r)),b=add(o,mul(dir((i+1)*TAU/k),r));tri(top,a,b,col);tri(bot,b,a,col)}}
function petal(o,a,len,w,col){leaf(o,a,len,w,.012,col,'ellipse',.006)}
const green=dry?[.48,.38,.19]:fall?[.32,.42,.18]:stage==='young'?[.30,.53,.17]:[.20,.43,.16],stem=dry?[.45,.32,.17]:[.25,.44,.16];
for(let i=0;i<count(2+3*D,2);i++){let a=i*2.399+rnd()*.4,o=mul(dir(a),(.02+.065*age)*Math.sqrt(rnd())),h=.46+.22*rnd(),end=add(o,add(mul(dir(a),.13+.08*rnd()),[0,h,0]));tube(o,end,.005,.002,stem,4);let nodes=count(3+D,2);for(let j=0;j<nodes;j++){let t=.12+.48*j/(nodes-1),p=mix(o,end,t),z=a+j*Math.PI/2;for(let side of [0,Math.PI]){let pet=add(p,mul(dir(z+side),.012));tube(p,pet,.0016,.0012,stem,3);if(!dry||j<2)leaf(pet,z+side,(.072+.025*rnd())*(1-.55*t),.030*(1-.48*t),.027,green,'heart',.018)}if(j%2===1&&j<nodes-1){let q=add(p,add(mul(dir(z),.075),[0,.095,0]));tube(p,q,.0025,.0015,stem,4);if(!dry){leaf(q,z+.8,.044,.020,.018,green,'heart');leaf(q,z-.8,.044,.020,.018,green,'heart')}}}
if(stage==='leafy')continue;let whorls=count(4+D,2);for(let j=0;j<whorls;j++){let t=.64+.34*j/(whorls-1),p=mix(o,end,t),n=2+(j%2);for(let k=0;k<n;k++){let z=a+j*.85+k*TAU/n,q=add(p,add(mul(dir(z),.010),[0,.004,0]));tube(p,q,.0017,.0022,stem,4);if(flower){let b=add(q,add(mul(dir(z),.020),[0,.010,0]));tube(q,b,.0027,.004,[.78,.04,.05],5);leaf(b,z,.007,.0035,.009,[.82,.05,.06],'ellipse');petal(b,z,.010,.006,[.92,.06,.08]);if(D>1){petal(b,z+.5,.008,.0038,[.86,.05,.07]);petal(b,z-.5,.008,.0038,[.86,.05,.07])}}else bulb(q,.0034,[.36,.27,.15])}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}


export const metadata={
  "id": "p3",
  "scientific": "Salvia coccinea",
  "common": "Scarlet Sage",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SACO5",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=SACO5",
  "notes": "Upright airy branched stems with square cross-section, opposite heart-shaped foliage, loose spaced red bilabiate flower whorls and persistent dry calyces. Annual or short-lived perennial according to Wildflower Center, seed recruitment; no automatic clonal or seedling overlay. Dry mode illustrative, not survival prediction. Distinguish native S. coccinea from ornamental S. splendens. Petal lips, hairs and nutlets simplified. LOD optimization reduces low-detail shoot/branch and/or corolla geometry while retaining characteristic morphology; different LOD densities need visual comparison.",
  "triangleCounts": {
    "leafy": {
      "high": 12320,
      "medium": 6048,
      "low": 1920
    },
    "young": {
      "high": 63558,
      "medium": 31248,
      "low": 6840
    },
    "mature": {
      "high": 63558,
      "medium": 31248,
      "low": 6840
    },
    "fall": {
      "high": 16434,
      "medium": 8448,
      "low": 3000
    },
    "dry": {
      "high": 7986,
      "medium": 4608,
      "low": 2040
    }
  },
  "tests": "Actual repository validator functions rerun after LOD optimization: 75 base, 150 developmental; profile errors 0; warnings 0. Visual review pending.",
  "stageLabels": {
    "leafy": "Opposite foliage",
    "young": "Opening scarlet flowers",
    "mature": "Loose scarlet spikes",
    "fall": "Persistent calyces",
    "dry": "Dry stress"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Independent basal shoots, lateral branches, opposite foliage nodes and interrupted raceme whorls increase with development; annual renewal is not simulated as age-dependent survival.",
  "growthProfile": {
    "scientific": "Salvia coccinea",
    "habit": "Upright annual or short-lived perennial herb with interrupted terminal flower spikes",
    "reference": {
      "height": [
        2,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 1.5,
      "initialHeight": 0.4,
      "initialSpread": 0.35,
      "heightYears": 1,
      "spreadYears": 1
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SACO5"
      ],
      [
        "Texas Tech University",
        "https://www.depts.ttu.edu/plantresources/Pages/directories/landscape-info-sheets/herbaceous-info/Salvia_coccinea.php"
      ]
    ],
    "note": "TTU height 2–3 ft; WFC up to about 30 inches. Spread, installation size and time are editable design estimates; one season assumed, not evidence of long-term survival. Existing eligibility unchanged; BONAP colors not independently checked."
  }
};
