// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.3716000000000002,W=1.2192,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let n=3+Math.round(9*d),h=H*(.45+.55*d),w=W*(.45+.55*d);for(let i=0;i<n;i++){let a=i*2.399+rnd()*.5,base=rad(a,w*.07,.008),top=add(base,rad(a,w*(.16+.12*rnd()),h*(.66+.28*rnd()))),prev=base,m=6+Math.round(2*d);for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.006*(1-.65*t));prev=q;if(!dry&&t<.83)leaf(q,a+j*2.399,.11*(1-.5*t),.022*(1-.5*t),.22,.08,green,true);if(t>.25&&t<.85){let az=a+j*2.399,tip=add(q,rad(az,w*.16*(1-.4*t),h*.16));stem(q,tip,.0028);if(!dry){leaf(mix(q,tip,.35),az+1,.075,.013,.25,.1,green,true);leaf(mix(q,tip,.6),az-1,.055,.01,.25,.1,green,true)}if(bloom||fruit){let o=add(tip,rad(az,.04,.09));stem(tip,o,.0016);head(o,.020,12,gold,[.52,.30,.09])}}}if(bloom||fruit)head(top,.020,12,gold,[.52,.30,.09])}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-viguiera-dentata",
  "scientific": "Viguiera dentata",
  "common": "Toothleaf goldeneye",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VIDE3",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=VIDE3 ; https://w3.biosci.utexas.edu/prc/K12/pages/Viguiera%20dentata.html",
  "notes": "Readily reseeds; colony of separate upright plants rather than continuous mat. No automatic recruitment. Exact existing palette identity preserved, distinct from skeleton-leaf goldeneye. Narrow toothed leaves, open branching and long flower peduncles. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Viguiera dentata",
    "habit": "Open bushy perennial with terminal yellow daisy heads",
    "reference": {
      "height": [
        3,
        6
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4.5,
      "spread": 4,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=VIDE3"
      ],
      [
        "UT Austin Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Viguiera%20dentata.html"
      ]
    ],
    "note": "Readily reseeds; colony of separate upright plants rather than continuous mat. No automatic recruitment. Exact existing palette identity preserved, distinct from skeleton-leaf goldeneye. Narrow toothed leaves, open branching and long flower peduncles. Installation and calendar timing estimates; unknown dimensions null."
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seed",
    "dry": "Dry"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 7392,
      "medium": 5760,
      "low": 4128
    },
    "young": {
      "high": 33504,
      "medium": 25536,
      "low": 17568
    },
    "mature": {
      "high": 33504,
      "medium": 25536,
      "low": 17568
    },
    "fall": {
      "high": 10464,
      "medium": 8256,
      "low": 6048
    },
    "dry": {
      "high": 5088,
      "medium": 4224,
      "low": 3360
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "profilePassed": true,
    "errors": [],
    "method": "Repository validator functions evaluated in connector; CLI and browser not run."
  }
};
