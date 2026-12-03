// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.3716000000000002,W=1.0668,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.45+.55*d),w=W*(.45+.55*d),n=5+Math.round(d*(L===1?15:23)),col=dry||fall?tan:[.32,.48,.23];for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.16*Math.sqrt(i/n),.009),top=add(base,rad(a,w*(.05+.11*rnd()),h*(.68+.26*rnd()))),prev=base,m=4+L;for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.003*(1-.65*t),col);prev=q;if(t<.79)leaf(q,a+j*2.399,w*(.18+.08*rnd())*(1-.4*t),.012*(1-.4*t),.15,.35,col)}if((bloom||fruit)&&i%2===0){let o=mix(base,top,.8),tip=add(top,rad(a,.025,h*.13));stem(o,tip,.0015,col);for(let j=0;j<4+L;j++){let t=j/(4+L),q=mix(o,tip,t),az=a+j*2.399,ex=add(q,rad(az,w*.16*(1-.65*t),h*.09));stem(q,ex,.0009,col);for(let k=1;k<=2+L;k++){let p=mix(q,ex,k/(2+L)),z=add(p,rad(az+k*2.399,.021,.027));stem(p,z,.0006,col);stem(z,add(z,[.001,.008,0]),.0016,fruit?tan:[.52,.33,.32],.25)}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-panicum-virgatum",
  "scientific": "Panicum virgatum",
  "common": "Switchgrass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PAVI2",
  "morphology": "https://rangeplants.tamu.edu/plant/switchgrass/ ; https://research.fs.usda.gov/feis/species-reviews/panvir ; https://plants.ces.ncsu.edu/plants/panicum-virgatum/",
  "notes": "Tillers and rhizomes enlarge stand; ecotypes vary; not a continuous short lawn. Candidate upright fill 0/.15/.45/.7/1/1 illustrative only; seed recruitment not simulated. Tan winter foliage and open branched panicles. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes tillers, climbing branches or flowering shoots and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Panicum virgatum",
    "habit": "Upright warm-season perennial with scaly rhizomes and open panicles",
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
      "spread": 3.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 5
    },
    "sources": [
      [
        "Texas A&M Rangelands",
        "https://rangeplants.tamu.edu/plant/switchgrass/"
      ],
      [
        "US Forest Service",
        "https://research.fs.usda.gov/feis/species-reviews/panvir"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/panicum-virgatum/"
      ]
    ],
    "note": "Tillers and rhizomes enlarge stand; ecotypes vary; not a continuous short lawn. Candidate upright fill 0/.15/.45/.7/1/1 illustrative only; seed recruitment not simulated. Tan winter foliage and open branched panicles. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 7224,
      "medium": 4704,
      "low": 1480
    },
    "young": {
      "high": 22512,
      "medium": 13944,
      "low": 5080
    },
    "mature": {
      "high": 22512,
      "medium": 13944,
      "low": 5080
    },
    "fall": {
      "high": 22512,
      "medium": 13944,
      "low": 5080
    },
    "dry": {
      "high": 22512,
      "medium": 13944,
      "low": 5080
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
