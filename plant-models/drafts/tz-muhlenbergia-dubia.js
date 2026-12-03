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
let n=count(18+18*D,8);for(let i=0;i<n;i++){let a=i*2.399+rnd()*.5,o=mul(dir(a),(.028+.10*age)*Math.sqrt(rnd())),h=.22+.38*rnd(),r=.05+.17*rnd();leaf(o,a,r,.0014*(D===1?1.8:1),h,green,'grass',h*.18)}if(stage!=='leafy')for(let i=0;i<count(7+5*D,3);i++){let a=i*2.399+rnd()*.3,o=mul(dir(a),(.04+.095*age)*Math.sqrt(rnd())),h=.49+.40*rnd(),end=add(o,add(mul(dir(a),.025+.035*rnd()),[0,h,0]));tube(o,end,.0016,.0009,stem,3);leaf(mix(o,end,.26),a+.5,.08,.0018,.15,green,'grass',.06);let len=.12+.20*rnd(),col=fall||dry?[.62,.52,.34]:[.49,.57,.40];for(let k=0;k<8+5*D;k++){let t=(k+.5)/(8+5*D),p=add(end,[0,len*(t-1),0]),z=a+k*2.399,reach=(.003+.008*Math.sin(Math.PI*t)),q=add(p,add(mul(dir(z),reach),[0,.014,0]));tube(p,q,.0007,.0004,col,3);for(let j=0;j<2+D;j++){let c=mix(p,q,(j+.6)/(2+D));tube(c,add(c,add(mul(dir(z+.6),.002),[0,.0045,0])),.0009,.0004,col,3)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-muhlenbergia-dubia",
  "scientific": "Muhlenbergia dubia",
  "common": "Pine Muhly",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MUDU",
  "morphology": "https://openherbarium.org/portal/taxa/index.php?clid=0&taxauthid=1&tid=630304",
  "notes": "FNA culms 30–100 cm, blades 10–60 cm x 1–2 mm, contracted panicles 10–40 cm x .6–2.4 cm; not rhizomatous. Austin 1–3 ft H/W, identifies native to Texas outside Edwards Plateau/Blackland Prairie; preserve existing eligibility, flag county-range verification to coordinator (BONAP colors not checked). No spreading colony overlay. Dry stage tan stress, not mandatory annual dieback. Original stylized geometry; tiny reproductive structures enlarged for legibility. Visual review pending.",
  "triangleCounts": {
    "leafy": {
      "high": 4608,
      "medium": 2592,
      "low": 1152
    },
    "young": {
      "high": 24364,
      "medium": 12690,
      "low": 5352
    },
    "mature": {
      "high": 24364,
      "medium": 12690,
      "low": 5352
    },
    "fall": {
      "high": 24364,
      "medium": 12690,
      "low": 5352
    },
    "dry": {
      "high": 24364,
      "medium": 12690,
      "low": 5352
    }
  },
  "tests": "Actual repository validator functions evaluated: 75 base, 150 developmental, 0 profile errors, 0 warnings. Visual review pending.",
  "stageLabels": {
    "leafy": "Upright tuft",
    "young": "Emerging panicles",
    "mature": "Gray-green panicles",
    "fall": "Tan seedheads",
    "dry": "Dry tuft"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases number of basal tillers and separate erect culms with short contracted panicle branches, not uniform scaling.",
  "growthProfile": {
    "scientific": "Muhlenbergia dubia",
    "habit": "Dense tufted nonrhizomatous perennial with erect narrow panicles",
    "reference": {
      "height": [
        0.98,
        3.28
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2,
      "initialHeight": 0.55,
      "initialSpread": 0.45,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "FNA treatment via Open Herbarium",
        "https://openherbarium.org/portal/taxa/index.php?clid=0&taxauthid=1&tid=630304"
      ],
      [
        "City of Austin plant guide",
        "https://www.austintexas.gov/watershed-protection/plant-guide/muhly-pine"
      ]
    ],
    "note": "FNA culms 30–100 cm, blades 10–60 cm x 1–2 mm, contracted panicles 10–40 cm x .6–2.4 cm; not rhizomatous. Austin 1–3 ft H/W, identifies native to Texas outside Edwards Plateau/Blackland Prairie; preserve existing eligibility, flag county-range verification to coordinator (BONAP colors not checked). No spreading colony overlay. Dry stage tan stress, not mandatory annual dieback. Existing palette height/spread retained. Stock and timing are editable estimates, not measured annual rates. Existing nativity decisions unchanged."
  }
};
