// Original procedural geometry, MIT. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const K="walnut",H=70*.3048,W=50*.3048,walnut=K==='walnut';
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(n,m=1)=>Math.round(m+(n-m)*age),D={high:3,medium:2,low:1}[detail],TAU=2*Math.PI,dry=stage==='dry',fall=stage==='fall',spring=stage==='young',female=(seed>>>0)%2===0;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),unit=a=>mul(a,1/(Math.hypot(...a)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],mix=(a,b,t)=>add(a,mul(sub(b,a),t)),dir=t=>[Math.cos(t),0,Math.sin(t)];
function tri(p,q,r,col){let n=cross(sub(q,p),sub(r,p)),l=Math.hypot(...n);if(l<1e-12)return;for(let x of [p,q,r]){P.push(...x);N.push(...mul(n,1/l));C.push(...col)}}
function tube(p,q,r,t,col,k=3+D){let u=unit(sub(q,p)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v),ring=(p,r,i)=>add(p,add(mul(v,r*Math.cos(i*TAU/k)),mul(w,r*Math.sin(i*TAU/k))));for(let i=0;i<k;i++){let A=ring(p,r,i),B=ring(p,r,i+1),C=ring(q,t,i+1),E=ring(q,t,i);tri(A,B,E,col);tri(B,C,E,col)}}
function fruit(p,r,col,bumpy=false){let n=5+2*D,rows=3+D,ring=[];for(let j=0;j<=rows;j++){let t=Math.PI*j/rows;ring.push(Array.from({length:n},(_,i)=>{let a=i*TAU/n,rr=r*(bumpy?1+.10*Math.sin(i*4.1+j*3.7):1);return add(p,[rr*Math.sin(t)*Math.cos(a),rr*Math.cos(t),rr*Math.sin(t)*Math.sin(a)])}))}for(let j=0;j<rows;j++)for(let i=0;i<n;i++){let c=bumpy?mul(col,.88+.13*rnd()):col,k=(i+1)%n;tri(ring[j][i],ring[j+1][i],ring[j+1][k],c);tri(ring[j][i],ring[j+1][k],ring[j][k],c)}}
const wood=walnut?[.29,.26,.23]:[.41,.32,.22],twig=walnut?[.43,.37,.28]:[.44,.36,.22];
function tone(){let c=fall?(walnut?[.66,.60,.22]:[.72,.63,.21]):spring?[.40,.54,.22]:walnut?[.21,.40,.15]:[.24,.45,.16];return mul(c,.86+.22*rnd())}
function blade(p,z,len,w,col,serrate=false){let u=dir(z),v=dir(z+Math.PI/2),tip=add(p,add(mul(u,len),[0,len*.12,0])),mid=add(mix(p,tip,.43),[0,w*.16,0]),n=serrate&&D>1?6:3;for(let sign of [-1,1]){let prev=p;for(let i=1;i<=n;i++){let t=i/n,b=Math.sin(Math.PI*t)**.75;if(serrate&&D>1)b*=i%2?1:.78;let pt=i===n?tip:add(mix(p,tip,t),mul(v,sign*w*b));tri(prev,pt,mid,col);tri(pt,prev,mid,mul(col,.82));prev=pt}}}
function foliage(p,z){let col=tone(),scale=D===1?3.0:D===2?2.15:1.65;if(walnut){let u=dir(z),end=add(p,add(mul(u,.36*scale),[0,.04,0]));tube(p,end,.0025,.0008,twig,3);let pairs=D===1?4:D===2?6:8;for(let i=0;i<pairs;i++){let q=mix(p,end,(i+.65)/pairs),len=(.075+.065*Math.sin(Math.PI*(i+1)/(pairs+1)))*scale;for(let side of [-1,1])blade(q,z+side*(.88+.18*rnd()),len,.026*scale,col,true)}if(seed%3===0)blade(end,z,.08*scale,.022*scale,col,true)}else blade(p,z,.105*scale,.049*scale,col,false)}
function reproduce(p,z,j){if(spring&&j%3===0){if(walnut||!female){let e=add(p,[.018,-(walnut?.10:.035),.012]);tube(p,e,.002,.001,[.60,.59,.29],3);for(let k=0;k<4+D;k++){let q=mix(p,e,(k+.6)/(4+D));fruit(q,walnut?.003:.0026,[.58,.59,.28])}}else fruit(p,.010,[.43,.54,.20],true)}
if(fall&&j%4===0&&(walnut||female)){let q=add(p,[.015,-.026,0]);tube(p,q,.003,.0018,twig,3);fruit(q,walnut?.024:.054,walnut?[.39,.50,.19]:[.64,.72,.19],!walnut);if(walnut&&j%8===0)fruit(add(q,[.043,.007,0]),.023,[.41,.50,.19])}}
const rootR=H*(walnut?.019:.024),steps=dc(8,4),trunk=[[0,0,0]],lean=dir(rnd()*TAU);for(let i=1;i<=steps;i++){let t=i/steps,p=add(mul(lean,W*.034*t*t),[0,H*t,0]);tube(trunk[i-1],p,rootR*(1-.95*(i-1)/steps),rootR*(1-.95*t),wood,5+D);trunk.push(p)}for(let i=0;i<5;i++){let a=i*TAU/5;tube(mul(dir(a),rootR*1.9),[0,rootR*2.4,0],rootR*.29,rootR*.68,wood,5)}
const branches=dc(walnut?12:14,3);
for(let i=0;i<branches;i++){let t=(walnut?.35:.19)+(walnut?.54:.69)*(i+.4)/branches,z=i*2.399+rnd()*.46,p=add(mul(lean,W*.034*t*t),[0,H*t,0]),width=Math.sin(Math.PI*(.13+.76*i/branches)),reach=W*(walnut?.39:.41)*width*(.84+.22*rnd()),lift=H*(walnut?.105:.09)*(.82+.25*rnd()),mid=add(p,add(mul(dir(z),reach*.48),[0,lift*.3,0])),q=add(p,add(mul(dir(z),reach),[0,lift,0]));tube(p,mid,rootR*.30*(1-.55*t),rootR*.14,wood);tube(mid,q,rootR*.14,rootR*.047,wood);
let ns=dc(2+Math.min(D,2),2);for(let j=0;j<ns;j++){let b=mix(mid,q,(j+.3)/ns),a=z+(j%2?1:-1)*(.65+.60*rnd()),e=add(b,add(mul(dir(a),W*.11*(.7+.5*rnd())),[0,H*.06*(.65+.7*rnd()),0]));tube(b,e,rootR*.043,rootR*.012,twig,4);let nt=dc(D,1);for(let k=0;k<nt;k++){let c=mix(b,e,(k+.6)/nt),az=a+(k%2?1:-1)*(.8+.4*rnd()),tip=add(c,add(mul(dir(az),W*.065*(.7+.5*rnd())),[0,H*.024*(.4+rnd()),0]));tube(c,tip,rootR*.012,rootR*.003,twig,3);if(!walnut&&k%2===0){let thorn=add(c,add(mul(dir(az+1),.035),[0,.017,0]));tube(c,thorn,.003,.0002,twig,3)}if(!dry){let n=dc(walnut?2+Math.min(D,2):4+2*D,1);for(let l=0;l<n;l++)foliage(mix(c,tip,(l+.5)/n),az+l*2.399)}reproduce(tip,az,k+j)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}


export const metadata={
  "id": "tz-juglans-nigra",
  "scientific": "Juglans nigra",
  "common": "Black Walnut",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=JUNI",
  "morphology": "https://plants.ces.ncsu.edu/plants/juglans-nigra/",
  "notes": "Cornell reports 50–75 ft height and equal spread. Elevated scaffold limbs, dark bark, alternate compound foliage with many serrate lanceolate leaflets, spring catkins, round green-husked walnuts and yellow autumn leaves. Lower LOD reduces leaflet pairs; enlarged foliage approximates canopy coverage, not botanical leaf dimensions. Seed-based recruitment; no automatic clonal overlay. Original geometry; bark texture and fine reproductive morphology simplified. Visual review pending. Geometry cost optimized by reducing selected twig, leaf, shoot or floral repetition; actual silhouette density needs browser comparison.",
  "triangleCounts": {
    "leafy": {
      "high": 240178,
      "medium": 123474,
      "low": 13154
    },
    "young": {
      "high": 277426,
      "medium": 139242,
      "low": 15746
    },
    "mature": {
      "high": 240178,
      "medium": 123474,
      "low": 13154
    },
    "fall": {
      "high": 245674,
      "medium": 126210,
      "low": 14234
    },
    "dry": {
      "high": 1714,
      "medium": 1362,
      "low": 842
    }
  },
  "tests": "Actual repository validator functions rerun after LOD optimization: 75 base, 150 developmental; profile errors 0; warnings 0. Visual review pending.",
  "stageLabels": {
    "leafy": "Summer canopy",
    "young": "Spring flush and flowers",
    "mature": "Mature canopy",
    "fall": "Fall foliage and fruit",
    "dry": "Dormant branches"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases trunk segments, primary scaffolds, secondaries, twigs and leaves independently of seasonal state. No uniform mature-mesh scaling or exact calendar phenology.",
  "growthProfile": {
    "scientific": "Juglans nigra",
    "habit": "Large deciduous tree with high rounded spreading crown and pinnately compound foliage",
    "reference": {
      "height": [
        50,
        75
      ],
      "spread": [
        50,
        75
      ],
      "foliage": null
    },
    "design": {
      "height": 70,
      "spread": 50,
      "initialHeight": 6,
      "initialSpread": 3,
      "heightYears": 35,
      "spreadYears": 40
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/juglans-nigra/"
      ],
      [
        "Cornell woody plant database",
        "https://woodyplants.cals.cornell.edu/plant/122"
      ]
    ],
    "note": "Cornell reports 50–75 ft height and equal spread. Elevated scaffold limbs, dark bark, alternate compound foliage with many serrate lanceolate leaflets, spring catkins, round green-husked walnuts and yellow autumn leaves. Lower LOD reduces leaflet pairs; enlarged foliage approximates canopy coverage, not botanical leaf dimensions. Seed-based recruitment; no automatic clonal overlay. Existing palette design dimensions retained. Stock and timing are editable estimates; existing eligibility unchanged."
  }
};
