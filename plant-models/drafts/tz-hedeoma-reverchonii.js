// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.2286,W=0.4572,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.43+.57*d),w=W*(.43+.57*d),n=3+Math.round(8*d),col=dry?[.47,.44,.24]:[.33,.48,.24];
function flower(o,a){let axis=rad(a,.7,.5);tube(o,axis,[[0,.001],[.004,.0014],[.007,.001]],col,5+L);let q=add(o,rad(a,.005,.004));tube(q,axis,[[0,.0008],[.004,.0013],[.007,.002]],[.79,.56,.78],5+L);let tip=add(q,rad(a,.005,.004));leaf(tip,a,.003,.0018,.7,.03,[.84,.63,.83]);for(let k of [-1,0,1])leaf(add(tip,[0,-.0015,0]),a+k*.55,.0035,.0014,-.3,.03,[.91,.76,.87]);if(L>1)ball(add(tip,[0,-.001,0]),.0007,[.48,.16,.46])}
for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.025,.008),top=add(base,rad(a,w*(.21+.17*rnd()),h*(.64+.32*rnd()))),prev=base,m=4+Math.round(d*4);for(let j=1;j<=m;j++){let t=j/m,q=add(mix(base,top,t),[0,h*.12*Math.sin(Math.PI*t),0]);tube(prev,sub(q,prev),[[0,.0015*(1-.6*t)],[Math.hypot(...sub(q,prev)),.0012*(1-.6*t)]],j<3?[.42,.29,.23]:col,4);prev=q;for(let side of [-1,1]){let az=a+j*Math.PI/2+side*Math.PI/2,len=.019*(1-.4*t)*(L===1?1.4:1);if(!dry||j<3)leaf(q,az,len,len*.23,.2,.06,col);if(t>.3&&j<m&&d>.2){let tip=add(q,rad(az,w*.09*(1-.5*t),h*.12));stem(q,tip,.0012,col);for(let k=1;k<=1+L;k++){let p=mix(q,tip,k/(1+L));if(!dry||k===1){leaf(p,az+.8,.013,.003,.2,.05,col);leaf(p,az-.8,.013,.003,.2,.05,col)}if(bloom&&k===1)flower(p,az);if(fruit&&k===1)tube(p,[0,1,0],[[0,.001],[.004,.002],[.007,.001]],tan,5)}}if(t>.42){let o=add(q,rad(az,.004,.003));stem(q,o,.0006,col);if(bloom)flower(o,az);if(fruit)tube(o,[0,1,0],[[0,.001],[.004,.002],[.007,.001]],tan,5)}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-hedeoma-reverchonii",
  "scientific": "Hedeoma reverchonii",
  "common": "Reverchon's False Pennyroyal",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=HERE3",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pages/Hedeoma%20reverchonii%20reverchonii.html ; https://www.npsot.org/posts/native-plant/hedeoma-reverchonii/",
  "notes": "UT Austin var. reverchonii to 35 cm; NPSOT species-level 1–2 ft height and spread, indicating variation. Retain compact 0.75 x 1.5 ft palette design. Regional variety approximation within existing species ID. Taproot and root-crown branching, seed recruitment, no verified rhizomes or creeping mat. Square stems, opposite narrow obovate leaves, paired axillary cymes, pale lavender two-lipped spotted flowers and nutlets. NPSOT semi-evergreen vs flora annual/perennial; dry state retains some leaves as illustrative stress. Microscopic hairs, spots and nutlets simplified; visual/browser review pending. Existing native eligibility unchanged, BONAP county maps not individually rechecked.",
  "architectureNote": "Development changes numbers of basal shoots, paired laterals and reproductive sites independently of season; no calendar maturity prediction.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Hedeoma reverchonii",
    "habit": "Small taprooted herb or subshrub with opposite branching and axillary flowers",
    "reference": {
      "height": [
        0,
        1.1482939632545932
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.4,
      "heightYears": 1.5,
      "spreadYears": 2
    },
    "sources": [
      [
        "UT Austin Williamson County flora var. reverchonii",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Hedeoma%20reverchonii%20reverchonii.html"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/hedeoma-reverchonii/"
      ]
    ],
    "note": "UT Austin var. reverchonii to 35 cm; NPSOT species-level 1–2 ft height and spread, indicating variation. Retain compact 0.75 x 1.5 ft palette design. Regional variety approximation within existing species ID. Taproot and root-crown branching, seed recruitment, no verified rhizomes or creeping mat. Square stems, opposite narrow obovate leaves, paired axillary cymes, pale lavender two-lipped spotted flowers and nutlets. NPSOT semi-evergreen vs flora annual/perennial; dry state retains some leaves as illustrative stress. Microscopic hairs, spots and nutlets simplified; visual/browser review pending. Existing native eligibility unchanged, BONAP county maps not individually rechecked. Installation dimensions and timing estimated; zero lower bound means unknown."
  },
  "stageLabels": {
    "leafy": "Compact leafy shoots",
    "young": "Early axillary flowers",
    "mature": "Lavender flower cymes",
    "fall": "Persistent calyces and nutlets",
    "dry": "Stressed foliage / dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 37576,
      "medium": 23408,
      "low": 7832
    },
    "young": {
      "high": 88616,
      "medium": 63888,
      "low": 25432
    },
    "mature": {
      "high": 88616,
      "medium": 63888,
      "low": 25432
    },
    "fall": {
      "high": 41976,
      "medium": 27808,
      "low": 12232
    },
    "dry": {
      "high": 16632,
      "medium": 14080,
      "low": 9416
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "profilePassed": true,
    "errors": [],
    "method": "Actual repository functions evaluated in connector; CLI/browser not run."
  }
};
