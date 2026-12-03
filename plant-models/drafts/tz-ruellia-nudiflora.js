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
for(let i=0;i<count(4+D*2,2);i++){let a=i*2.399+rnd()*.3,o=mul(dir(a),.035*Math.sqrt(rnd())),h=.31+.19*rnd(),end=add(o,add(mul(dir(a),.11+.08*rnd()),[0,h,0]));tube(o,end,.004,.0018,stem);let nodes=count(7,3);for(let j=0;j<nodes;j++){let t=(j+1)/(nodes+1),p=mix(o,end,t),z=a+j*Math.PI/2;for(let sign of [0,Math.PI])if(!dry||j===0)leaf(p,z+sign,(.06+.05*rnd())*(1-.48*t),.017*(1-.40*t),.035,green,'scallop',.02)}
for(let j=0;j<count(3,1);j++){let p=mix(o,end,.68+j*.12),z=a+j*2.399,t=add(p,add(mul(dir(z),.045),[0,.035,0]));tube(p,t,.002,.0012,stem);if(flower){let tip=add(t,add(mul(dir(z),.019),[0,.025,0]));tube(t,tip,.004,.009,[.47,.24,.69],5);for(let k=0;k<5;k++)petal(tip,z+k*TAU/5,.018,.010,[.55+.08*rnd(),.29,.76]);bulb(tip,.003,[.35,.16,.52])}else if(stage!=='leafy')tube(t,add(t,[0,.025,0]),.0034,.0012,[.47,.32,.18],4)}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-ruellia-nudiflora",
  "scientific": "Ruellia nudiflora",
  "common": "Violet Ruellia",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=RUNU",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=RUNU",
  "notes": "Opposite gray-green leaves with wavy edges; purple flared five-lobed trumpet flowers near shoot tips, narrow capsule approximations in fall. No verified clonal mechanism; no overlay recommendation. Spread and timing are design estimates; self-seeding does not imply a continuous mat.",
  "triangleCounts": {
    "leafy": {
      "high": 9440,
      "medium": 5696,
      "low": 2880
    },
    "young": {
      "high": 19760,
      "medium": 11984,
      "low": 6120
    },
    "mature": {
      "high": 19760,
      "medium": 11984,
      "low": 6120
    },
    "fall": {
      "high": 9680,
      "medium": 5888,
      "low": 3024
    },
    "dry": {
      "high": 2000,
      "medium": 1280,
      "low": 720
    }
  },
  "tests": "Actual repository validator functions evaluated with original defaults: 75 base, 150 development; profile errors 0; warnings 0; visual review pending.",
  "stageLabels": {
    "leafy": "Opposite leaves",
    "young": "Early flowers",
    "mature": "Purple trumpets",
    "fall": "Capsules",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Adds separate basal stems and short lateral branches, increases opposite leaf node and flower count.",
  "growthProfile": {
    "scientific": "Ruellia nudiflora",
    "habit": "Erect sparsely branched herbaceous perennial",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": null,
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
        "https://www.wildflower.org/plants/result.php?id_plant=RUNU"
      ]
    ],
    "note": "Source ranges as linked; stock, target envelope and growth durations are editable illustrative assumptions, not measured rates. Existing queue eligibility unchanged; BONAP county colors not independently checked."
  }
};
