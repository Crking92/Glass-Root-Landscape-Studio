// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.22860000000000003,W=0.22860000000000003,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.4+.6*d),w=W*(.4+.6*d),n=2+Math.round(d*6),colors=[[.83,.22,.38],[.89,.47,.57],[.72,.15,.27]],petal=colors[Math.floor(rnd()*colors.length)];function flower(o,a){tube(o,[0,1,0],[[0,.0015],[.016,.0025],[.019,.0035]],petal,5+L);let q=add(o,[0,.019,0]);for(let k=0;k<5;k++)leaf(q,a+k*T/5,.011,.0055,.03,.04,petal);ball(q,.002,[.95,.82,.78])}for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,.01,.005),top=add(base,rad(a,w*(.16+.18*rnd()),h*(.75+.25*rnd()))),prev=base,m=4+Math.round(d*2);for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.0017*(1-.6*t));prev=q;if(!dry){leaf(q,a+j*2.399,.037*(1-.5*t),.007,.15,.08);if(j<3)leaf(q,a+j*2.399+Math.PI,.03,.006)}if(j>=m-1&&(bloom||fruit)){let kmax=2+Math.round(d*(L===1?2:4));for(let k=0;k<kmax;k++){let az=a+k*2.399,o=add(q,rad(az,.013+.008*rnd(),.012+.012*rnd()));stem(q,o,.0008);if(fruit)ball(o,.003,tan);else flower(o,az)}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-phlox-drummondii",
  "scientific": "Phlox drummondii",
  "common": "Annual Phlox",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PHDR",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=phdr ; https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=285429",
  "notes": "Typical height 6–12 in, occasional 20 in per WFC. Annual completes life cycle within a season; multi-year preview shows representative annual, not survival of same plant. Seed recruitment possible but no clonal fill or automatic annual renewal. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes annual branches, rhizomatous shoots or grass tillers and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Phlox drummondii",
    "habit": "Branched annual with terminal clusters of five-lobed salverform flowers",
    "reference": {
      "height": [
        0.5,
        1
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 0.75,
      "initialHeight": 0.30000000000000004,
      "initialSpread": 0.30000000000000004,
      "heightYears": 0.5,
      "spreadYears": 0.5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=phdr"
      ],
      [
        "Missouri Botanical Garden",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=285429"
      ]
    ],
    "note": "Typical height 6–12 in, occasional 20 in per WFC. Annual completes life cycle within a season; multi-year preview shows representative annual, not survival of same plant. Seed recruitment possible but no clonal fill or automatic annual renewal. Installation sizes and timing estimated; unknown ranges null."
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early reproductive",
    "mature": "Flower / seedhead",
    "fall": "Fruit / ripening",
    "dry": "Dormant / dry structures"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 2720,
      "medium": 2112,
      "low": 992
    },
    "young": {
      "high": 26336,
      "medium": 20544,
      "low": 7264
    },
    "mature": {
      "high": 26336,
      "medium": 20544,
      "low": 7264
    },
    "fall": {
      "high": 7904,
      "medium": 6336,
      "low": 3168
    },
    "dry": {
      "high": 5856,
      "medium": 4800,
      "low": 2656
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
