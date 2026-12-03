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

function heart(p,z,l,w,col){let u=dir(z),v=dir(z+Math.PI/2),mid=add(p,add(mul(u,l*.36),[0,l*.08,0])),tip=add(p,add(mul(u,l),[0,.015,0]));let pts=[p,add(p,mul(u,-l*.15)),add(p,add(mul(u,l*.08),mul(v,w*.72))),add(p,add(mul(u,l*.34),mul(v,w))),add(p,add(mul(u,l*.65),mul(v,w*.65))),tip,add(p,add(mul(u,l*.65),mul(v,-w*.65))),add(p,add(mul(u,l*.34),mul(v,-w))),add(p,add(mul(u,l*.08),mul(v,-w*.72))),add(p,mul(u,-l*.15))];for(let j=0;j<pts.length-1;j++){tri(mid,pts[j+1],pts[j],col);tri(mid,pts[j],pts[j+1],mul(col,.84))}}
function lobed(p,z,l,col){let n=7,pts=[];for(let i=0;i<2*n;i++){let a=z+i*Math.PI/n,rr=i%2?l*.27:l*(.70+.30*Math.cos(a-z));pts.push(add(p,add(mul(dir(a),rr),[0,.015*Math.cos(a-z),0])))}let c=add(p,[0,.008,0]);for(let i=0;i<pts.length;i++){tri(c,pts[(i+1)%pts.length],pts[i],col);tri(c,pts[i],pts[(i+1)%pts.length],mul(col,.84))}}
function funnel(p,z,r,col,throat){let u=dir(z),v=dir(z+Math.PI/2),ax=unit(add(mul(u,.75),[0,.66,0])),up=unit(cross(v,ax)),q=add(p,mul(ax,r*.85)),n=8+4*D;let ring=(o,b,i)=>add(o,add(mul(v,b*Math.cos(i*TAU/n)),mul(up,b*Math.sin(i*TAU/n))));for(let i=0;i<n;i++){let a=ring(p,r*.11,i),b=ring(p,r*.11,i+1),c=ring(q,r*.34,i),d=ring(q,r*.34,i+1),e=ring(add(q,mul(ax,r*.20)),r,i),f=ring(add(q,mul(ax,r*.20)),r,i+1);quad(a,b,d,c,throat);quad(c,d,f,e,col);quad(e,f,d,c,mul(col,.87))}}
function star(p,z,r){let col=[.50,.65,.31],vein=[.25,.43,.17];for(let i=0;i<5;i++){let a=z+i*TAU/5,u=dir(a),v=dir(a+Math.PI/2),q=add(p,mul(u,r)),m=add(p,mul(u,r*.55)),l=add(m,mul(v,r*.30)),b=add(m,mul(v,-r*.30));tri(p,l,q,col);tri(p,q,b,col);tri(p,q,l,mul(col,.82));tri(p,b,q,mul(col,.82));if(D>1){let c=add(m,[0,.0005,0]);tube(add(p,[0,.0006,0]),add(q,[0,.0006,0]),.00035,.00022,vein,3);tube(c,add(l,[0,.0006,0]),.00025,.00018,vein,3);tube(c,add(b,[0,.0006,0]),.00025,.00018,vein,3)}}bulb(add(p,[0,.0015,0]),r*.17,[.93,.92,.79])}
for(let i=0;i<count(3,1);i++){let a=i*2.399+rnd()*.4,o=mul(dir(a),i===0?0:.10+.045*rnd()),n=count(8+4*D,5);for(let j=0;j<n;j++){let z=a+j*2.399,len=(.15+.16*rnd())*(i===0?1:.75),w=.013+.012*rnd(),h=.10+.075*rnd(),u=dir(z),v=dir(z+Math.PI/2),steps=5+2*D,last;let col=dry?[.48,.38,.24]:[.35,.49,.27];for(let k=0;k<=steps;k++){let t=k/steps,b=w*Math.sin(Math.PI*t)**.65,p=add(o,add(mul(u,len*t),[0,h*Math.sin(Math.PI*t*.85),0])),row=[add(p,mul(v,b)),add(p,[0,b*.32,0]),add(p,mul(v,-b))];if(last)for(let l=0;l<2;l++){quad(last[l],row[l],row[l+1],last[l+1],col);quad(last[l+1],row[l+1],row[l],last[l],mul(col,.83));if(!dry&&rnd()<.55){let c=add(mix(mix(last[l],last[l+1],.5),mix(row[l],row[l+1],.5),.5),[0,.001,0]),r=.002+.002*rnd();tri(add(c,mul(u,r)),add(c,mul(v,r*.7)),add(c,mul(u,-r)),[.39,.19,.20]);tri(add(c,mul(u,-r)),add(c,mul(v,-r*.7)),add(c,mul(u,r)),[.39,.19,.20])}}last=row}}
if(stage==='leafy'||dry||i!==0&&i%2===0)continue;let h=.86+.24*rnd(),p=add(o,[.025,h,.018]);tube(o,p,.006,.002,stem,5);for(let k=0;k<count(9,4);k++){let q=mix(o,p,.67+.32*k/9),z=k*2.399;let e=add(q,mul(dir(z),.016));tube(q,e,.002,.0015,stem,4);if(flower){let b=add(e,add(mul(dir(z),.015),[0,.012,0]));tube(e,b,.0026,.004,[.86,.79,.68],5);for(let j=0;j<6;j++)leaf(b,z+j*TAU/6,.009,.0027,.006,[.94,.86,.80],'ellipse');if(D>1)for(let j=0;j<3;j++)tube(b,add(b,add(mul(dir(j*TAU/3),.004),[0,.012,0])),.0006,.0005,[.78,.62,.31],3)}else bulb(e,.008,[.43,.31,.16])}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-manfreda-maculosa",
  "scientific": "Manfreda maculosa",
  "common": "False Aloe",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MAMA7",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=MAMA7",
  "notes": "Wildflower Center foliage 5–8 inches, Central Texas Gardener flower stalk up to 3–4 ft, NPSOT spread 4–6 ft (likely mature offset patch; not assumed individual rosette diameter). Existing 1.5 x 1.5 ft design retained; coordinator should consider separate flowering height and larger mature colony footprint, since Studio normalizes overall mesh height. Sources disagree on evergreen vs deciduous; dry stage reduced foliage represents stress. Offsets documented by WFC; nominate distinct rosette fill rather than sheet, illustrative 0/.08/.25/.50/.8/1, site dependent. No automatic recruitment. Original procedural geometry; small floral details stylized. Visual review pending.",
  "triangleCounts": {
    "leafy": {
      "high": 6204,
      "medium": 3998,
      "low": 2284
    },
    "young": {
      "high": 13780,
      "medium": 9846,
      "low": 6080
    },
    "mature": {
      "high": 13780,
      "medium": 9846,
      "low": 6080
    },
    "fall": {
      "high": 6616,
      "medium": 4374,
      "low": 2624
    },
    "dry": {
      "high": 4800,
      "medium": 3072,
      "low": 1728
    }
  },
  "tests": "Actual repository validator functions evaluated: 75 base, 150 developmental, 0 profile errors, 0 warnings. Visual review pending.",
  "stageLabels": {
    "leafy": "Spotted rosettes",
    "young": "Emerging flower stalk",
    "mature": "Cream-pink flowers",
    "fall": "Capsules",
    "dry": "Dormant stress"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases basal offset rosette count and spotted fleshy leaves, independent of flowering season. Tall stalk relative to foliage preserved in geometry.",
  "growthProfile": {
    "scientific": "Manfreda maculosa",
    "habit": "Low spotted succulent rosettes with tall slender flowering stalks",
    "reference": {
      "height": [
        3,
        4
      ],
      "spread": [
        4,
        6
      ],
      "foliage": [
        0.42,
        0.67
      ]
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.35,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=MAMA7"
      ],
      [
        "NPSOT",
        "https://www.npsot.org/posts/native-plant/manfreda-maculosa/"
      ],
      [
        "Central Texas Gardener",
        "https://www.centraltexasgardener.org/resource/native-perennials-barbara-wright-wrights-nursery/"
      ]
    ],
    "note": "Wildflower Center foliage 5–8 inches, Central Texas Gardener flower stalk up to 3–4 ft, NPSOT spread 4–6 ft (likely mature offset patch; not assumed individual rosette diameter). Existing 1.5 x 1.5 ft design retained; coordinator should consider separate flowering height and larger mature colony footprint, since Studio normalizes overall mesh height. Sources disagree on evergreen vs deciduous; dry stage reduced foliage represents stress. Offsets documented by WFC; nominate distinct rosette fill rather than sheet, illustrative 0/.08/.25/.50/.8/1, site dependent. No automatic recruitment. Existing palette height/spread retained. Stock and timing editable estimates, not measured rates. Existing nativity decisions unchanged."
  }
};
