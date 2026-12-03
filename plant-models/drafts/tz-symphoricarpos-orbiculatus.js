// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.2192,W=1.8288000000000002,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.45+.55*d),w=W*(.5+.5*d),n=4+Math.round(10*d);for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.08*rnd(),.008),end=add(base,rad(a,w*(.24+.12*rnd()),h*(.5+.35*rnd()))),prev=base,m=5+Math.round(3*d);for(let j=1;j<=m;j++){let t=j/m,q=add(mix(base,end,t),[0,h*.22*Math.sin(Math.PI*t),0]);stem(prev,q,.009*(1-.76*t),[.36,.26,.22]);prev=q;if(j>1)for(let side of [-1,1]){let az=a+side*1.22+j*.5;if(!dry)leaf(q,az,.065,.024,.15,.08);if(j%2===0){let tip=add(q,rad(az,w*.105*(1-.5*t),h*.09));stem(q,tip,.0025);if(!dry){leaf(tip,az,.05,.02);leaf(tip,az+Math.PI,.05,.02)}if(bloom||fruit)for(let k=0;k<(fruit?3+L:2);k++)ball(add(tip,rad(k*2.399,.013,.004)),fruit?.008:.004,fruit?[.75,.16,.30]:[.76,.68,.67])}}}}if(d>.45)for(let j=0;j<Math.round(d*3);j++){let a=j*2.399,root=rad(a,w*.42,.01),mid=rad(a,w*.2,h*.15);stem([0,.01,0],mid,.005);stem(mid,root,.003);if(!dry)for(let k=0;k<4;k++)leaf(root,a+k*1.57,.075,.027,.6,.15)}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-symphoricarpos-orbiculatus",
  "scientific": "Symphoricarpos orbiculatus",
  "common": "Coralberry",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SYOR",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=SYOR ; https://plants.ces.ncsu.edu/plants/symphoricarpos-orbiculatus/ ; https://www.austintexas.gov/watershed-protection/plant-guide/coralberry",
  "notes": "Rooting arching stems form colonies; candidate upright ramet fill 0/.1/.4/.7/1/1 illustrative, not measured. Fruit display may require distinct genotypes. No mat. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Symphoricarpos orbiculatus",
    "habit": "Arching deciduous shrub with rooting runners",
    "reference": {
      "height": [
        2,
        4
      ],
      "spread": [
        3,
        6
      ],
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 6,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 4,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SYOR"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/symphoricarpos-orbiculatus/"
      ],
      [
        "City of Austin",
        "https://www.austintexas.gov/watershed-protection/plant-guide/coralberry"
      ]
    ],
    "note": "Rooting arching stems form colonies; candidate upright ramet fill 0/.1/.4/.7/1/1 illustrative, not measured. Fruit display may require distinct genotypes. No mat. Installation and calendar timing are estimates; unknown dimensions null."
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
      "high": 17044,
      "medium": 13128,
      "low": 9212
    },
    "young": {
      "high": 26004,
      "medium": 20296,
      "low": 14588
    },
    "mature": {
      "high": 26004,
      "medium": 20296,
      "low": 14588
    },
    "fall": {
      "high": 43924,
      "medium": 31048,
      "low": 19964
    },
    "dry": {
      "high": 30100,
      "medium": 20680,
      "low": 13052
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
