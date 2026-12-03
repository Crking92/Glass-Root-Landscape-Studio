// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=0.9144000000000001,W=0.762,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.45+.55*d),w=W*(.4+.6*d),n=3+Math.round(9*d);function fl(o,a){let axis=rad(a,.9,.17);tube(o,axis,[[0,.002],[.012,.0035],[.023,.006],[.025,.006]], [.78,.39,.61],5+L*2);let q=add(o,rad(a,.025,.006));leaf(q,a,.008,.005,.5,.04,[.9,.56,.72]);for(let k of [-1,0,1])leaf(add(q,[0,-.003,0]),a+k*.44,.008,.003,-.15,.02,[.86,.45,.65])}for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.33*Math.sqrt(i/n),.008),top=add(base,rad(a,w*.04,h*(.77+.21*rnd()))),prev=base,m=5+Math.round(d*3);for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);tube(prev,sub(q,prev),[[0,.003*(1-.5*t)],[Math.hypot(...sub(q,prev)),.002*(1-.5*t)]],wood,4);prev=q;if(!dry&&t<.8)for(let k=0;k<2;k++)leaf(q,a+j*Math.PI/2+k*Math.PI,.11*(1-.55*t),.018*(1-.5*t),.2,.06,green,true)}if(bloom||fruit){let tip=add(top,[0,h*.20,0]);stem(top,tip,.0015);let count=5+Math.round(d*3);for(let j=0;j<count;j++){let t=j/count,q=mix(top,tip,t);for(let k=0;k<2;k++){let az=a+j*Math.PI/2+k*Math.PI,o=add(q,rad(az,.006,.003));stem(q,o,.001);if(fruit)tube(o,[0,1,0],[[0,.002],[.006,.003],[.009,.002]],tan,5);else fl(o,az)}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-physostegia-virginiana",
  "scientific": "Physostegia virginiana",
  "common": "Fall Obedient Plant",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=PHVI8",
  "morphology": "https://plants.ces.ncsu.edu/plants/physostegia-virginiana/ ; https://www.npsot.org/posts/native-plant/physostegia-virginiana/",
  "notes": "Rhizomes form expanding upright colonies and may be aggressive in moist beds. Recommend bounded upright fill 0/.2/.55/.8/1/1 as illustrative fractions, not rates. Square stems, opposite toothed leaves, four-ranked pink two-lipped flowers; seed recruitment not simulated. Original geometry; simplified enlarged reproductive details at LOD; existing native eligibility unchanged, BONAP county status not rechecked. Visual/browser review pending.",
  "architectureNote": "Development independently changes annual branches, rhizomatous shoots or grass tillers and leaf counts; season separate.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Physostegia virginiana",
    "habit": "Rhizomatous erect perennial with opposite leaves and terminal flower spikes",
    "reference": {
      "height": [
        3,
        4
      ],
      "spread": [
        0,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 2,
      "spreadYears": 4
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/physostegia-virginiana/"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/physostegia-virginiana/"
      ]
    ],
    "note": "Rhizomes form expanding upright colonies and may be aggressive in moist beds. Recommend bounded upright fill 0/.2/.55/.8/1/1 as illustrative fractions, not rates. Square stems, opposite toothed leaves, four-ranked pink two-lipped flowers; seed recruitment not simulated. Installation sizes and timing estimated; unknown ranges null."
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
      "high": 5376,
      "medium": 4224,
      "low": 1920
    },
    "young": {
      "high": 45480,
      "medium": 35472,
      "low": 18168
    },
    "mature": {
      "high": 45480,
      "medium": 35472,
      "low": 18168
    },
    "fall": {
      "high": 12072,
      "medium": 10512,
      "low": 7800
    },
    "dry": {
      "high": 7464,
      "medium": 7056,
      "low": 6648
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
