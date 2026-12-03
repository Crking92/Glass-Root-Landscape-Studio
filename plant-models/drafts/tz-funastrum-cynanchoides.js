// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=4.572,W=2.4384,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.37+.63*d),w=W*(.45+.55*d),n=2+Math.round((L===1?3:4)*d),young=stage==='young',col=[.24,.43,.23];function flower(o,a){let pet=[.90,.83,.86];for(let j=0;j<5;j++){let az=a+j*T/5;leaf(o,az,.008,.0029,-.12,.08,pet);if(L>1)for(let f=0;f<3;f++){let q=add(o,rad(az,.003+.0015*f));stem(q,add(q,rad(az+.9,.0015,.0007)),.00018,[.96,.95,.91],.05)}}ball(o,.0028,[.54,.30,.47]);if(L>1)for(let j=0;j<5;j++)ball(add(o,rad(a+j*T/5,.0025,.0017)),.0012,[.86,.75,.84])}function umbel(o,a){let c=L===1?4:4+L*2;for(let k=0;k<c;k++){let az=a+k*2.399,p=add(o,rad(az,.022*Math.sqrt((k+1)/c),.011+.01*rnd()));stem(o,p,.0008,col);flower(p,az)}}function pod(o,a){let axis=rad(a,.36,-.94);tube(o,axis,[[0,.0015],[.025,.009],[.07,.007],[.105,.001]],dry?[.42,.32,.22]:[.49,.46,.28],5+L);if(dry){let tip=add(o,rad(a,.033,-.088));for(let k=0;k<4+L;k++){let az=k*2.399;stem(tip,add(tip,rad(az,.016,.016)),.00045,[.9,.88,.78],.05)}}}for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.025,.008),prev=base,m=6+Math.round(d*(L===1?5:10));for(let j=1;j<=m;j++){let t=j/m,az=a+t*7.1,spread=w*(.025+.35*t),q=rad(az,spread,h*t*(.70+.22*Math.sin(a)));stem(prev,q,.004*(1-.6*t),dry?tan:col);prev=q;for(let side of [-1,1]){let phi=az+side*1.1;if(!dry){let p=add(q,rad(phi,.017,.004));stem(q,p,.0011,col);leaf(p,phi,.064,.019,.12,.08,col)}if(j%(L===1?5:4)===0&&t>.25&&d>.2){let tip=add(q,rad(phi,w*.08,h*.12));stem(q,tip,.002);if(!dry){leaf(mix(q,tip,.65),phi+1.4,.058,.018);leaf(tip,phi-.7,.055,.016)}if(bloom)umbel(tip,phi);if(fruit)pod(tip,phi)}}if(j%(L===1?4:3)===0&&t>.25){let o=add(q,rad(az,.04,.018));stem(q,o,.0013);if(bloom)umbel(o,az);if(fruit)pod(o,az)}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-funastrum-cynanchoides",
  "scientific": "Funastrum cynanchoides",
  "common": "Fringed Twinevine",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=FUCY",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=FUCY ; https://yavapaiplants.extension.arizona.edu/funastrum-cynanchoides ; https://www.npsot.org/posts/native-plant/funastrum-cynanchoides/",
  "notes": "NPSOT lists 0.5–1 ft height and 5–6 ft spread (low sprawling habit); WFC and Arizona Extension report stems up to 10 ft long, not supported vertical height. The 15 ft legacy supported design target is an editable estimate that exceeds reported stem length; coordinator should review default supported height. Opposite triangular to heart-shaped leaves, pale five-point fringed corollas and corona, elongated follicles and wind-dispersed silky seeds. Woody root, climbing and seed recruitment; no confirmed clonal mat. No autonomous host attachment or off-footprint recruitment. Low LOD fewer stems, laterals, umbel sites and simplified corona; original procedural geometry. Current native eligibility unchanged; BONAP county maps not individually checked. Visual/browser review pending.",
  "architectureNote": "Development changes counts of shoots, branching and leaf/reproductive sites independently of season; no calendar maturity prediction.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Funastrum cynanchoides",
    "habit": "Herbaceous perennial twining vine with woody root",
    "reference": {
      "height": [
        0.5,
        1
      ],
      "spread": [
        5,
        6
      ],
      "foliage": null
    },
    "design": {
      "height": 15,
      "spread": 8,
      "initialHeight": 0.75,
      "initialSpread": 0.6,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=FUCY"
      ],
      [
        "Arizona Cooperative Extension",
        "https://yavapaiplants.extension.arizona.edu/funastrum-cynanchoides"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/funastrum-cynanchoides/"
      ]
    ],
    "note": "NPSOT lists 0.5–1 ft height and 5–6 ft spread (low sprawling habit); WFC and Arizona Extension report stems up to 10 ft long, not supported vertical height. The 15 ft legacy supported design target is an editable estimate that exceeds reported stem length; coordinator should review default supported height. Opposite triangular to heart-shaped leaves, pale five-point fringed corollas and corona, elongated follicles and wind-dispersed silky seeds. Woody root, climbing and seed recruitment; no confirmed clonal mat. No autonomous host attachment or off-footprint recruitment. Installation and timing are editable estimates."
  },
  "stageLabels": {
    "leafy": "Leafy climbing stems",
    "young": "Early umbels",
    "mature": "Fringed flower umbels",
    "fall": "Follicles",
    "dry": "Dry stems / split follicles"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 13320,
      "medium": 10512,
      "low": 3150
    },
    "young": {
      "high": 387720,
      "medium": 252432,
      "low": 12030
    },
    "mature": {
      "high": 387720,
      "medium": 252432,
      "low": 12030
    },
    "fall": {
      "high": 16200,
      "medium": 13032,
      "low": 4230
    },
    "dry": {
      "high": 10944,
      "medium": 8712,
      "low": 3430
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
