// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=1.6764000000000001,W=1.3716000000000002,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let n=5+Math.round(17*d),h=H*(.48+.52*d),w=W*(.45+.55*d),col=dry?tan:green;for(let i=0;i<n;i++){let a=i*2.399+rnd()*.3,base=rad(a,w*.17*Math.sqrt(i/n),.008);for(let j=0;j<3+L;j++){let az=a+j*.7,len=w*(.29+.2*rnd());leaf(base,az,len,.025+.012*rnd(),.20+.2*rnd(),.65+.25*rnd(),col)}if((bloom||fruit)&&i%2===0){let top=add(base,rad(a,w*.10,h*(.64+.25*rnd()))),mid=mix(base,top,.5);stem(base,mid,.006,col);stem(mid,top,.004,col);for(let k=0;k<3;k++)leaf(mix(base,top,.28+.16*k),a+k*2.399,w*.28,.032,.2,.4,col);let racemes=2+(rnd()>.6?1:0);for(let j=0;j<racemes;j++){let az=a+j*T/racemes,end=add(top,rad(az,.05,.18)),prev=top,m=7+L*2;for(let k=1;k<=m;k++){let t=k/m,q=mix(top,end,t);stem(prev,q,.003,fruit?tan:green);prev=q;if(t<.3){ball(q,.005,fruit?tan:[.40,.38,.23]);if(bloom)stem(q,add(q,rad(az+k,.008,.004)),.0008,[.54,.23,.49])}else for(let side of [-1,1])ball(add(q,rad(az+side*1.1,.005)),.003,fruit?tan:[.77,.43,.12])}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-tripsacum-dactyloides",
  "scientific": "Tripsacum dactyloides",
  "common": "Eastern Gamagrass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TRDA3",
  "morphology": "https://rangeplants.tamu.edu/plant/eastern-gamagrass/ ; https://www.wildflower.org/plants/result.php?id_plant=TRDA3 ; https://weedid.missouri.edu/weedinfo.cfm?weed_id=120",
  "notes": "Thick rhizomes enlarge tussock; no unbounded stolon mat. Lower pistillate joints and upper paired staminate spikelets distinct. Foliage height not separately sourced; WFC reports broader height variation than Texas A&M. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Tripsacum dactyloides",
    "habit": "Robust warm-season bunchgrass with thick rhizomes",
    "reference": {
      "height": [
        3,
        6
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 5.5,
      "spread": 4.5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 5
    },
    "sources": [
      [
        "Texas A&M Rangelands",
        "https://rangeplants.tamu.edu/plant/eastern-gamagrass/"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=TRDA3"
      ],
      [
        "Mizzou WeedID",
        "https://weedid.missouri.edu/weedinfo.cfm?weed_id=120"
      ]
    ],
    "note": "Thick rhizomes enlarge tussock; no unbounded stolon mat. Lower pistillate joints and upper paired staminate spikelets distinct. Foliage height not separately sourced; WFC reports broader height variation than Texas A&M. Installation and calendar timing estimates; unknown dimensions null."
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
      "high": 4224,
      "medium": 2640,
      "low": 1408
    },
    "young": {
      "high": 34188,
      "medium": 24648,
      "low": 14506
    },
    "mature": {
      "high": 34188,
      "medium": 24648,
      "low": 14506
    },
    "fall": {
      "high": 33138,
      "medium": 23676,
      "low": 14006
    },
    "dry": {
      "high": 33138,
      "medium": 23676,
      "low": 14006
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
