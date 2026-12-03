// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.45720000000000005,W=0.45720000000000005,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.48+.52*d),w=W*(.45+.55*d),young=stage==='young',n=5+Math.round(d*10);if(!dry)for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,len=w*(.24+.14*rnd()),o=rad(a,.013,.01);leaf(o,a,len,len*.10,.18,.14,green,true);if(i%3!==0)for(let k=1;k<=3;k++){let p=add(o,rad(a,len*(.24+k*.14),len*.13));for(let side of [-1,1])leaf(p,a+side*.9,len*.18,len*.048,.12,.08,green)}}function pincushion(o,a){let col=fruit?[.65,.57,.40]:[.42,.12,.11],R=.011;ball(o,R,col);let c=12+L*10;for(let k=0;k<c;k++){let t=(k+.5)/c,az=k*2.399,a2=Math.acos(1-2*t)*.75,q=add(o,rad(az,R*Math.sin(a2),R*Math.cos(a2)));if(fruit){let p=add(q,rad(az,.004,.006));stem(q,p,.0006,[.79,.72,.55],.03)}else{let p=add(q,rad(az,.0018,.003));stem(q,p,.0011,[.57,.18,.16],.8);if(L>1)ball(p,.0013,[.71,.31,.22])}}if(young&&rnd()>.65)for(let k=0;k<6;k++)leaf(o,a+k*T/6,.007,.0028,-.20,.04,[.87,.54,.14])}let count=2+Math.round(d*6);for(let i=0;i<count;i++){let a=i*2.399+rnd()*.4,base=rad(a,.015,.012),top=rad(a,w*(.08+.18*rnd()),h*(.65+.32*rnd())),prev=base;for(let j=1;j<=4;j++){let t=j/4,q=add(mix(base,top,t),rad(a,w*.025*Math.sin(Math.PI*t)));stem(prev,q,.0018*(1-.45*t),dry?tan:wood);prev=q}if(bloom||fruit)pincushion(top,a);else if(L>1)ball(top,.0025,green)}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-gaillardia-suavis",
  "scientific": "Gaillardia suavis",
  "common": "Pincushion Daisy",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GASU",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=GASU ; https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250066790",
  "notes": "WFC upper height 30 inches often smaller. Basal leaves vary entire to pinnatifid; flower heads typically rayless, maroon-red disc flowers, occasional short early rays. Dense stands reported, but taproot and seed recruitment are not evidence of rhizomatous mat; no colony overlay. Seedheads with awned pappus scales simplified. Original procedural geometry, LOD approximations; current native eligibility unchanged; BONAP county maps not individually checked. Visual/browser review pending.",
  "architectureNote": "Development changes counts of shoots, branching and leaf/reproductive sites independently of season; no calendar maturity prediction.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Gaillardia suavis",
    "habit": "Taprooted basal rosette with solitary heads on naked peduncles",
    "reference": {
      "height": [
        0,
        2.5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.6000000000000001,
      "initialSpread": 0.6,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=GASU"
      ],
      [
        "Flora of North America",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250066790"
      ]
    ],
    "note": "WFC upper height 30 inches often smaller. Basal leaves vary entire to pinnatifid; flower heads typically rayless, maroon-red disc flowers, occasional short early rays. Dense stands reported, but taproot and seed recruitment are not evidence of rhizomatous mat; no colony overlay. Seedheads with awned pappus scales simplified. Installation sizes and times editable estimates; zero lower bound unknown; unknown spread/foliage null."
  },
  "stageLabels": {
    "leafy": "Basal rosette",
    "young": "Early heads / occasional short rays",
    "mature": "Rayless pincushion heads",
    "fall": "Dry pappus heads",
    "dry": "Dormant / dry stalks"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 3168,
      "medium": 2440,
      "low": 920
    },
    "young": {
      "high": 21696,
      "medium": 13992,
      "low": 2968
    },
    "mature": {
      "high": 21312,
      "medium": 13704,
      "low": 2872
    },
    "fall": {
      "high": 7872,
      "medium": 5512,
      "low": 2872
    },
    "dry": {
      "high": 5472,
      "medium": 3712,
      "low": 2272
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
