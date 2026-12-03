// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=9.144,W=6.096,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.38+.62*d),w=W*(.38+.62*d),bark=[.34,.30,.23],ever=[.19,.35,.18],n=5+Math.round(d*10);
let root=[0,.008,0],fork=rad(rnd()*T,w*.025,h*.26),leader=add(fork,rad(rnd()*T,w*.035,h*.65));stem(root,fork,.115*(.45+.55*d),bark,.7);stem(fork,leader,.085*(.45+.55*d),bark,.12);
function raceme(o,a){let end=add(o,rad(a,.075,.025));stem(o,end,.0017,ever,.5);for(let j=1;j<=3+L;j++){let t=j/(4+L),p=mix(o,end,t),az=a+j*2.399,q=add(p,rad(az,.009,.008));stem(p,q,.0009,ever);if(fruit)ball(q,.005,[.12,.12,.16]);else if(bloom){if(L===1)ball(q,.0045,[.95,.93,.82]);else {for(let k=0;k<5;k++)leaf(q,az+k*T/5,.004,.002,.1,.03,[.96,.94,.83]);ball(q,.0015,[.8,.69,.26])}}}}
for(let i=0;i<n;i++){let t=(i+.5)/n,a=i*2.399+rnd()*.4,base=mix(fork,leader,t*.85),radius=w*(.20+.17*Math.sin(Math.PI*t))*(.9+.2*rnd()),tip=add(base,rad(a,radius,h*(.09+.11*rnd())*(1-.6*t)));stem(base,tip,.046*(1-.75*t)*(.5+.5*d),bark,.24);let count=3+Math.round(d*3);
for(let j=0;j<count;j++){let u=(j+1)/count,q=mix(base,tip,u),az=a+(j%2===0?1:-1)*(.55+.65*rnd()),end=add(q,rad(az,w*.11*(1-.35*u),h*.08));stem(q,end,.013*(1-.5*u),bark,.23);
let clusters=3+L;for(let k=0;k<clusters;k++){let v=(k+1)/clusters,o=mix(q,end,v),theta=az+k*2.399,twig=add(o,rad(theta,w*.034,h*.036));stem(o,twig,.0035,bark,.35);let m=L===1?5:L===2?8:12;
for(let z=0;z<m;z++){let f=(z+1)/m,p=mix(o,twig,f),phi=theta+z*2.399,sz=(L===1?.19:L===2?.13:.095)*(.8+.4*rnd());let shade=.85+.15*rnd();leaf(p,phi,sz,sz*.24,.12,.1,[ever[0]*shade,ever[1]*shade,ever[2]*shade],false);if((bloom||fruit)&&z===m-1&&k%2===0)raceme(p,phi)}}}}

 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-prunus-caroliniana",
  "scientific": "Prunus caroliniana",
  "common": "Carolina Cherry-laurel",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PRCA",
  "morphology": "https://landscapeplants.oregonstate.edu/plants/prunus-caroliniana ; https://ask.ifas.ufl.edu/publication/ST505",
  "notes": "Evergreen dense rounded to irregular crown, alternate glossy lanceolate leaves, small five-petaled flowers on racemes, black drupes. Birds disperse seed; seedlings possible, no verified continuous clonal fill. Retain evergreen foliage in all stages; dry state is a persistent foliage representation, not total defoliation. Larger leaf clusters at low detail are artistic proxies, not actual leaf sizes. Existing native eligibility unchanged; BONAP county status not rechecked. No automatic seedlings. Visual/browser review pending. RESUMABLE: resolve tests.errors.",
  "architectureNote": "Development independently increases primary branches, lateral shoots and leaf clusters; evergreen seasonal appearance separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Prunus caroliniana",
    "habit": "Dense evergreen shrub to small tree with rounded irregular crown",
    "reference": {
      "height": [
        20,
        40
      ],
      "spread": [
        15,
        25
      ],
      "foliage": null
    },
    "design": {
      "height": 30,
      "spread": 20,
      "initialHeight": 5,
      "initialSpread": 2,
      "heightYears": 15,
      "spreadYears": 18
    },
    "sources": [
      [
        "Oregon State University",
        "https://landscapeplants.oregonstate.edu/plants/prunus-caroliniana"
      ],
      [
        "University of Florida IFAS",
        "https://ask.ifas.ufl.edu/publication/ST505"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/prunus-caroliniana/"
      ]
    ],
    "note": "OSU reports 20–30 ft typical and 40 ft tree form, 15–25 ft width or more; IFAS notes up to 40 x 25 ft. Design retains 30 x 20 ft palette target; stock dimensions and time to target are editable estimates, not observed rates."
  },
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "Early flowers",
    "mature": "White racemes",
    "fall": "Black drupes",
    "dry": "Evergreen off-bloom / persistent fruit"
  },
  "framing": "bounds",
  "ready": false,
  "triangleCounts": {
    "leafy": {
      "high": 216418,
      "medium": 93084,
      "low": 19070
    },
    "young": {
      "high": 566878,
      "medium": 317724,
      "low": 45350
    },
    "mature": {
      "high": 566878,
      "medium": 317724,
      "low": 45350
    },
    "fall": {
      "high": 307678,
      "medium": 155724,
      "low": 45350
    },
    "dry": {
      "high": 307678,
      "medium": 155724,
      "low": 45350
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "profilePassed": true,
    "errors": [
      "young/medium/42: triangle budget exceeded",
      "young/medium/73: triangle budget exceeded",
      "young/medium/104: triangle budget exceeded",
      "young/medium/135: triangle budget exceeded",
      "young/medium/166: triangle budget exceeded",
      "mature/medium/42: triangle budget exceeded",
      "mature/medium/73: triangle budget exceeded",
      "mature/medium/104: triangle budget exceeded",
      "mature/medium/135: triangle budget exceeded",
      "mature/medium/166: triangle budget exceeded",
      "1: young/medium/42: triangle budget exceeded",
      "1: young/medium/73: triangle budget exceeded",
      "1: mature/medium/42: triangle budget exceeded",
      "1: mature/medium/73: triangle budget exceeded"
    ],
    "method": "Actual repository functions evaluated in connector; CLI/browser not run."
  }
};
