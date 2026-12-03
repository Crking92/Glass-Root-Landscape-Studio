// MIT — original procedural botanical mesh, Y-up meters.
function mesh(seed,detail,development){
 const L=detail==='high'?3:detail==='medium'?2:1,d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),T=Math.PI*2;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),jitter=(n,s=.15)=>n*(1+s*(2*rnd()-1)),count=(a,b)=>Math.round(a+(b-a)*d);
 const P=[],N=[],C=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,y,r)=>[Math.cos(a)*r,y,Math.sin(a)*r];
 function tri(a,b,c,col){const n=cross(sub(b,a),sub(c,a)),mag=Math.hypot(...n);if(mag<1e-14)return;for(const p of [a,b,c]){P.push(...p);N.push(...mul(n,1/mag));C.push(...col)}}
 function panel(a,b,c,col,back=col){tri(a,b,c,col);tri(a,c,b,back)}
 function tube(a,b,w,col,k=L+3,tip=.75,rib=0){if(Math.hypot(...sub(b,a))<1e-8)return;const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let i=0;i<k;i++){const off=j=>{let t=j*T/k,rr=w*(1+rib*(j%2?1:-1));return add(mul(u,rr*Math.cos(t)),mul(v,rr*Math.sin(t)))};let x=off(i),y=off(i+1);tri(add(a,x),add(a,y),add(b,mul(y,tip)),col);tri(add(a,x),add(b,mul(y,tip)),add(b,mul(x,tip)),col)}}
 function leaf(o,a,len,w,rise,col,shape='lance',back=col){const k=L===1?3:L===2?5:8,side=rad(a+Math.PI/2,0,1);let prev;for(let j=0;j<=k;j++){const t=j/k,mid=add(o,rad(a,len*(rise*t-.27*t*t),len*(.25*t+.75*t*t))),f=shape==='strap'?Math.max(.012,1-t*t):Math.max(.012,Math.sin(Math.PI*t)**(shape==='round'?.65:1)),ww=w*f,row=[add(mid,mul(side,ww)),add(mid,[0,ww*.21,0]),add(mid,mul(side,-ww))];if(prev)for(let i=0;i<2;i++){panel(prev[i],row[i],row[i+1],col,back);panel(prev[i],row[i+1],prev[i+1],col,back)}prev=row}}
 function gem(o,w,h,col,k=L+3){for(let i=0;i<k;i++){const a=add(o,rad(i*T/k,0,w)),b=add(o,rad((i+1)*T/k,0,w));tri(add(o,[0,h,0]),a,b,col);tri(add(o,[0,-h*.55,0]),b,a,col)}}
 return {L,d,T,rnd,jitter,count,add,sub,mul,cross,unit,mix,rad,tri,panel,tube,leaf,gem,done:()=>({positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)})};
}
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const {L,d,T,rnd,jitter,count,add,mul,mix,rad,panel,tube,leaf,gem,done}=mesh(seed,detail,development);
 const dry=stage==='dry',fall=stage==='fall',rep=['mature','fall','dry'].includes(stage),young=stage==='young',H=.6096*(young?.72:1),W=.4572*(young?.72:1),g=dry?[.56,.44,.28]:fall?[.48,.48,.25]:[.31,.45,.24],stem=dry?[.46,.34,.21]:[.35,.44,.25],dark=[.34,.19,.10];
 const rosette=count(4,L===1?9:15+L*3);
 for(let i=0;i<rosette;i++){let a=i*2.399+rnd()*.25,o=rad(a,.008,W*.035);leaf(o,a,jitter(W*.52),W*.059,.58,g,'lance',[g[0]*.88,g[1]*.9,g[2]*.92])}
 const shoots=count(1,L===1?4:L*3+3);
 for(let i=0;i<shoots;i++){const a=i*2.399+rnd()*.4,h=jitter(H*.88),lean=W*(.07+rnd()*.20),base=rad(a,.008,W*.06*Math.sqrt(i/shoots)),point=t=>add(base,rad(a,h*t,lean*t*t));let prev=base,nodes=count(3,L+5);
  for(let j=1;j<=nodes;j++){let t=j/nodes,o=point(t);tube(prev,o,.0025*(1-.56*t),stem,L+3);prev=o;if(!dry&&t<.84){let len=W*(.35-.22*t),az=a+j*2.399;leaf(o,az,jitter(len),len*.13,.34,g)}}
  if(!rep)continue;
  const z=.025*(.87+.28*rnd()),c=point(1);gem(c,z*.83,z*.66,fall||dry?[.28,.20,.14]:[.42,.25,.12],L+7);
  const rows=L===1?3:L+3;
  for(let j=0;j<rows;j++){let t=(j+.5)/rows,k=L===1?9:12+L*4;for(let m=0;m<k;m++){let az=m*T/k+j*.44,b=add(c,rad(az,z*.57*t,z*.82*Math.sqrt(1-t*t))),tip=add(b,rad(az,z*.20,z*.08));tube(b,tip,z*.027,fall||dry?dark:[.67,.36,.14],3,.15)}}
  if(stage==='mature'){let n=L===1?11:14+L*2;for(let j=0;j<n;j++){const az=a+j*T/n,origin=add(c,rad(az,-z*.05,z*.65)),len=jitter(z*1.45),side=rad(az+Math.PI/2,0,z*.20),mid=add(origin,rad(az,-len*.38,len*.52)),tip=add(origin,rad(az,-len*.87,len*.82)),l=add(mid,side),rr=add(mid,mul(side,-1)),col=[.72+rnd()*.08,.35+rnd()*.08,.61+rnd()*.07];panel(origin,l,mid,col);panel(origin,mid,rr,col);panel(l,tip,mid,col);panel(mid,tip,rr,col)}}
 }
 return done();
}

export const metadata={
  "id": "tz-echinacea-angustifolia",
  "scientific": "Echinacea angustifolia",
  "common": "Black Samson",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ECAN2",
  "morphology": [
    "Taprooted perennial with narrow rough foliage, mostly unbranched stems and drooping pink rays around dark spiny cones."
  ],
  "notes": [
    "Basal leaf count, individual flowering stems and alternate nodes increase independently. Terminal cones remain after rays drop; taproot and seed recruitment do not justify a creeping colony overlay. Hairs and cone florets simplified.",
    "Original procedural approximation; no copied textures, no field-calibrated ages. Existing native classification preserved; county BONAP not independently checked."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 7296,
      "medium": 3270,
      "low": 888
    },
    "young": {
      "high": 7296,
      "medium": 3270,
      "low": 888
    },
    "mature": {
      "high": 19824,
      "medium": 10128,
      "low": 1952
    },
    "fall": {
      "high": 17904,
      "medium": 8832,
      "low": 1600
    },
    "dry": {
      "high": 13296,
      "medium": 7032,
      "low": 1120
    }
  },
  "tests": "Actual repository functions in connector evaluator: 75 base and 150 development cases; shared profile pass. Numerical checks passed; visual review pending.",
  "stageLabels": {
    "leafy": "Basal foliage",
    "young": "Young foliage",
    "mature": "Flowering",
    "fall": "Seed cones",
    "dry": "Dormant stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Basal leaf count, individual flowering stems and alternate nodes increase independently. Terminal cones remain after rays drop; taproot and seed recruitment do not justify a creeping colony overlay. Hairs and cone florets simplified.",
  "growthProfile": {
    "scientific": "Echinacea angustifolia",
    "habit": "Taprooted perennial with narrow rough foliage, mostly unbranched stems and drooping pink rays around dark spiny cones.",
    "reference": {
      "height": [
        1.5,
        2.333
      ],
      "spread": [
        0.75,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ECAN2"
      ],
      [
        "Missouri Botanical Garden indexed profile",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?cv=7&isprofile=0&taxonid=277183"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/echinacea-angustifolia/common-name/narrow-leaf-coneflower/"
      ]
    ],
    "note": "Wildflower Center describes 18–24+ in stems and about 28 in upper height; Missouri Botanical Garden indexed profile gives 0.75–1.5 ft width. Choose 2 ft height instead of the 2.5 ft palette midpoint; saved explicit sizes remain intact. Stock and growth years are estimates."
  }
};
