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
for(let i=0;i<count(3+3*D,2);i++){let a=i*2.399+rnd()*.3,o=mul(dir(a),(.025+.18*age)*Math.sqrt(rnd())),h=.48+.27*rnd(),e=add(o,add(mul(dir(a),.035+.07*rnd()),[0,h,0]));tube(o,e,.004,.002,stem,4);let n=count(5+D,3);for(let j=0;j<n;j++){let p=mix(o,e,(j+1)/(n+1)),z=a+j*Math.PI/2;for(let side of [0,Math.PI])if(!dry)leaf(p,z+side,.075*(1-.42*j/n)+rnd()*.018,.022*(1-.45*j/n),.032,green,'scallop',.015);if(j===Math.floor(n*.55)&&i%3===0){let q=add(p,add(mul(dir(z),.07),[0,.12,0]));tube(p,q,.0023,.0012,stem,4);if(!dry)leaf(q,z,.045,.014,.025,green,'scallop')}}
if(stage==='leafy')continue;for(let j=0;j<6;j++)leaf(e,j*TAU/6,.026,.009,-.01,dry?[.43,.32,.18]:[.38,.39,.21],'ellipse');bulb(e,.017,dry||fall?[.39,.29,.16]:[.42,.40,.34]);for(let k=0;k<6+8*D;k++){let z=k*2.399,r=.006+.012*rnd(),p=add(e,add(mul(dir(z),r),[0,.006+.016*rnd(),0]));if(flower){let q=add(p,add(mul(dir(z),.016+.008*rnd()),[0,.018+.012*rnd(),0]));tube(p,q,.0017,.0024,[.67,.47,.76],4);leaf(q,z,.009,.0028,.004,[.75,.57,.82],'ellipse');leaf(q,z,.009,.0024,-.004,[.72,.50,.79],'ellipse')}else tube(p,add(p,add(mul(dir(z),.005),[0,.014,0])),.0018,.001,[.47,.34,.18],3)}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}


export const metadata={
  "id": "tz-monarda-fistulosa",
  "scientific": "Monarda fistulosa",
  "common": "Wild Bergamot",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MOFI",
  "morphology": "https://plants.ces.ncsu.edu/plants/monarda-fistulosa/",
  "notes": "NC State gives 2–4 ft height; SDSU documents rhizomatous perennial and square stems. Opposite serrate foliage and lavender tubular florets radiate from bracted heads. Nominate bounded upright shoot fill for compatible meadow beds, illustrative capacity 0/.15/.45/.75/1/1; site-dependent, not observed rate. Persistent dry heads, not seed recruitment simulation. Original stylized geometry; tiny reproductive structures enlarged for legibility. Visual review pending. Geometry cost optimized by reducing selected twig, leaf, shoot or floral repetition; actual silhouette density needs browser comparison.",
  "triangleCounts": {
    "leafy": {
      "high": 12672,
      "medium": 6288,
      "low": 2432
    },
    "young": {
      "high": 66408,
      "medium": 29580,
      "low": 9692
    },
    "mature": {
      "high": 66408,
      "medium": 29580,
      "low": 9692
    },
    "fall": {
      "high": 19608,
      "medium": 10176,
      "low": 4148
    },
    "dry": {
      "high": 7064,
      "medium": 3984,
      "low": 1780
    }
  },
  "tests": "Actual repository validator functions rerun after LOD optimization: 75 base, 150 developmental; profile errors 0; warnings 0. Visual review pending.",
  "stageLabels": {
    "leafy": "Opposite foliage",
    "young": "Emerging heads",
    "mature": "Lavender flowers",
    "fall": "Ripening heads",
    "dry": "Dry seedheads"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases basal rhizome-derived stems, opposite leaf nodes, occasional lateral stems and terminal heads.",
  "growthProfile": {
    "scientific": "Monarda fistulosa",
    "habit": "Rhizomatous perennial with upright square stems and lavender terminal heads",
    "reference": {
      "height": [
        2,
        4
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 2,
      "initialHeight": 0.45,
      "initialSpread": 0.45,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/monarda-fistulosa/"
      ],
      [
        "South Dakota State University",
        "https://openprairie.sdstate.edu/nativeplant/20/"
      ]
    ],
    "note": "NC State gives 2–4 ft height; SDSU documents rhizomatous perennial and square stems. Opposite serrate foliage and lavender tubular florets radiate from bracted heads. Nominate bounded upright shoot fill for compatible meadow beds, illustrative capacity 0/.15/.45/.75/1/1; site-dependent, not observed rate. Persistent dry heads, not seed recruitment simulation. Existing palette height/spread retained. Stock and timing are editable estimates, not measured annual rates. Existing nativity decisions unchanged."
  }
};
