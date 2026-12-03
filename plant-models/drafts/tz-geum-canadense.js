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

function ray(p,z,len,w,col,drop){let u=dir(z),v=dir(z+Math.PI/2),a=add(p,mul(u,len*.38)),b=add(p,add(mul(u,len*.82),[0,-drop*.75,0])),c=add(p,add(mul(u,len),[0,-drop,0])),l=add(b,mul(v,w)),r=add(b,mul(v,-w)),x=add(c,mul(v,w*.72)),y=add(c,mul(v,-w*.72)),notch=add(b,[0,-drop*.13,0]);for(let [j,k,m] of [[p,l,a],[p,a,r],[a,l,x],[a,x,notch],[a,notch,c],[a,c,y],[a,y,r]]){tri(j,m,k,col);tri(j,k,m,mul(col,.85))}}
function dome(p,r,h,col,n=8+4*D){let top=add(p,[0,h,0]),last=[];for(let k=0;k<3;k++){let t=k/3,rad=r*Math.sqrt(1-t*t),row=Array.from({length:n},(_,j)=>add(p,add(mul(dir(j*TAU/n),rad),[0,h*t,0])));if(k)for(let j=0;j<n;j++)quad(last[j],row[j],row[(j+1)%n],last[(j+1)%n],mul(col,.90+.12*rnd()));last=row}for(let j=0;j<n;j++)tri(last[j],top,last[(j+1)%n],col)}
function head(p,z,r,col,disc){let n=8+Math.floor(rnd()*5);for(let j=0;j<n;j++){let a=z+j*TAU/n;leaf(p,a+.22,r*.64,r*.10,-r*.20,green,'grass',r*.12);if(flower)ray(add(p,mul(dir(a),r*.31)),a,r*.91,r*.22,col,r*.20)}dome(p,r*.38,r*.28,flower?disc:[.44,.31,.17]);for(let k=0;k<12+8*D;k++){let a=k*2.399,t=Math.sqrt((k+.4)/(12+8*D)),o=add(p,add(mul(dir(a),r*.35*t),[0,r*.28*Math.sqrt(1-t*t),0]));if(flower)bulb(o,r*.052,disc);else tube(o,add(o,add(mul(dir(a),r*.05),[0,r*.12,0])),r*.027,r*.012,[.58,.44,.24],3)}}
function compound(p,z,len,col){let q=add(p,add(mul(dir(z),len*.48),[0,.035,0]));tube(p,q,.0015,.001,stem,3);leaf(q,z,len*.58,len*.23,.026,col,'scallop',.01);for(let side of [-1,1])leaf(mix(p,q,.76),z+side*1.4,len*.42,len*.17,.017,col,'scallop',.008)}
function bloom(p,z){for(let j=0;j<5;j++)leaf(p,z+j*TAU/5+.4,.009,.003,-.003,green,'grass');if(flower){for(let j=0;j<5;j++)leaf(p,z+j*TAU/5,.009,.004,.001,[.95,.94,.88],'ellipse');bulb(add(p,[0,.002,0]),.0037,[.46,.55,.21]);for(let k=0;k<8+3*D;k++){let a=k*2.399,q=add(p,mul(dir(a),.004));tube(q,add(q,[0,.0028,0]),.0004,.0005,[.88,.78,.39],3)}}else{bulb(p,.007,fall?[.45,.39,.19]:[.33,.25,.13]);for(let k=0;k<10+7*D;k++){let a=k*2.399,t=(k+.5)/(10+7*D),u=unit([Math.cos(a)*Math.sqrt(1-t*t),t,Math.sin(a)*Math.sqrt(1-t*t)]),q=add(p,mul(u,.007)),e=add(q,mul(u,.005));tube(q,e,.00065,.00035,[.55,.43,.24],3);tube(e,add(e,add(mul(dir(a+1.57),.0018),[0,-.0015,0])),.00035,.00018,[.55,.43,.24],3)}}}
let basal=count(8+3*D,3);for(let j=0;j<basal;j++){let z=j*2.399+rnd()*.35;if(!dry||j%3===0)compound([0,.006,0],z,.085+.065*rnd(),green)}
for(let i=0;i<count(3+D,1);i++){let a=i*2.399+rnd()*.4,o=mul(dir(a),.018+.018*rnd()),h=.28+.20*rnd(),e=add(o,add(mul(dir(a),.045+.06*rnd()),[0,h,0]));tube(o,e,.003,.0014,stem,4);let n=count(5,2);for(let j=0;j<n;j++){let t=(j+1)/(n+1),p=mix(o,e,t),z=a+j*2.399;if(!dry){if(t<.5)compound(p,z,.06,green);else leaf(p,z,.043*(1-.35*t),.012,.017,green,'scallop')}if(j>=n-2){let q=add(p,add(mul(dir(z),.045+.025*rnd()),[0,.045+.03*rnd(),0]));tube(p,q,.0017,.001,stem,3);if(stage!=='leafy')bloom(q,z)}}if(stage!=='leafy')bloom(e,a)}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-geum-canadense",
  "scientific": "Geum canadense",
  "common": "White Avens",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GECA7",
  "morphology": "https://plants.ces.ncsu.edu/plants/geum-canadense/",
  "notes": "NC State height 1.5–2.5 ft spread 1–3 ft, semi-evergreen versus existing deciduous flag; dry stage retains limited basal foliage. Basal leaves mostly trifoliate, terminal leaflet larger, upper leaves simple, 5 white petals and pointed green sepals, hooked fruit styles. NC State explicitly says not dense mat; seed dispersal via hooked achenes. No automatic colony overlay; separate sparse seed recruitment would require meadow/woodland system. Original procedural geometry, no copied imagery. Visual review pending.",
  "triangleCounts": {
    "leafy": {
      "high": 7014,
      "medium": 4420,
      "low": 2402
    },
    "young": {
      "high": 20622,
      "medium": 13060,
      "low": 7154
    },
    "mature": {
      "high": 20622,
      "medium": 13060,
      "low": 7154
    },
    "fall": {
      "high": 19722,
      "medium": 12520,
      "low": 6890
    },
    "dry": {
      "high": 14016,
      "medium": 8950,
      "low": 4976
    }
  },
  "tests": "Actual repository evaluator: 75 base, 150 development, profile errors 0, shared profile and exact identity/design true, warnings 0. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Basal trifoliate foliage",
    "young": "Opening white flowers",
    "mature": "White flowers",
    "fall": "Hooked fruit heads",
    "dry": "Dry stems with basal foliage"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases crown leaves, flowering stems, alternate nodes and branched peduncles. Seed recruitment not simulated.",
  "growthProfile": {
    "scientific": "Geum canadense",
    "habit": "Low basal rosette and loose upright branching perennial",
    "reference": {
      "height": [
        1.5,
        2.5
      ],
      "spread": [
        1,
        3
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
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/geum-canadense/"
      ],
      [
        "World Flora Online",
        "https://www.worldfloraonline.org/taxon/wfo-0001012938"
      ],
      [
        "Missouri Department of Conservation",
        "https://mdc.mo.gov/discover-nature/field-guide/white-avens-red-root"
      ]
    ],
    "note": "NC State height 1.5–2.5 ft spread 1–3 ft, semi-evergreen versus existing deciduous flag; dry stage retains limited basal foliage. Basal leaves mostly trifoliate, terminal leaflet larger, upper leaves simple, 5 white petals and pointed green sepals, hooked fruit styles. NC State explicitly says not dense mat; seed dispersal via hooked achenes. No automatic colony overlay; separate sparse seed recruitment would require meadow/woodland system. Existing design envelope retained; timing and stock estimates, not field measurements. BONAP county colors not independently checked; existing eligibility unchanged."
  }
};
