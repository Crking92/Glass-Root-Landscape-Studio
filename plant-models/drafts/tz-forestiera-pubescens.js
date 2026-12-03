// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=2.7432000000000003,W=2.4384,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let female=rnd()>.5,h=H*(.44+.56*d),w=W*(.44+.56*d),bark=[.38,.30,.23],col=fall?[.65,.64,.23]:[.30,.48,.19],n=4+Math.round(d*(L===1?7:10));function flower(o,a){for(let k=0;k<2+L;k++){let az=a+k*2.399,q=add(o,rad(az,.005,.003));stem(o,q,.0006,[.66,.68,.23]);ball(q,.0025,[.85,.77,.14]);if(!female)stem(q,add(q,[0,.004,0]),.0006,[.95,.77,.13])}}for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.035,.012),tip=add(base,rad(a,w*(.25+.13*rnd()),h*(.68+.20*rnd()))),prev=base,m=5+Math.round(3*d);for(let j=1;j<=m;j++){let t=j/m,q=add(mix(base,tip,t),[0,h*.20*Math.sin(Math.PI*t),0]);stem(prev,q,.027*(1-.82*t),bark);prev=q;if(t<.18)continue;for(let side of [-1,1]){let az=a+side*Math.PI/2+(j%2)*.2,end=add(q,rad(az,w*.13*(1-.5*t),h*.055));stem(q,end,.007*(1-.5*t),bark);let c=3+L;for(let k=1;k<=c;k++){let u=k/c,p=mix(q,end,u),phi=az+(k%2?1:-1)*1.57,tw=add(p,rad(phi,w*.045*(1-.3*u),h*.025));stem(p,tw,.0018,bark);for(let z=1;z<=2+L;z++){let o=mix(p,tw,z/(2+L));if(!dry&&!young){let len=(L===1?.065:.032)*(.85+.3*rnd());leaf(o,phi+.8,len,len*.29,.16,.08,col,true);leaf(o,phi-.8,len,len*.29,.12,.07,col,true)}if(young)flower(o,phi);if(fall&&female&&z%2===0)ball(add(o,rad(phi,.009,-.006)),.005,[.18,.24,.36])}}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-forestiera-pubescens",
  "scientific": "Forestiera pubescens",
  "common": "Elbowbush",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=FOPU2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=FOPU2",
  "notes": "WFC upper height 15 ft, often smaller; retains palette design. Opposite twigs and small leaves, yellow petal-less axillary flowers before foliage, blue-black drupes on female shrubs. Seeded sex consistent across stage and detail; fruit assumes pollination and is not guaranteed. No source-supported clonal expansion in evidence reviewed; no colony overlay. Original procedural geometry, LOD approximations; current native eligibility unchanged; BONAP county maps not individually checked. Visual/browser review pending. RESUMABLE: resolve tests.errors.",
  "architectureNote": "Development changes counts of basal stems, branches and leaf/reproductive sites independently of season; no prediction of calendar maturity.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Forestiera pubescens",
    "habit": "Deciduous arching dioecious shrub with opposite elbow-like branches",
    "reference": {
      "height": [
        0,
        15
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 9,
      "spread": 8,
      "initialHeight": 0.75,
      "initialSpread": 0.6,
      "heightYears": 6,
      "spreadYears": 7
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=FOPU2"
      ]
    ],
    "note": "WFC upper height 15 ft, often smaller; retains palette design. Opposite twigs and small leaves, yellow petal-less axillary flowers before foliage, blue-black drupes on female shrubs. Seeded sex consistent across stage and detail; fruit assumes pollination and is not guaranteed. No source-supported clonal expansion in evidence reviewed; no colony overlay. Installation sizes and times are editable estimates, not field rates; zero lower bound means unknown; unknown spread/foliage null."
  },
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Early leafless flowers",
    "mature": "Full foliage",
    "fall": "Yellow foliage / female drupes",
    "dry": "Leafless twigs"
  },
  "framing": "bounds",
  "ready": false,
  "triangleCounts": {
    "leafy": {},
    "young": {},
    "mature": {},
    "fall": {},
    "dry": {}
  },
  "tests": {
    "baseCases": 0,
    "developmentCases": 0,
    "profilePassed": true,
    "errors": [
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined",
      "ReferenceError: young is not defined"
    ],
    "method": "Actual repository functions evaluated in connector; CLI/browser not run."
  }
};
