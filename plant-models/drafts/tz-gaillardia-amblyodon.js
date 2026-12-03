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
let n=count(4+2*D,2);for(let i=0;i<n;i++){let a=i*2.399+rnd()*.5,o=mul(dir(a),.025+.03*rnd()),h=.30+.22*rnd(),e=add(o,add(mul(dir(a),.11+.08*rnd()),[0,h,0]));tube(o,e,.004,.0017,stem,4);let nodes=count(5+D,3);for(let j=0;j<nodes;j++){let t=(j+.4)/(nodes+1),p=mix(o,e,t),z=a+j*2.399;if(!dry)leaf(p,z,(.07+.025*rnd())*(1-.5*t),.018*(1-.35*t),.022,green,'scallop',.013);if(j>1&&j%2===0){let q=add(p,add(mul(dir(z),.075+.06*rnd()),[0,.10+.06*rnd(),0]));tube(p,q,.0025,.0012,stem,4);if(!dry)leaf(mix(p,q,.35),z+.8,.041,.010,.017,green,'scallop');if(stage!=='leafy'&&j>nodes*.5)head(q,z,.022+.005*rnd(),[.52+.10*rnd(),.055,.10],[.39,.13,.10])}}if(stage!=='leafy')head(e,a,.025+.006*rnd(),[.54+.12*rnd(),.045,.085],[.45,.15,.12])}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-gaillardia-amblyodon",
  "scientific": "Gaillardia amblyodon",
  "common": "Maroon Blanket Flower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GAAM",
  "morphology": "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250066783",
  "notes": "Texas Wildbuds 12–20 in tall; existing 2 ft target retained. FNA indexed treatment gives 8–12 predominantly red-purple rays; full FNA page inaccessible. FNA notes possible species-rank uncertainty relative to G. pulchella; preserve exact palette ID and taxon. Annual seed renewal, not multiyear survival; no colony overlay. Three-toothed rays and disk florets stylized, no yellow tips on typical modeled form. Original procedural geometry, no copied imagery. Visual review pending.",
  "triangleCounts": {
    "leafy": {
      "high": 7360,
      "medium": 4096,
      "low": 1680
    },
    "young": {
      "high": 34962,
      "medium": 28774,
      "low": 10136
    },
    "mature": {
      "high": 34962,
      "medium": 28774,
      "low": 10136
    },
    "fall": {
      "high": 26416,
      "medium": 21424,
      "low": 7552
    },
    "dry": {
      "high": 19504,
      "medium": 17872,
      "low": 5952
    }
  },
  "tests": "Actual repository evaluator: 75 base, 150 development, profile errors 0, shared profile and exact identity/design true, warnings 0. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Basal and stem leaves",
    "young": "Opening maroon rays",
    "mature": "Maroon flower heads",
    "fall": "Bristly seedheads",
    "dry": "Dry annual stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "More basal and lateral stems, alternate clasping leaves and terminal heads through development; annual growth within a season.",
  "growthProfile": {
    "scientific": "Gaillardia amblyodon",
    "habit": "Bushy branching annual with mostly uniform maroon ray florets",
    "reference": {
      "height": [
        1,
        1.67
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1.5,
      "initialHeight": 0.25,
      "initialSpread": 0.25,
      "heightYears": 0.5,
      "spreadYears": 0.5
    },
    "sources": [
      [
        "Flora of North America indexed treatment",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250066783"
      ],
      [
        "Texas Wildbuds field description",
        "https://www.texaswildbuds.com/gaillardia-amblyodon.html"
      ]
    ],
    "note": "Texas Wildbuds 12–20 in tall; existing 2 ft target retained. FNA indexed treatment gives 8–12 predominantly red-purple rays; full FNA page inaccessible. FNA notes possible species-rank uncertainty relative to G. pulchella; preserve exact palette ID and taxon. Annual seed renewal, not multiyear survival; no colony overlay. Three-toothed rays and disk florets stylized, no yellow tips on typical modeled form. Existing design envelope retained; timing and stock estimates, not field measurements. BONAP county colors not independently checked; existing eligibility unchanged."
  }
};
