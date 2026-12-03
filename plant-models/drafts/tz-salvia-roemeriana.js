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
for(let i=0;i<count(3+D*2,1);i++){let a=i*2.399+rnd()*.35,o=mul(dir(a),(.035+.08*age)*Math.sqrt(rnd()));for(let j=0;j<count(8,3);j++){let z=a+j*2.399,pet=add(o,add(mul(dir(z),.026+.022*rnd()),[0,.034+.03*rnd(),0]));tube(o,pet,.0017,.0012,stem);leaf(pet,z,.04+.025*rnd(),.023,.020,green,'scallop',.012)}
if(stage==='leafy')continue;let h=.28+.22*rnd(),e=add(o,add(mul(dir(a),.025),[0,h,0]));tube(o,e,.003,.0018,stem,4);for(let j=0;j<count(5,3);j++){let p=mix(o,e,.76+j*.055);for(let sign of [0,Math.PI]){let z=a+sign+j*Math.PI/2,t=add(p,mul(dir(z),.010));tube(p,t,.002,.0025,stem,4);if(flower){let q=add(t,add(mul(dir(z),.021),[0,.006,0]));tube(t,q,.0026,.004,[.75,.055,.07],5);petal(q,z,.010,.005,[.88,.07,.09]);leaf(q,z,.006,.004,.006,[.75,.05,.065])}else bulb(t,.004,[.39,.24,.15])}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-salvia-roemeriana",
  "scientific": "Salvia roemeriana",
  "common": "Cedar Sage",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SARO3",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=SARO3",
  "notes": "Round scalloped basal leaves, short terminal racemes and red bilabiate corollas. Retains low foliage in dry stage as illustrative semi-evergreen stress; hairs and nutlets simplified. Seed recruitment documented; no verified creeping mechanism or continuous colony overlay.",
  "triangleCounts": {
    "leafy": {
      "high": 5472,
      "medium": 3248,
      "low": 1600
    },
    "young": {
      "high": 18684,
      "medium": 11284,
      "low": 5740
    },
    "mature": {
      "high": 18684,
      "medium": 11284,
      "low": 5740
    },
    "fall": {
      "high": 7524,
      "medium": 4704,
      "low": 2540
    },
    "dry": {
      "high": 7524,
      "medium": 4704,
      "low": 2540
    }
  },
  "tests": "Actual repository validator functions evaluated with original defaults: 75 base, 150 development; profile errors 0; warnings 0; visual review pending.",
  "stageLabels": {
    "leafy": "Basal rosettes",
    "young": "Emerging racemes",
    "mature": "Crimson flowers",
    "fall": "Persistent calyces",
    "dry": "Dry stress"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Adds basal crown rosette leaves, independent upright flowering stems and nodes; distinct low foliage and tall flower layer.",
  "growthProfile": {
    "scientific": "Salvia roemeriana",
    "habit": "Low basal rosette perennial with upright flowering stalks",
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
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SARO3"
      ],
      [
        "NPSOT",
        "https://www.npsot.org/posts/native-plant/salvia-roemeriana/"
      ]
    ],
    "note": "Source ranges as linked; stock, target envelope and growth durations are editable illustrative assumptions, not measured rates. Existing queue eligibility unchanged; BONAP county colors not independently checked."
  }
};
