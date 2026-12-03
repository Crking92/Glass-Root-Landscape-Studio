// Original procedural asset, MIT. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const K="lacey",H=30*.3048,W=25*.3048;
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],a=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(n,m=1)=>Math.round(m+(n-m)*a),D={high:3,medium:2,low:1}[detail],TAU=2*Math.PI,dry=stage==='dry',fall=stage==='fall',spring=stage==='young',shrub=K==='sumac'||K==='acacia',female=(seed>>>0)%2===0;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),unit=a=>mul(a,1/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>add(a,mul(sub(b,a),t)),dir=t=>[Math.cos(t),0,Math.sin(t)];
function tri(p,q,r,col){let n=cross(sub(q,p),sub(r,p)),l=Math.hypot(...n);if(l<1e-12)return;for(let x of [p,q,r]){P.push(...x);N.push(...mul(n,1/l));C.push(...col)}}
function tube(p,q,r,t,col,k=3+D){let u=unit(sub(q,p)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v),ring=(p,r,i)=>add(p,add(mul(v,r*Math.cos(i*TAU/k)),mul(w,r*Math.sin(i*TAU/k))));for(let i=0;i<k;i++){let A=ring(p,r,i),B=ring(p,r,i+1),C=ring(q,t,i+1),E=ring(q,t,i);tri(A,B,E,col);tri(B,C,E,col)}}
function globe(p,r,col){let up=add(p,[0,r,0]),down=add(p,[0,-r,0]);for(let i=0;i<4+D;i++){let x=add(p,mul(dir(i*TAU/(4+D)),r)),y=add(p,mul(dir((i+1)*TAU/(4+D)),r));tri(up,x,y,col);tri(down,y,x,col)}}
const wood=K==='lacey'?[.42,.40,.36]:K==='shumard'?[.31,.29,.27]:K==='soap'?[.40,.37,.34]:[.39,.29,.22],twig=mul(wood,1.10);
function tone(){let c=fall?(K==='lacey'?[.69,.43,.27]:K==='shumard'?[.67,.19,.08]:K==='sumac'?[.69,.26,.12]:[.67,.61,.19]):spring?(K==='lacey'?[.62,.45,.30]:[.39,.57,.22]):K==='lacey'?[.25,.39,.32]:K==='shumard'?[.18,.37,.13]:K==='soap'?[.31,.48,.18]:[.23,.43,.18];return mul(c,.84+.26*rnd())}
function blade(p,z,len,w,shape,col){let u=dir(z),v=dir(z+Math.PI/2),tip=add(p,add(mul(u,len),[0,len*.15,0])),mid=add(mix(p,tip,.49),[0,w*.13,0]),n=shape==='deep'?8:shape==='shallow'?6:shape==='tooth'?6:3;for(let sign of [-1,1]){let prev=p;for(let i=1;i<=n;i++){let t=i/n,b=Math.sin(Math.PI*t)**.75;if(shape==='deep')b*=i%2?1:.28;if(shape==='shallow')b*=i%2?1:.77;if(shape==='tooth')b*=i%2?1:.64;let pt=i===n?tip:add(mix(p,tip,t),mul(v,sign*w*b));tri(prev,pt,mid,col);tri(pt,prev,mid,mul(col,.82));prev=pt}}}
function foliage(p,z){let col=tone(),scale=D===1?1.45:D===2?1.2:1;if(K==='lacey')blade(p,z,.082*scale,.034*scale,'shallow',col);else if(K==='shumard')blade(p,z,.145*scale,.066*scale,'deep',col);else if(K==='sumac'){let tip=add(p,mul(dir(z),.035));tube(p,tip,.0015,.0007,twig,3);for(let j of [-1,0,1])blade(tip,z+j*1.12,(j===0?.077:.06)*scale,.030*scale,'tooth',col)}
else if(K==='soap'){let end=add(p,mul(dir(z),.30*scale));tube(p,end,.0018,.0008,twig,3);for(let i=0;i<5;i++)for(let side of [-1,1])blade(mix(p,end,(i+.5)/5),z+side*.97,.083*scale,.017*scale,'smooth',col)}
else {let end=add(p,mul(dir(z),.085*scale));tube(p,end,.0009,.0005,twig,3);for(let i=0;i<2;i++)for(let side of [-1,1]){let o=mix(p,end,(i+.7)/2),az=z+side*.95,tip=add(o,mul(dir(az),.055*scale));tube(o,tip,.0007,.0004,twig,3);for(let j=0;j<4;j++)for(let k of [-1,1])blade(mix(o,tip,(j+.5)/4),az+k*1.1,.015*scale,.0045*scale,'smooth',col)}}}
function reproduction(p,z,j){if(spring&&j%3===0){if(K==='lacey'||K==='shumard'){let q=add(p,[.015,-.075,0]);tube(p,q,.0017,.001,[.57,.56,.25],3);for(let k=0;k<5;k++)globe(mix(p,q,(k+.5)/5),.0035,[.62,.59,.26])}else{let len=K==='soap'?.13:K==='acacia'?.047:.035,q=add(p,add(mul(dir(z),len*.4),[0,len,0]));tube(p,q,.0018,.001,twig,3);for(let k=0;k<6;k++){let t=(k+.6)/6,rr=K==='soap'?.022*(1-t):K==='acacia'?.007:.006;for(let l=0;l<3;l++)globe(add(mix(p,q,t),mul(dir(z+l*TAU/3),rr)),K==='soap'?.005:.0038,[.83,.78,.42])}}}
if((fall||dry&&K==='soap')&&j%4===0){if(K==='lacey'||K==='shumard'){let q=add(p,[0,-.018,0]);tube(p,q,.002,.001,twig,3);globe(q,K==='lacey'?.009:.013,[.48,.32,.14]);globe(add(q,[0,.006,0]),.008,[.45,.39,.24])}else if(K==='sumac'&&female||K==='soap'){for(let k=0;k<5;k++)globe(add(p,add(mul(dir(k*2.399),.012+.004*k),[0,-.009*k,0])),K==='soap'?.008:.0045,K==='soap'?[.83,.57,.13]:[.63,.12,.08])}else if(K==='acacia'){let o=p;for(let k=0;k<5;k++){let q=add(o,add(mul(dir(z+k*.20),.016),[0,-.007,0]));tube(o,q,.004,.002,[.48,.33,.19],4);globe(q,.006,[.49,.34,.18]);o=q}}}}
const stems=shrub?dc(K==='sumac'?9:6,2):K==='lacey'&&seed%3===0?dc(3,1):1;
for(let st=0;st<stems;st++){let az=st*2.399+rnd()*.5,o=mul(dir(az),shrub?W*(.04+.10*a)*Math.sqrt(rnd()):st*.025*W),top=H*(shrub?.70+.23*rnd():st===0?1:.73+.14*rnd()),lean=shrub?W*.23:W*.045,rootR=H*(shrub?.012:K==='lacey'?.024:.022)/(st===0?1:1.7),steps=dc(8,4);let trunk=[o];for(let i=1;i<=steps;i++){let t=i/steps,pt=add(o,add(mul(dir(az),lean*t*t),[0,top*t,0]));tube(trunk[i-1],pt,rootR*(1-.91*(i-1)/steps),rootR*(1-.91*t),wood);trunk.push(pt)}
if(!shrub)for(let i=0;i<5;i++){let z=i*TAU/5+az; tube(add(o,mul(dir(z),rootR*1.8)),add(o,[0,rootR*2.4,0]),rootR*.35,rootR*.7,wood)}
let branches=dc(shrub?6:K==='shumard'?16:13,3);for(let i=0;i<branches;i++){let t=(shrub?.13:.28)+(shrub?.70:.63)*(i+.4)/branches,z=az+i*2.399+rnd()*.35,p=add(o,add(mul(dir(az),lean*t*t),[0,top*t,0])),taper=Math.sin(Math.PI*(.13+.78*i/branches)),reach=W*(shrub?.22:K==='shumard'?.38:.40)*taper*(.82+.28*rnd());if(K==='shumard')reach*=1-.32*(1-a)*(i/branches);let lift=top*(shrub?.14:K==='lacey'?.12:K==='soap'?.14:.085),mid=add(p,add(mul(dir(z),reach*.52),[0,lift*.35,0])),q=add(p,add(mul(dir(z),reach),[0,lift,0]));tube(p,mid,rootR*.29*(1-.5*t),rootR*.15,wood);tube(mid,q,rootR*.15,rootR*.055,wood);
let branches2=dc(shrub?4:6,2);for(let j=0;j<branches2;j++){let b=mix(mid,q,(j+.25)/branches2),ang=z+(j%2?1:-1)*(.65+.65*rnd()),span=W*(shrub?.11:.12)*(.7+.5*rnd()),e=add(b,add(mul(dir(ang),span),[0,top*(.04+.045*rnd()),0]));tube(b,e,rootR*.047,rootR*.016,twig);let sprays=dc(2+D*2,2);for(let k=0;k<sprays;k++){let c=mix(b,e,(k+.5)/sprays),zz=ang+(k%2?1:-1)*(.9+rnd()*.6),tip=add(c,add(mul(dir(zz),W*(shrub?.055:.06)*(.7+.5*rnd())),[0,top*.035*(.3+rnd()),0]));tube(c,tip,rootR*.014,rootR*.004,twig,3);if(K==='acacia'&&k%2===0){let hook=add(c,add(mul(dir(zz+1),.018),[0,.015,0]));tube(c,hook,.0028,.0018,wood,3);tube(hook,add(hook,[-.008,-.010,0]),.0018,.0003,wood,3)}
if(!dry&&!(K==='sumac'&&spring)){let leaves=dc(K==='soap'||K==='acacia'?2+D:K==='sumac'?3+D:8+4*D,2);for(let l=0;l<leaves;l++){let t=(l+.5)/leaves,pt=mix(c,tip,t),angle=zz+l*2.399;foliage(pt,angle)}}reproduction(tip,zz,k)}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-quercus-laceyi",
  "scientific": "Quercus laceyi",
  "common": "Lacey Oak",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=QULA",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=QULA",
  "notes": "Wildflower Center reports specimens up to 60 ft; NPSOT typical range 20–50 ft. Blue-gray summer foliage, peach spring and fall, rounded shallow lobes, gray bark, spring catkins and autumn acorns. No clonal fill evidence; no overlay. Original simplified geometry: bark texture, tiny reproductive details and exact local genotype not resolved. Leaf sizes enlarged at lower LOD for legibility. Outstanding: [\"leafy/high/42: triangle budget exceeded\",\"leafy/high/135: triangle budget exceeded\",\"leafy/medium/42: triangle budget exceeded\",\"leafy/medium/135: triangle budget exceeded\",\"leafy/low/42: triangle budget exceeded\",\"leafy/low/135: triangle budget exceeded\",\"young/high/42: triangle budget exceeded\",\"young/high/135: triangle budget exceeded\",\"young/medium/42: triangle budget exceeded\",\"young/medium/135: triangle budget exceeded\",\"young/low/42: triangle budget exceeded\",\"young/low/135: triangle budget exceeded\",\"mature/high/42: triangle budget exceeded\",\"mature/high/135: triangle budget exceeded\",\"mature/medium/42: triangle budget exceeded\",\"mature/medium/135: triangle budget exceeded\",\"mature/low/42: triangle budget exceeded\",\"mature/low/135: triangle budget exceeded\",\"fall/high/42: triangle budget exceeded\",\"fall/high/135: triangle budget exceeded\",\"fall/medium/42: triangle budget exceeded\",\"fall/medium/135: triangle budget exceeded\",\"fall/low/42: triangle budget exceeded\",\"fall/low/135: triangle budget exceeded\",\"0.75: leafy/low/42: triangle budget exceeded\",\"0.75: young/low/42: triangle budget exceeded\",\"0.75: mature/low/42: triangle budget exceeded\",\"0.75: fall/low/42: triangle budget exceeded\",\"1: leafy/high/42: triangle budget exceeded\",\"1: leafy/medium/42: triangle budget exceeded\",\"1: leafy/low/42: triangle budget exceeded\",\"1: young/high/42: triangle budget exceeded\",\"1: young/medium/42: triangle budget exceeded\",\"1: young/low/42: triangle budget exceeded\",\"1: mature/high/42: triangle budget exceeded\",\"1: mature/medium/42: triangle budget exceeded\",\"1: mature/low/42: triangle budget exceeded\",\"1: fall/high/42: triangle budget exceeded\",\"1: fall/medium/42: triangle budget exceeded\",\"1: fall/low/42: triangle budget exceeded\"]",
  "triangleCounts": {
    "leafy": {
      "high": 914004,
      "medium": 551070,
      "low": 277992
    },
    "young": {
      "high": 967356,
      "medium": 581958,
      "low": 304200
    },
    "mature": {
      "high": 914004,
      "medium": 551070,
      "low": 277992
    },
    "fall": {
      "high": 929916,
      "medium": 565110,
      "low": 284076
    },
    "dry": {
      "high": 15444,
      "medium": 11934,
      "low": 8424
    }
  },
  "tests": "Actual repository validator functions evaluated with defaults: 75 base, 150 development, 0 profile errors, 40 warnings. Visual review pending.",
  "stageLabels": {
    "leafy": "Summer foliage",
    "young": "Spring flowers / flush",
    "mature": "Mature foliage",
    "fall": "Autumn fruit / foliage",
    "dry": "Dormant structure"
  },
  "framing": "bounds",
  "ready": false,
  "growthArchitecture": true,
  "architectureNote": "Independent stem, trunk-segment, scaffold, secondary branch, twig and leaf counts increase through development; shrub basal shoot count increases; season independent. Not an annual field prediction.",
  "growthProfile": {
    "scientific": "Quercus laceyi",
    "habit": "Small to medium, irregular spreading deciduous limestone oak, sometimes multitrunked",
    "reference": {
      "height": [
        20,
        50
      ],
      "spread": [
        20,
        25
      ],
      "foliage": null
    },
    "design": {
      "height": 30,
      "spread": 25,
      "initialHeight": 6,
      "initialSpread": 3,
      "heightYears": 30,
      "spreadYears": 35
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=QULA"
      ],
      [
        "NPSOT",
        "https://www.npsot.org/posts/native-plant/quercus-laceyi/"
      ]
    ],
    "note": "Wildflower Center reports specimens up to 60 ft; NPSOT typical range 20–50 ft. Blue-gray summer foliage, peach spring and fall, rounded shallow lobes, gray bark, spring catkins and autumn acorns. No clonal fill evidence; no overlay. Design targets, stock and durations are adjustable estimates, not observed annual rates. Existing eligibility unchanged; BONAP county colors not independently checked."
  }
};
