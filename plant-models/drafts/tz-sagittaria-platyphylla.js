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
for(let i=0;i<count(2+D*2,1);i++){let a=i*2.399+rnd()*.5,o=mul(dir(a),(.04+.19*age)*Math.sqrt(rnd()));for(let j=0;j<count(5+D,3);j++){let z=j*2.399+a,hh=.20+.31*rnd(),p=add(o,add(mul(dir(z),.045+.10*rnd()),[0,hh,0]));tube(o,p,.004,.0028,stem);leaf(p,z,.115+.12*rnd(),.027+.018*rnd(),.09+.045*rnd(),green,'ellipse',.025)}
if(stage==='leafy')continue;let h=.57+.18*rnd(),q=add(o,[.02,h,.018]);tube(o,q,.004,.002,stem);let wh=count(5,3);for(let k=0;k<wh;k++){let p=mix(o,q,.60+.37*k/(wh-1));for(let j=0;j<3;j++){let z=a+j*TAU/3+k*.45,t=add(p,add(mul(dir(z),.024+.02*rnd()),[0,.009,0]));tube(p,t,.0018,.0012,stem);if(flower){for(let l=0;l<3;l++)petal(t,z+l*TAU/3,.017,.008,[.95,.93,.89]);bulb(t,.004,k<2?[.38,.55,.19]:[.92,.73,.22])}else bulb(t,.010,fall?[.42,.51,.21]:[.37,.30,.17])}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-sagittaria-platyphylla",
  "scientific": "Sagittaria platyphylla",
  "common": "Delta Arrowhead",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SAPL",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pages/Sagittaria%20platyphylla.html",
  "notes": "Emergent leaves are elliptic or ovate, not sagittate; flattened submerged petioles and corms are not rendered. Flowers in three-part whorls, lower female and upper male, later green aggregate fruits. Corms and stolons form clonal stands; recommend bounded upright emergent rosette overlay in shallow water only, illustrative capacity 0/.25/.65/.85/1/1, not observed annual rates. Dry mode retains sparse withered foliage for visibility, not a dormancy survival prediction. WFC assigned URL could not be opened.",
  "triangleCounts": {
    "leafy": {
      "high": 4864,
      "medium": 2436,
      "low": 960
    },
    "young": {
      "high": 31120,
      "medium": 17436,
      "low": 7832
    },
    "mature": {
      "high": 31120,
      "medium": 17436,
      "low": 7832
    },
    "fall": {
      "high": 8080,
      "medium": 4476,
      "low": 2072
    },
    "dry": {
      "high": 8080,
      "medium": 4476,
      "low": 2072
    }
  },
  "tests": "Actual repository validator functions evaluated with original defaults: 75 base, 150 development; profile errors 0; warnings 0; visual review pending.",
  "stageLabels": {
    "leafy": "Emergent leaves",
    "young": "Opening flowers",
    "mature": "White flower whorls",
    "fall": "Aggregate fruits",
    "dry": "Dry stress"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases separate basal rosettes, long petioles and flowering scapes within existing footprint; ramet count independent of season.",
  "growthProfile": {
    "scientific": "Sagittaria platyphylla",
    "habit": "Corm-bearing stoloniferous emergent aquatic perennial",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2,
      "initialHeight": 0.45,
      "initialSpread": 0.4,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "UT Austin Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Sagittaria%20platyphylla.html"
      ],
      [
        "NPSOT",
        "https://www.npsot.org/posts/native-plant/sagittaria-platyphylla/"
      ],
      [
        "Texas A&M AquaPlant",
        "https://aquaplant.tamu.edu/plant-identification/alphabetical-index/arrowhead/delta-arrowhead/"
      ]
    ],
    "note": "Source ranges as linked; stock, target envelope and growth durations are editable illustrative assumptions, not measured rates. Existing queue eligibility unchanged; BONAP county colors not independently checked."
  }
};
