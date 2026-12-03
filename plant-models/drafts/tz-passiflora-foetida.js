// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.524,W=0.9144000000000001,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.42+.58*d),w=W*(.45+.55*d),n=2+Math.round(4*d);function lobed(o,a,len){leaf(o,a,len,len*.19,.12,.08,green);leaf(o,a+.83,len*.72,len*.17,.1,.07,green);leaf(o,a-.83,len*.72,len*.17,.1,.07,green)}function bracts(o,a){for(let k=0;k<3;k++){let az=a+k*T/3,tip=add(o,rad(az,.022,.012));stem(o,tip,.0009,green);for(let j=1;j<=2+L;j++){let q=mix(o,tip,j/(3+L));for(let side of [-1,1])stem(q,add(q,rad(az+side*.95,.011,.006)),.0006,green)}}}for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,prev=[0,.008,0],m=6+Math.round(5*d);for(let j=1;j<=m;j++){let t=j/m,az=a+t*4.3,q=rad(az,w*(.07+.31*t),h*t*(.78+.2*Math.sin(a)));stem(prev,q,.004*(1-.5*t));prev=q;if(!dry){lobed(q,az+.8,.105);let o=q;for(let k=1;k<=4+L;k++){let theta=k*1.15,p=add(q,rad(theta+az,.019,.006*k));stem(o,p,.0007,green);o=p}}if(j>2&&j%2===0&&(bloom||fruit)){let o=add(q,rad(az,.06,.026));stem(q,o,.0015);bracts(o,az);if(fruit)ball(add(o,[0,.013,0]),.017,[.66,.65,.18]);else{for(let k=0;k<10;k++)leaf(o,k*T/10,.022,.007,.03,.05,[.94,.90,.94]);for(let k=0;k<10+L*6;k++){let theta=k*T/(10+L*6);stem(o,add(o,rad(theta,.018,.004)),.00065,[.48,.19,.66])}stem(o,add(o,[0,.013,0]),.002,[.56,.64,.26]);for(let k=0;k<5;k++)ball(add(o,rad(k*T/5,.006,.012)),.0025,[.85,.75,.20]);for(let k=0;k<3;k++)stem(add(o,[0,.013,0]),add(o,rad(k*T/3,.006,.021)),.001,[.43,.35,.21])}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-passiflora-foetida",
  "scientific": "Passiflora foetida",
  "common": "Corona De Cristo",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PAFO2",
  "morphology": "https://www.wildflower.org/herbaria/show.php?id=488 ; https://www.wildflower.org/herbaria/show.php?id=1061 ; https://www.npsot.org/posts/native-plant/passiflora-foetida/",
  "notes": "Supported height depends on host. Existing width 3 ft is design estimate. Three shallow lobes, dissected bracts, pale petals, purple corona, green-yellow berry; fruit color varies with taxon. NPSOT reports suckering; do not expand into other beds or simulate support geometry. Existing broad ID retained; regional variety identity and native range require separate review. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes tillers, climbing branches or flowering shoots and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Passiflora foetida",
    "habit": "Tendril-climbing or scrambling perennial vine",
    "reference": {
      "height": [
        3,
        6
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 5,
      "spread": 3,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center herbarium",
        "https://www.wildflower.org/herbaria/show.php?id=488"
      ],
      [
        "Wildflower Center var. gossypiifolia",
        "https://www.wildflower.org/herbaria/show.php?id=1061"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/passiflora-foetida/"
      ]
    ],
    "note": "Supported height depends on host. Existing width 3 ft is design estimate. Three shallow lobes, dissected bracts, pale petals, purple corona, green-yellow berry; fruit color varies with taxon. NPSOT reports suckering; do not expand into other beds or simulate support geometry. Existing broad ID retained; regional variety identity and native range require separate review. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 13728,
      "medium": 10296,
      "low": 5544
    },
    "young": {
      "high": 48384,
      "medium": 35448,
      "low": 20424
    },
    "mature": {
      "high": 48384,
      "medium": 35448,
      "low": 20424
    },
    "fall": {
      "high": 26112,
      "medium": 19128,
      "low": 11400
    },
    "dry": {
      "high": 13308,
      "medium": 9624,
      "low": 6516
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
