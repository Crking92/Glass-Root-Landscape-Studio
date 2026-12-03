// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.6096,W=0.45720000000000005,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let n=2+Math.round(5*d),h=H*(.48+.52*d);for(let i=0;i<n;i++){let a=i*2.399+rnd(),base=rad(a,W*.04,.005),top=add(base,rad(a,W*(.13+.1*rnd()),h*(.75+.25*rnd()))),prev=base;for(let j=1;j<=6;j++){let t=j/6,q=mix(base,top,t);stem(prev,q,.0017*(1-.5*t));prev=q;if(!dry&&j<4)for(let side of [-1,1])leaf(q,a+j+side*.9,.07*(1-.4*t),.003,.35,.06,green);if(j>3&&j<6&&d>.25){let tip=add(q,rad(a+j*2.399,W*.14,h*.17));stem(q,tip,.0009);if(bloom||fruit)head(tip,.014,8,gold,[.52,.30,.09])}}if(bloom||fruit)head(top,.015,8,gold,[.52,.30,.09])}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-thelesperma-simplicifolium",
  "scientific": "Thelesperma simplicifolium",
  "common": "Navajo Tea",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=THSI",
  "morphology": "https://www.texaswildbuds.com/thelesperma-simplicifolium.html",
  "notes": "Exact species rather than T. filifolium. Slender stems, sparse narrow leaves, eight yellow rays; seed recruitment unquantified, no mat overlay. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Thelesperma simplicifolium",
    "habit": "Slender upright perennial with sparse narrow foliage",
    "reference": {
      "height": [
        1,
        2.5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Texas Wildbuds regional flora references",
        "https://www.texaswildbuds.com/thelesperma-simplicifolium.html"
      ]
    ],
    "note": "Exact species rather than T. filifolium. Slender stems, sparse narrow leaves, eight yellow rays; seed recruitment unquantified, no mat overlay. Installation and calendar timing estimates; unknown dimensions null."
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
      "high": 2128,
      "medium": 1680,
      "low": 1232
    },
    "young": {
      "high": 8344,
      "medium": 6384,
      "low": 4424
    },
    "mature": {
      "high": 8344,
      "medium": 6384,
      "low": 4424
    },
    "fall": {
      "high": 2968,
      "medium": 2352,
      "low": 1736
    },
    "dry": {
      "high": 1624,
      "medium": 1344,
      "low": 1064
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
