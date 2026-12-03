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
 let n=2+Math.round(5*d),h=H*(.5+.5*d);for(let i=0;i<n;i++){let a=i*2.399+rnd(),base=rad(a,W*.13*Math.sqrt(i/n),.01),top=add(base,rad(a,W*.12,h*(.76+.22*rnd()))),prev=base;for(let j=1;j<=7;j++){let t=j/7,q=mix(base,top,t);stem(prev,q,.004*(1-.6*t));prev=q;if(!dry)leaf(q,a+j*2.399,.12*(1-.6*t),.022*(1-.5*t),.2,.08,green,true);if(j>4&&(bloom||fruit))for(let k=0;k<2+Math.round(d*3);k++){let tip=add(q,rad(a+k*2.399,W*.15,h*.12));stem(q,tip,.002);for(let x=0;x<3;x++)ball(add(tip,rad(x*2.399,.013,.008)),.009,fruit?tan:[.67,.21,.67])}}if(bloom||fruit)ball(top,.018,fruit?tan:[.67,.21,.67])}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-vernonia-guadalupensis",
  "scientific": "Vernonia ×guadalupensis",
  "common": "Guadalupe Ironweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=VEGU",
  "morphology": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:264113-2 ; https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=134497",
  "notes": "RESUMABLE: parentage verified, exact hybrid dimension range and diagnostic morphology not independently sourced. Tentative intermediate silhouette only, not validated taxon portrait. Obtain hybrid field measurements and regional flora description, then rerun growth and profile validation. No colony mechanism assigned. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Vernonia ×guadalupensis",
    "habit": "Variable natural hybrid of V. baldwinii and V. lindheimeri",
    "reference": {
      "height": null,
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
        "Kew POWO",
        "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:264113-2"
      ],
      [
        "Flora of North America genus account",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=134497"
      ]
    ],
    "note": "RESUMABLE: parentage verified, exact hybrid dimension range and diagnostic morphology not independently sourced. Tentative intermediate silhouette only, not validated taxon portrait. Obtain hybrid field measurements and regional flora description, then rerun growth and profile validation. No colony mechanism assigned. Installation and calendar timing estimates; unknown dimensions null."
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Flowering",
    "fall": "Fruit / seed",
    "dry": "Dry"
  },
  "framing": "bounds",
  "ready": false,
  "triangleCounts": {
    "leafy": {
      "high": 2254,
      "medium": 1764,
      "low": 1274
    },
    "young": {
      "high": 16604,
      "medium": 13328,
      "low": 10052
    },
    "mature": {
      "high": 16604,
      "medium": 13328,
      "low": 10052
    },
    "fall": {
      "high": 16604,
      "medium": 13328,
      "low": 10052
    },
    "dry": {
      "high": 15036,
      "medium": 12152,
      "low": 9268
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 0,
    "profilePassed": false,
    "errors": [
      "Reference ranges missing or invalid; unknowns must be null; at least one measured range required"
    ],
    "method": "Repository validator functions evaluated in connector; CLI and browser not run."
  }
};
