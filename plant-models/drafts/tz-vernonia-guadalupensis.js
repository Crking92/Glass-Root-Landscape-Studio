// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.9144000000000001,W=0.762,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 function ironhead(o){const col=fruit?tan:[.34,.44,.23];tube(o,[0,1,0],[[0,.003],[.003,.0045],[.008,.0045]],col,5+L);for(let j=0;j<5+L*3;j++){let a=j*2.39996,f=(j+.5)/(5+L*3),p=add(o,rad(a,.0038*Math.sqrt(f),.007)),end=add(p,rad(a,.0015,.0065));stem(p,end,.0005,fruit?[.73,.62,.45]:[.63,.20,.64],.35);if(!fruit){for(let j=0;j<5;j++){let z=a+j*T/5,b=add(end,rad(z,.002,.001)),s=rad(z+Math.PI/2,.00045);tri(end,add(b,s),sub(b,s),[.69,.28,.72]);}}}}
 let n=2+Math.round(5*d),h=H*(.5+.5*d);for(let i=0;i<n;i++){let a=i*2.399+rnd(),base=rad(a,W*.13*Math.sqrt(i/n),.01),top=add(base,rad(a,W*.12,h*(.76+.22*rnd()))),prev=base;for(let j=1;j<=7;j++){let t=j/7,q=mix(base,top,t);stem(prev,q,.004*(1-.6*t));prev=q;if(!dry){let az=a+j*2.399,baseLeaf=add(q,rad(az,.005,.002));stem(q,baseLeaf,.0009,green);leaf(baseLeaf,az,.12*(1-.6*t),(.013+.011*rnd())*(1-.5*t),.2,.08,green,true);}if(j>4&&(bloom||fruit))for(let k=0;k<2+Math.round(d*3);k++){let tip=add(q,rad(a+k*2.399,W*.15,h*.12));stem(q,tip,.002);for(let x=0;x<3;x++){let b=add(tip,rad(x*2.399,.010,.010+.003*rnd()));stem(tip,b,.0009);ironhead(b)}}}if(bloom||fruit)ironhead(top)}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-vernonia-guadalupensis",
  "scientific": "Vernonia ×guadalupensis",
  "common": "Guadalupe Ironweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VEGU",
  "morphology": "Variable natural hybrid; short-petioled, narrow elliptic toothed leaves, green undersides and purple tubular florets.",
  "notes": "Wildflower Center reports height up to 4 ft. A.C. Gibson's Williamson County treatment describes a highly variable hybrid population near Georgetown; Kew accepts the named natural hybrid. Model depicts an illustrative intermediate, not a fixed diagnostic species portrait. Connected peduncles, simple involucres and tubular florets replace spherical placeholders; leaf width varies. No automatic colony fill. Existing native eligibility unchanged; visual review pending.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Vernonia ×guadalupensis",
    "habit": "Variable natural hybrid of V. baldwinii and V. lindheimeri",
    "reference": {
      "height": [
        0,
        4
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=VEGU"
      ],
      [
        "A.C. Gibson, Vascular Plants of Williamson County",
        "https://w3.biosci.utexas.edu/prc/K12/pdf/Vernonia%20guadalupensis"
      ],
      [
        "Kew POWO",
        "https://powo.science.kew.org/taxon/264113-2"
      ]
    ],
    "note": "Wildflower Center reports height up to 4 ft. A.C. Gibson's Williamson County treatment describes a highly variable hybrid population near Georgetown; Kew accepts the named natural hybrid. Model depicts an illustrative intermediate, not a fixed diagnostic species portrait. Connected peduncles, simple involucres and tubular florets replace spherical placeholders; leaf width varies. No automatic colony fill. Existing native eligibility unchanged; visual review pending. Retain design 3 × 2.5 ft, unknown width null, stock and timing estimates."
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
      "high": 2940,
      "medium": 2352,
      "low": 1764
    },
    "young": {
      "high": 104776,
      "medium": 76622,
      "low": 52332
    },
    "mature": {
      "high": 104776,
      "medium": 76622,
      "low": 52332
    },
    "fall": {
      "high": 82236,
      "medium": 58912,
      "low": 39452
    },
    "dry": {
      "high": 79982,
      "medium": 57148,
      "low": 38178
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending."
};
