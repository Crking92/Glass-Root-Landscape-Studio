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
let rays=count(5+2*D,2),nodes=count(3+D,2);for(let i=0;i<rays;i++){let a=i*2.399+rnd()*.45,prev=[0,.004,0];for(let j=0;j<nodes;j++){let r=(.035+.15*age)*(j+1)/nodes,z=a+.26*Math.sin(j*1.2+i),p=add(mul(dir(z),r),[0,.004,0]);tube(prev,p,.0018,.0015,stem,3);prev=p;let h=.055+.14*rnd(),q=add(p,[.012*Math.cos(z),h,.012*Math.sin(z)]);tube(p,q,.0015,.001,stem,3);disk(q,.017+.017*rnd(),mul(green,.93+.15*rnd()));if(stage!=='leafy'&&j%2===0&&i%2===0){let c=add(p,[.018*Math.cos(z+1),h+.035,.018*Math.sin(z+1)]);tube(p,c,.0014,.0009,stem,3);for(let k=0;k<5+D*2;k++){let tip=add(c,add(mul(dir(k*2.399),.005+.007*rnd()),[0,.004+rnd()*.004,0]));tube(c,tip,.0006,.0004,stem,3);if(flower)for(let l=0;l<5;l++){let t=add(tip,mul(dir(l*TAU/5),.0017));tri(tip,t,add(t,[0,.001,0]),[.94,.94,.84])}else bulb(tip,.0015,[.52,.43,.24])}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-hydrocotyle-umbellata",
  "scientific": "Hydrocotyle umbellata",
  "common": "Manyflower Marsh-pennywort",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=HYUM",
  "morphology": "https://www.wildflower.org/herbaria/show.php?id=957",
  "notes": "NC State 3–10 inches; UT flora up to 25 cm and round blades 13–63 mm. Rhizomes root at nodes; nominate bounded individual peltate leaf overlay in moist sites, illustrative additional capacity 0/.35/.75/.95/1/1, not measured. No flat sheet or off-footprint recruitment. Dry leaves illustrate stress, not overwinter survival. Original stylized geometry; tiny reproductive structures enlarged for legibility. Visual review pending.",
  "triangleCounts": {
    "leafy": {
      "high": 3432,
      "medium": 2115,
      "low": 1008
    },
    "young": {
      "high": 5718,
      "medium": 3690,
      "low": 1672
    },
    "mature": {
      "high": 5718,
      "medium": 3690,
      "low": 1672
    },
    "fall": {
      "high": 7500,
      "medium": 4635,
      "low": 1952
    },
    "dry": {
      "high": 7500,
      "medium": 4635,
      "low": 1952
    }
  },
  "tests": "Actual repository validator functions evaluated: 75 base, 150 developmental, 0 profile errors, 0 warnings. Visual review pending.",
  "stageLabels": {
    "leafy": "Peltate foliage",
    "young": "Opening umbels",
    "mature": "White umbels",
    "fall": "Fruiting umbels",
    "dry": "Dry stress"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "More radial rhizome-linked ramets, upright petioles and tiny separate umbels; leaves centrally attached.",
  "growthProfile": {
    "scientific": "Hydrocotyle umbellata",
    "habit": "Low rhizomatous semi-aquatic perennial, peltate leaves on upright petioles",
    "reference": {
      "height": [
        0.25,
        0.83
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 1.5,
      "initialHeight": 0.18,
      "initialSpread": 0.3,
      "heightYears": 1,
      "spreadYears": 2
    },
    "sources": [
      [
        "Wildflower Center herbarium",
        "https://www.wildflower.org/herbaria/show.php?id=957"
      ],
      [
        "UT Austin Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Hydrocotyle%20umbellata.html"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/hydrocotyle-umbellata/"
      ]
    ],
    "note": "NC State 3–10 inches; UT flora up to 25 cm and round blades 13–63 mm. Rhizomes root at nodes; nominate bounded individual peltate leaf overlay in moist sites, illustrative additional capacity 0/.35/.75/.95/1/1, not measured. No flat sheet or off-footprint recruitment. Dry leaves illustrate stress, not overwinter survival. Existing palette height/spread retained. Stock and timing are editable estimates, not measured annual rates. Existing nativity decisions unchanged."
  }
};
