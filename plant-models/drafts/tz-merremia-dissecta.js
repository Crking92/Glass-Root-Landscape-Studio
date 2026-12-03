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
let stems=count(4+2*D,2),nodes=count(10+3*D,5);for(let i=0;i<stems;i++){let a=i*2.399+rnd()*.35,h=1.6+.88*rnd(),r=.4+.35*rnd(),at=t=>add(mul(dir(a),r*t*t),[.085*Math.sin(t*TAU*2.4+a)*t,h*t,.085*Math.cos(t*TAU*2.4+a)*t]),prev=at(0);for(let j=1;j<=nodes;j++){let t=j/nodes,p=at(t),z=a+j*2.399;tube(prev,p,.004,.0019,[.34,.35,.17],4);prev=p;let q=add(p,mul(dir(z),.045));tube(p,q,.0017,.001,stem,3);if(!dry)lobed(q,z,.052+.018*rnd(),green);if(j%3===0&&j>2){let e=add(p,add(mul(dir(z+.6),.14+.11*rnd()),[0,.085,0]));tube(p,e,.002,.001,stem,4);if(!dry)lobed(e,z+.7,.048,green);if(flower){let o=add(e,[.015,.025,.01]);tube(e,o,.0014,.001,stem,3);funnel(o,z,.027,[.96,.93,.87],[.42,.095,.18])}else if(fall||dry){bulb(e,.010,[.40,.26,.13]);for(let k=0;k<5;k++)leaf(e,k*TAU/5,.024,.009,.004,[.56,.36,.16],'ellipse',.005)}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-merremia-dissecta",
  "scientific": "Merremia dissecta",
  "common": "Alamo Vine",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MEDI2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=MEDI2",
  "notes": "NPSOT height 10–12 ft, listed spread .25–.5 ft not supported canopy width; preserve 9 x 6 ft design. White funnel with burgundy throat; seven deep palmately divided simple leaf lobes; enlarged brown persistent fruiting calyx. NPSOT reports rhizomes and self-seeding, recommend only future support-constrained vine fill, never generic ground mat. No off-footprint recruitment. Original procedural geometry; small floral details stylized. Visual review pending.",
  "triangleCounts": {
    "leafy": {
      "high": 10140,
      "medium": 6816,
      "low": 4140
    },
    "young": {
      "high": 17700,
      "medium": 10896,
      "low": 6012
    },
    "mature": {
      "high": 17700,
      "medium": 10896,
      "low": 6012
    },
    "fall": {
      "high": 30180,
      "medium": 16896,
      "low": 8220
    },
    "dry": {
      "high": 23180,
      "medium": 12192,
      "low": 5364
    }
  },
  "tests": "Actual repository validator functions evaluated: 75 base, 150 developmental, 0 profile errors, 0 warnings. Visual review pending.",
  "stageLabels": {
    "leafy": "Divided leaves",
    "young": "Opening funnels",
    "mature": "White burgundy-throated flowers",
    "fall": "Woodrose capsules",
    "dry": "Dormant vine"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Adds twining stems, more lateral shoots and foliage nodes, and reproductive peduncles within supported envelope.",
  "growthProfile": {
    "scientific": "Merremia dissecta",
    "habit": "Vigorous perennial twining vine with deeply palmately divided leaves",
    "reference": {
      "height": [
        10,
        12
      ],
      "spread": [
        0.25,
        0.5
      ],
      "foliage": null
    },
    "design": {
      "height": 9,
      "spread": 6,
      "initialHeight": 1,
      "initialSpread": 0.65,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=MEDI2"
      ],
      [
        "Wildflower Center herbarium",
        "https://www.wildflower.org/herbaria/show.php?id=153"
      ],
      [
        "NPSOT",
        "https://www.npsot.org/posts/native-plant/merremia-dissecta/"
      ],
      [
        "University of Florida IFAS",
        "https://plant-directory.ifas.ufl.edu/plant-directory/merremia-dissecta/"
      ]
    ],
    "note": "NPSOT height 10–12 ft, listed spread .25–.5 ft not supported canopy width; preserve 9 x 6 ft design. White funnel with burgundy throat; seven deep palmately divided simple leaf lobes; enlarged brown persistent fruiting calyx. NPSOT reports rhizomes and self-seeding, recommend only future support-constrained vine fill, never generic ground mat. No off-footprint recruitment. Existing palette height/spread retained. Stock and timing editable estimates, not measured rates. Existing nativity decisions unchanged."
  }
};
