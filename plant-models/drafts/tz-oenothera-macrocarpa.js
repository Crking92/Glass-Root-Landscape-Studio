// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.45720000000000005,W=0.762,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let w=W*(.45+.55*d),h=H*(.5+.5*d),n=3+Math.round(d*9);for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=[0,.012,0],top=rad(a,w*(.32+.13*rnd()),h*.43),prev=base,m=4+Math.round(d*3);for(let j=1;j<=m;j++){let t=j/m,q=add(mix(base,top,t),[0,h*.26*Math.sin(Math.PI*t),0]);stem(prev,q,.003*(1-.6*t));prev=q;if(!dry)leaf(q,a+j*2.399,.09*(1-.4*t),.013,.18,.08,green);if(j>=m-1&&(bloom||fruit)){let o=add(q,[0,.055,0]);stem(q,o,.002);if(fruit)tube(q,[0,1,0],[[0,.004],[.025,.012,.4],[.05,.006,.4]],tan,8,4);else{for(let k=0;k<4;k++)leaf(o,a+k*T/4,.043,.027,.05,.12,[1,.79,.045]);for(let k=0;k<8;k++)stem(o,add(o,rad(k*T/8,.009,.013)),.0008,gold);stem(o,add(o,[0,.023,0]),.001,[.87,.79,.27]);for(let k=0;k<4;k++)stem(add(o,[0,.023,0]),add(o,rad(k*T/4,.006,.025)),.0008,[.87,.79,.27])}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-oenothera-macrocarpa",
  "scientific": "Oenothera macrocarpa",
  "common": "Missouri Primrose",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=OEMA",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=oema ; https://plantfinder.mobot.org/PlantFinderDetails.aspx?basic=Oenothera+macrocarpa&isprofile=1&taxonid=283032 ; https://mdc.mo.gov/discover-nature/field-guide/missouri-evening-primrose",
  "notes": "Sprawling crown, no verified continuous rooting mat; winged capsules and four broad petals. Existing design slightly larger than MBG range; Missouri conservation reports spread 2 ft. Flower state represents evening opening, not calendar. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes rooted shoots, rosettes or flowering branches and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Oenothera macrocarpa",
    "habit": "Low sprawling perennial with large four-petaled flowers",
    "reference": {
      "height": [
        0.75,
        1
      ],
      "spread": [
        1,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=oema"
      ],
      [
        "Missouri Botanical Garden",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?basic=Oenothera+macrocarpa&isprofile=1&taxonid=283032"
      ],
      [
        "Missouri Conservation",
        "https://mdc.mo.gov/discover-nature/field-guide/missouri-evening-primrose"
      ]
    ],
    "note": "Sprawling crown, no verified continuous rooting mat; winged capsules and four broad petals. Existing design slightly larger than MBG range; Missouri conservation reports spread 2 ft. Flower state represents evening opening, not calendar. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 3864,
      "medium": 3024,
      "low": 1512
    },
    "young": {
      "high": 11640,
      "medium": 9360,
      "low": 5640
    },
    "mature": {
      "high": 11640,
      "medium": 9360,
      "low": 5640
    },
    "fall": {
      "high": 4968,
      "medium": 4080,
      "low": 2520
    },
    "dry": {
      "high": 2280,
      "medium": 2064,
      "low": 1848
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
