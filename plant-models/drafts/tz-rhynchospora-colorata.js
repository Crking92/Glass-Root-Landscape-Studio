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
let shoots=count(8+4*D,2);for(let i=0;i<shoots;i++){let a=i*2.399+rnd()*.5,r=(.035+.15*age)*Math.sqrt(rnd()),o=mul(dir(a),r);for(let j=0;j<count(5,3);j++){let z=a+j*2.399+rnd()*.6;leaf(o,z,.10+.13*rnd(),.003+.002*rnd(),.27+.17*rnd(),green,'grass',.08)}
if(stage==='leafy'||i%2===1)continue;let h=.34+.21*rnd(),p=add(o,[.035*Math.cos(a),h,.035*Math.sin(a)]);tube(o,p,.0026,.0018,stem,3);let br=dry||fall?[.63,.51,.29]:[.91,.94,.84],num=5+Math.floor(rnd()*2);for(let j=0;j<num;j++){let z=a+j*TAU/num,len=.046+.046*rnd();leaf(p,z,len*.72,.005,-.009,br,'grass',.006);leaf(add(p,mul(dir(z),len*.58)),z,len*.42,.0026,-.005,dry?br:green,'grass',.005)}for(let j=0;j<5+D*2;j++){let z=j*2.399;bulb(add(p,add(mul(dir(z),.003+.003*rnd()),[0,.004+.003*rnd(),0])),.0035,fall||dry?[.42,.29,.13]:[.73,.73,.44])}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-rhynchospora-colorata",
  "scientific": "Rhynchospora colorata",
  "common": "Whitetop Sedge",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=RHCO7",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=RHCO7",
  "notes": "Narrow grasslike blades and triangular culms with small clustered spikelets; five to six long white bracts grading to green tips, not daisy petals. Slow rhizomatous spread in wet substrate supports a bounded upright-shoot overlay only; proposed illustrative extra fill 0/.12/.40/.70/.95/1 (installation/Y1/Y3/Y5/Y10/mature), conditional on wet soil, not observed annual rates. No automatic off-footprint recruitment. Dry stage is a stress depiction; semi-evergreen reported.",
  "triangleCounts": {
    "leafy": {
      "high": 6400,
      "medium": 3840,
      "low": 1920
    },
    "young": {
      "high": 15168,
      "medium": 8880,
      "low": 4488
    },
    "mature": {
      "high": 15168,
      "medium": 8880,
      "low": 4488
    },
    "fall": {
      "high": 15168,
      "medium": 8880,
      "low": 4488
    },
    "dry": {
      "high": 15168,
      "medium": 8880,
      "low": 4488
    }
  },
  "tests": "Actual repository validator functions evaluated with original defaults: 75 base, 150 development; profile errors 0; warnings 0; visual review pending.",
  "stageLabels": {
    "leafy": "Basal blades",
    "young": "Emerging star bracts",
    "mature": "White star bracts",
    "fall": "Ripening spikelets",
    "dry": "Dry stress"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Adds rhizome-derived leafy ramets and emergent culms, with greater radial spacing and leaf number; no separate colony layer.",
  "growthProfile": {
    "scientific": "Rhynchospora colorata",
    "habit": "Rhizomatous emergent perennial sedge",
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
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=RHCO7"
      ],
      [
        "NPSOT",
        "https://www.npsot.org/posts/native-plant/rhynchospora-colorata/"
      ]
    ],
    "note": "Source ranges as linked; stock, target envelope and growth durations are editable illustrative assumptions, not measured rates. Existing queue eligibility unchanged; BONAP county colors not independently checked."
  }
};
