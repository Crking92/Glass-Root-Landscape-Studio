// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.762,W=0.762,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.45+.55*d),w=W*(.45+.55*d),n=3+Math.round(7*d);function flower(o,a){let axis=rad(a,.9,.26);tube(o,axis,[[0,.003],[.021,.007],[.039,.011],[.045,.012]], [.83,.065,.075],6+L*3);let lip=add(o,rad(a,.043,.014));for(let k of [-1,1])leaf(lip,a+k*.42,.012,.006,.28,.04,[.93,.09,.12]);for(let k of [-1,0,1])leaf(add(lip,[0,-.006,0]),a+k*.35,.013,.005,-.23,.04,[.88,.07,.09])}for(let i=0;i<n;i++){let a=i*2.399+rnd()*.5,base=rad(a,w*.06,.01),top=add(base,rad(a,w*(.16+.14*rnd()),h*(.7+.28*rnd()))),prev=base,m=5+Math.round(3*d);for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.004*(1-.6*t));prev=q;for(let side of [-1,1]){let az=a+j*1.57+side*Math.PI/2;if(!dry&&t<.86)leaf(q,az,.11*(1-.6*t),.024*(1-.65*t),.15,.07,green);if(t>.43&&(bloom||fruit)){let o=add(q,rad(az,.022,.013));stem(q,o,.0015);if(bloom)flower(o,az);else tube(o,[0,1,0],[[0,.002],[.012,.005],[.02,.001]],tan,6)}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-penstemon-triflorus",
  "scientific": "Penstemon triflorus",
  "common": "Hill Country Penstemon",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PETR2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=PETR2 ; https://texaswildbuds.com/penstemon-triflorus.html",
  "notes": "WFC typical height 1.5–2 ft and flower length 2 in; existing 2.5 ft design retained pending size review. Seed and cutting propagation documented, not evidence of natural clonal mat. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes tillers, climbing branches or flowering shoots and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Penstemon triflorus",
    "habit": "Bushy perennial with opposite leaves and paired scarlet two-lipped flowers",
    "reference": {
      "height": [
        1.5,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=PETR2"
      ],
      [
        "Texas Wildbuds",
        "https://texaswildbuds.com/penstemon-triflorus.html"
      ]
    ],
    "note": "WFC typical height 1.5–2 ft and flower length 2 in; existing 2.5 ft design retained pending size review. Seed and cutting propagation documented, not evidence of natural clonal mat. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 4960,
      "medium": 3840,
      "low": 1760
    },
    "young": {
      "high": 31360,
      "medium": 24240,
      "low": 12160
    },
    "mature": {
      "high": 31360,
      "medium": 24240,
      "low": 12160
    },
    "fall": {
      "high": 8760,
      "medium": 7440,
      "low": 5160
    },
    "dry": {
      "high": 4920,
      "medium": 4560,
      "low": 4200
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
