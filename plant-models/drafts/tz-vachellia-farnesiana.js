// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=4.572,W=3.5052000000000003,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.42+.58*d),w=W*(.42+.58*d),n=2+Math.round(4*d),bark=[.37,.28,.20];function bipinnate(o,a,len){let end=add(o,rad(a,len,.025));stem(o,end,.0014,green);for(let k=1;k<=2+L;k++){let q=mix(o,end,k/(3+L));for(let side of [-1,1]){let az=a+side*1.05,tip=add(q,rad(az,len*.30,.02));stem(q,tip,.0008,green);for(let j=1;j<=1+L;j++){let p=mix(q,tip,j/(2+L));leaf(p,az+.95,len*.095,len*.027,.04,.04,green);leaf(p,az-.95,len*.095,len*.027,.04,.04,green)}}}}
for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.04,.008),fork=add(base,rad(a,w*.09,h*.43)),top=add(fork,rad(a,w*.20,h*(.35+.16*rnd())));stem(base,fork,.065,bark,.45);stem(fork,top,.03,bark,.3);let b=3+Math.round(3*d);for(let j=0;j<b;j++){let t=.2+.8*j/b,origin=mix(fork,top,t),az=a+j*2.399,tip=add(origin,rad(az,w*(.13+.07*rnd())*(1-.45*t),h*.12));stem(origin,tip,.018,bark,.3);for(let k=0;k<2+L;k++){let q=mix(origin,tip,.25+.75*k/(1+L)),ang=az+k*2.399,end=add(q,rad(ang,w*.045,h*.045));stem(q,end,.004,bark);for(let side of [-1,1])stem(q,add(q,rad(ang+side*1.2,.024,.006)),.0018,[.65,.60,.49],.02);if(!dry)bipinnate(end,ang,.17);if(bloom)for(let z=0;z<2;z++)ball(add(end,rad(ang+z*2.399,.035,.02)),.015,[.98,.64,.045]);if(fruit)stem(end,add(end,rad(ang,.025,-.075)),.009,[.34,.19,.10],.7)}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-vachellia-farnesiana",
  "scientific": "Vachellia farnesiana",
  "common": "Huisache",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VAFA",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=VAFA ; https://research.fs.usda.gov/feis/species-reviews/vacfar",
  "notes": "Suckers can form thorny thickets, not mat cover. Existing narrower design spread retained as managed target; wild trees can exceed it. Seed and sucker expansion not simulated beyond footprint. Leaflets and flower spheres enlarged artistically in lower LOD. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Vachellia farnesiana",
    "habit": "Thorny multitrunk small tree with bipinnate foliage",
    "reference": {
      "height": [
        15,
        25
      ],
      "spread": [
        15,
        25
      ],
      "foliage": null
    },
    "design": {
      "height": 15,
      "spread": 11.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 10,
      "spreadYears": 12
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=VAFA"
      ],
      [
        "US Forest Service FEIS",
        "https://research.fs.usda.gov/feis/species-reviews/vacfar"
      ]
    ],
    "note": "Suckers can form thorny thickets, not mat cover. Existing narrower design spread retained as managed target; wild trees can exceed it. Seed and sucker expansion not simulated beyond footprint. Leaflets and flower spheres enlarged artistically in lower LOD. Installation and calendar timing estimates; unknown dimensions null."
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
      "high": 496752,
      "medium": 187200,
      "low": 52752
    },
    "young": {
      "high": 511152,
      "medium": 196416,
      "low": 57936
    },
    "mature": {
      "high": 511152,
      "medium": 196416,
      "low": 57936
    },
    "fall": {
      "high": 499272,
      "medium": 188928,
      "low": 53832
    },
    "dry": {
      "high": 10752,
      "medium": 7488,
      "low": 4800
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
