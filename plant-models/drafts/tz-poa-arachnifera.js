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
 let h=H*(.45+.55*d),w=W*(.4+.6*d),n=5+Math.round(d*17),female=rnd()>.5,col=dry?tan:[.30,.48,.34];for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.33*Math.sqrt(i/n),.008);for(let j=0;j<3+L;j++){let az=a+j*2.399;leaf(base,az,w*(.22+.12*rnd()),.0045,.24,.55,col)}if((bloom||fruit)&&i%2===0){let top=add(base,rad(a,.025,h*(.72+.2*rnd()))),prev=base;for(let j=1;j<=4;j++){let t=j/4,q=mix(base,top,t);stem(prev,q,.0018*(1-.6*t),col);prev=q;if(j<3)leaf(q,a+j*2.399,.08,.004,.2,.25,col)}let tip=add(top,[0,.10,0]);stem(top,tip,.0009,col);for(let j=0;j<5+L;j++){let t=j/(5+L),q=mix(top,tip,t),az=a+j*2.399,end=add(q,rad(az,.027*(1-.7*t),.017));stem(q,end,.0007,col);for(let k=1;k<=2+L;k++){let p=mix(q,end,k/(2+L)),z=add(p,rad(az+k*.8,.005,.009));stem(p,z,.0005,col);tube(z,[0,1,0],[[0,.0015],[.004,.002],[.009,.0005]],fruit?tan:[.47,.48,.28],4);if(female&&!dry){for(let f=0;f<2+L;f++)stem(z,add(z,rad(f*2.399,.003,.006)),.00025,[.92,.91,.8],.08)}}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-poa-arachnifera",
  "scientific": "Poa arachnifera",
  "common": "Texas Bluegrass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=POAR",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=POAR ; https://rangeplants.tamu.edu/plant/texas-bluegrass/nggallery/slideshow ; https://w3.biosci.utexas.edu/prc/K12/pdf/Poa%20arachnifera",
  "notes": "Horizontal rhizomes enlarge genetically single-sex patches; seed recruitment depends on compatible plants. Candidate upright/low blade fill 0/.2/.55/.8/1/1 illustrative; no automatic seed set or off-footprint spread. Silky spikelet hairs represented on female heads only; seeded sex is illustrative, not field prediction. Cool-season green growth and dry summer dormancy represented as independent states. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes annual branches, rhizomatous shoots or grass tillers and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Poa arachnifera",
    "habit": "Cool-season rhizomatous grass with dioecious flowering shoots",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=POAR"
      ],
      [
        "Texas A&M Rangelands",
        "https://rangeplants.tamu.edu/plant/texas-bluegrass/nggallery/slideshow"
      ],
      [
        "UT Austin regional flora",
        "https://w3.biosci.utexas.edu/prc/K12/pdf/Poa%20arachnifera"
      ]
    ],
    "note": "Horizontal rhizomes enlarge genetically single-sex patches; seed recruitment depends on compatible plants. Candidate upright/low blade fill 0/.2/.55/.8/1/1 illustrative; no automatic seed set or off-footprint spread. Silky spikelet hairs represented on female heads only; seeded sex is illustrative, not field prediction. Cool-season green growth and dry summer dormancy represented as independent states. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 4224,
      "medium": 2640,
      "low": 704
    },
    "young": {
      "high": 20130,
      "medium": 13376,
      "low": 7238
    },
    "mature": {
      "high": 20130,
      "medium": 13376,
      "low": 7238
    },
    "fall": {
      "high": 20130,
      "medium": 13376,
      "low": 7238
    },
    "dry": {
      "high": 20130,
      "medium": 13376,
      "low": 7238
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
