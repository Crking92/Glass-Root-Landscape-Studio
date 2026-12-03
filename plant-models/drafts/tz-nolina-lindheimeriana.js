// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.0668,W=1.2192,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let w=W*(.42+.58*d),h=H*(.45+.55*d),col=[.30,.48,.31],n=12+Math.round(d*(L===1?28:48));for(let i=0;i<n;i++){let a=i*2.399+rnd()*.3,o=rad(a,.025*rnd(),.018),len=w*(.34+.22*rnd());leaf(o,a,len,.005+.004*rnd(),-.08+.32*rnd(),.45+.35*rnd(),i%7===0?[.42,.43,.25]:col,true)}if(bloom||fruit){let stalks=1+Math.round(d*2);for(let i=0;i<stalks;i++){let a=i*2.399+rnd(),base=rad(a,.025,.02),top=add(base,rad(a,w*.08,h*(.82+.15*rnd())));stem(base,top,.009,col,.25);let m=5+Math.round(d*5);for(let j=0;j<m;j++){let t=j/m,q=mix(base,top,.58+.4*t),az=a+j*2.399,tip=add(q,rad(az,w*.12*(1-.7*t),.08));stem(q,tip,.002);for(let k=1;k<=3+L;k++){let p=mix(q,tip,k/(3+L));if(fruit)tube(p,[0,1,0],[[0,.003],[.005,.007,.3],[.011,.002]],tan,6,3);else head(p,.006,6,[.94,.93,.79],[.66,.63,.35])}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-nolina-lindheimeriana",
  "scientific": "Nolina lindheimeriana",
  "common": "Devil's Shoestring",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=NOLI",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=NOLI ; https://www.texaswildbuds.com/nolina-lindheimeriana.html",
  "notes": "WFC upper height about 3 ft; separate leaf length 12–35 in regional description, not foliage height. Retained design 3.5 ft includes inflorescence, actual stalk height varies. Clump enlargement; no evidence of continuous mat. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes rooted shoots, rosettes or flowering branches and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Nolina lindheimeriana",
    "habit": "Evergreen basal rosette of long narrow lax blades",
    "reference": {
      "height": [
        0,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3.5,
      "spread": 4,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 7,
      "spreadYears": 8
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=NOLI"
      ],
      [
        "Texas Wildbuds",
        "https://www.texaswildbuds.com/nolina-lindheimeriana.html"
      ]
    ],
    "note": "WFC upper height about 3 ft; separate leaf length 12–35 in regional description, not foliage height. Retained design 3.5 ft includes inflorescence, actual stalk height varies. Clump enlargement; no evidence of continuous mat. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 1920,
      "medium": 1440,
      "low": 320
    },
    "young": {
      "high": 44142,
      "medium": 28236,
      "low": 9290
    },
    "mature": {
      "high": 44142,
      "medium": 28236,
      "low": 9290
    },
    "fall": {
      "high": 6702,
      "medium": 5436,
      "low": 3530
    },
    "dry": {
      "high": 6702,
      "medium": 5436,
      "low": 3530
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
