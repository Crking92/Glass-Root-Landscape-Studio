// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=2.4384,W=1.524,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.42+.58*d),w=W*(.45+.55*d),n=3+Math.round(5*d);
function compound(o,a,len){let end=add(o,rad(a,len,len*.28));stem(o,end,.0015);for(let j=1;j<=3;j++){let q=mix(o,end,j/4);for(let side of [-1,1])leaf(q,a+side*1.05,len*.36,len*.076,.12,.07,green,true)}leaf(end,a,len*.29,len*.065,.1,.05,green,true)}
function trumpet(o,a){let axis=rad(a,.6,-.45);tube(o,axis,[[0,.005],[.035,.012],[.06,.022],[.075,.029,.13]],gold,10+L*5,5);tube(add(o,rad(a,.045,-.034)),axis,[[0,.014],[.02,.020]],[.83,.42,.03],8)}
for(let i=0;i<n;i++){let a=i*2.399+rnd()*.4,base=rad(a,w*.035,.01),top=add(base,rad(a,w*(.14+.15*rnd()),h*(.72+.25*rnd()))),prev=base,m=5+Math.round(d*2);for(let j=1;j<=m;j++){let t=j/m,q=mix(base,top,t);stem(prev,q,.019*(1-.8*t),[.42,.31,.19]);prev=q;if(t>.26)for(let side of [-1,1]){let ang=a+j*1.7+side*1.05,tip=add(q,rad(ang,w*.13*(1-.4*t),h*.12));stem(q,tip,.006*(1-.5*t));if(!dry)for(let k=0;k<2;k++)compound(mix(q,tip,.5+.5*k),ang+k*1.57,.14);if((bloom||fruit)&&t>.56)for(let k=0;k<2+L;k++){let az=ang+k*2.399,o=add(tip,rad(az,.04,.03));stem(tip,o,.002);if(bloom)trumpet(o,az);else stem(o,add(o,rad(az,.035,-.16)),.005,tan,.45)}}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-tecoma-stans",
  "scientific": "Tecoma stans",
  "common": "Yellow Bells",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TEST",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=TEST ; https://rangeplants.tamu.edu/plant/yellow-bells/",
  "notes": "Native southwestern forms usually shorter than retained 8 ft design target; do not infer cultivar identity or county status. Long slender pods, yellow trumpets, opposite pinnate foliage. Seed and frost resprouting, no verified mat mechanism. Original procedural approximation; LOD simplification; no imported assets. Visual and browser review pending. Existing county status unchanged; BONAP maps not individually reverified.",
  "architectureNote": "Development changes actual shoot, branch and leaf counts; seasonal states independent.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Tecoma stans",
    "habit": "Irregular multistem deciduous shrub with pinnate leaves",
    "reference": {
      "height": [
        3,
        9
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 8,
      "spread": 5,
      "initialHeight": 0.5,
      "initialSpread": 0.5,
      "heightYears": 5,
      "spreadYears": 6
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=TEST"
      ],
      [
        "Texas A&M Rangelands",
        "https://rangeplants.tamu.edu/plant/yellow-bells/"
      ]
    ],
    "note": "Native southwestern forms usually shorter than retained 8 ft design target; do not infer cultivar identity or county status. Long slender pods, yellow trumpets, opposite pinnate foliage. Seed and frost resprouting, no verified mat mechanism. Installation and calendar timing estimates; unknown dimensions null."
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
      "high": 47824,
      "medium": 36384,
      "low": 24944
    },
    "young": {
      "high": 105424,
      "medium": 74272,
      "low": 47216
    },
    "mature": {
      "high": 105424,
      "medium": 74272,
      "low": 47216
    },
    "fall": {
      "high": 56784,
      "medium": 42528,
      "low": 28784
    },
    "dry": {
      "high": 11088,
      "medium": 7968,
      "low": 5360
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
