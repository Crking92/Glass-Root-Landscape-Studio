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

function disk(p,r,col,n=10+2*D,scallop=.07){let pts=[];for(let j=0;j<n;j++){let z=j*TAU/n,rr=r*(1+(j%2?scallop:-scallop));pts.push(add(p,add(mul(dir(z),rr),[0,-r*.09,0])))}for(let j=0;j<n;j++){let a=pts[j],b=pts[(j+1)%n];tri(p,b,a,col);tri(p,a,b,mul(col,.84));if(D>1&&j%2===0){let c=mix(p,a,.90),d=add(mix(p,a,.08),[0,.0005,0]);tri(d,add(c,[.0004,.0006,0]),add(c,[-.0004,.0006,0]),mul(col,1.12))}}}
function bilip(o,z,size,col,throat){let p=add(o,add(mul(dir(z),size*.65),[0,size*.45,0]));tube(o,p,size*.12,size*.22,col,4);leaf(p,z,size*.48,size*.20,size*.35,col,'ellipse');for(let k=-1;k<=1;k++)leaf(p,z+k*.5,size*.72,size*.22,-size*.14,k===0?throat:col,'ellipse',size*.08)}
for(let i=0;i<count(3+3*D,2);i++){let a=i*2.399+rnd()*.4,o=mul(dir(a),(.07+.28*age)*Math.sqrt(rnd())),h=.33+.32*rnd(),end=add(o,add(mul(dir(a),.025+.04*rnd()),[0,h,0]));tube(o,end,.0038,.002,stem,4);let n=count(5+D,3);for(let j=0;j<n;j++){let p=mix(o,end,(j+1)/(n+1)),z=a+j*Math.PI/2;for(let side of [0,Math.PI])if(!dry||j<2)leaf(p,z+side,.055+.055*rnd(),.008+.004*rnd(),.026,green,'grass',.015);if(stage!=='leafy'&&j>n*.55&&j%2===0){let q=add(p,add(mul(dir(z),.055),[0,.08,0]));tube(p,q,.0016,.0011,stem,4);for(let k=0;k<2+D;k++){let u=add(q,add(mul(dir(z+k*Math.PI),.004),[0,k*.006,0]));if(flower)bilip(u,z+k*Math.PI,.013,[.93,.91,.87],[.53,.30,.66]);else tube(u,add(u,[0,.012,0]),.0027,.001,[.43,.33,.18],4)}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}


export const metadata={
  "id": "tz-justicia-americana",
  "scientific": "Justicia americana",
  "common": "American Water-willow",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=JUAM",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=JUAM",
  "notes": "Missouri conservation gives typical 1 ft, up to 3 ft. Opposite narrow lanceolate leaves, axillary pedunculate spikes, white bilabiate flowers with purple markings. Creeping rhizomes form stands; nominate bounded upright leafy shoot overlay in shallow water, illustrative 0/.3/.65/.9/1/1. No flat mat or assumed spread outside footprint. Original stylized geometry; tiny reproductive structures enlarged for legibility. Visual review pending. Geometry cost optimized by reducing selected twig, leaf, shoot or floral repetition; actual silhouette density needs browser comparison.",
  "triangleCounts": {
    "leafy": {
      "high": 12384,
      "medium": 6120,
      "low": 2352
    },
    "young": {
      "high": 28320,
      "medium": 20664,
      "low": 4848
    },
    "mature": {
      "high": 28320,
      "medium": 20664,
      "low": 4848
    },
    "fall": {
      "high": 12960,
      "medium": 6840,
      "low": 2544
    },
    "dry": {
      "high": 3744,
      "medium": 2520,
      "low": 1008
    }
  },
  "tests": "Actual repository validator functions rerun after LOD optimization: 75 base, 150 developmental; profile errors 0; warnings 0. Visual review pending.",
  "stageLabels": {
    "leafy": "Leafy shoots",
    "young": "Opening spikes",
    "mature": "White-purple flowers",
    "fall": "Capsules",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increasing dispersed erect rhizome-derived ramets and paired leaf nodes; flower spikes borne in upper axils.",
  "growthProfile": {
    "scientific": "Justicia americana",
    "habit": "Erect rhizomatous aquatic perennial forming shoreline stands",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 3,
      "initialHeight": 0.4,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=JUAM"
      ],
      [
        "Missouri Department of Conservation",
        "https://mdc.mo.gov/discover-nature/field-guide/american-water-willow"
      ],
      [
        "Texas A&M AquaPlant",
        "https://aquaplant.tamu.edu/plant-identification/alphabetical-index/water-willow-american-water-willow/"
      ]
    ],
    "note": "Missouri conservation gives typical 1 ft, up to 3 ft. Opposite narrow lanceolate leaves, axillary pedunculate spikes, white bilabiate flowers with purple markings. Creeping rhizomes form stands; nominate bounded upright leafy shoot overlay in shallow water, illustrative 0/.3/.65/.9/1/1. No flat mat or assumed spread outside footprint. Existing palette height/spread retained. Stock and timing are editable estimates, not measured annual rates. Existing nativity decisions unchanged."
  }
};
