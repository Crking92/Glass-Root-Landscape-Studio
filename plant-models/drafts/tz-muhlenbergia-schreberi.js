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
 let n=5+Math.round(d*18),w=W*(.4+.6*d),h=H*(.5+.5*d),col=dry||fall?tan:[.34,.49,.26];for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.42*Math.sqrt(i/n),.008),mid=rad(a,w*.21*Math.sqrt(i/n),.012);stem([0,.007,0],mid,.0012,col);stem(mid,base,.001,col);let top=add(base,rad(a,.04,h*(.35+.45*rnd()))),prev=base;for(let j=1;j<=3+L;j++){let t=j/(3+L),q=mix(base,top,t);stem(prev,q,.0012*(1-.5*t),col);prev=q;leaf(q,a+j*2.399,.065*(1-.45*t),.0035,.16,.18,col)}if(bloom||fruit){let tip=add(top,rad(a,.025,.095));stem(top,tip,.0008,col);for(let j=1;j<=4+L;j++){let q=mix(top,tip,j/(4+L)),az=a+j*2.399,o=add(q,rad(az,.004,.008));stem(q,o,.0005,col);stem(o,add(o,rad(az,.001,.012)),.0007,fruit?tan:[.47,.44,.30],.05)}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-muhlenbergia-schreberi",
  "scientific": "Muhlenbergia schreberi",
  "common": "Nimblewill",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MUSC",
  "morphology": "https://plants.ces.ncsu.edu/plants/muhlenbergia-schreberi/ ; https://weedid.missouri.edu/weedinfo.cfm?weed_id=181 ; https://weedid.cals.vt.edu/profile/543/",
  "notes": "Surface shoots root at nodes; often called stolons, Virginia Tech distinguishes from true stolons. Candidate low blade patch fill 0/.3/.7/.9/1/1 illustrative; winter tan; seed recruitment and barrier constraints not simulated. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes rooted shoots, rosettes or flowering branches and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Muhlenbergia schreberi",
    "habit": "Fine-textured warm-season creeping grass",
    "reference": {
      "height": [
        0.75,
        1.5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 4
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/muhlenbergia-schreberi/"
      ],
      [
        "Missouri WeedID",
        "https://weedid.missouri.edu/weedinfo.cfm?weed_id=181"
      ],
      [
        "Virginia Tech",
        "https://weedid.cals.vt.edu/profile/543/"
      ]
    ],
    "note": "Surface shoots root at nodes; often called stolons, Virginia Tech distinguishes from true stolons. Candidate low blade patch fill 0/.3/.7/.9/1/1 illustrative; winter tan; seed recruitment and barrier constraints not simulated. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 6992,
      "medium": 4692,
      "low": 2116
    },
    "young": {
      "high": 11822,
      "medium": 8280,
      "low": 4646
    },
    "mature": {
      "high": 11822,
      "medium": 8280,
      "low": 4646
    },
    "fall": {
      "high": 11822,
      "medium": 8280,
      "low": 4646
    },
    "dry": {
      "high": 11822,
      "medium": 8280,
      "low": 4646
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
