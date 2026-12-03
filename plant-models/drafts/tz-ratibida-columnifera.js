// MIT original procedural prairie coneflower, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),P=[],N=[],C=[],T=Math.PI*2;
 let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),A=(a,b)=>a.map((x,i)=>x+b[i]),S=(a,b)=>a.map((x,i)=>x-b[i]),M=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],U=a=>M(a,1/(Math.hypot(...a)||1)),rad=(a,k,y=0)=>[Math.cos(a)*k,y,Math.sin(a)*k],shade=(c,k)=>c.map(x=>Math.max(0,Math.min(1,x*k)));
 function tri(a,b,c,col){const n=cross(S(b,a),S(c,a)),m=Math.hypot(...n);if(m<1e-12)return;for(const p of [a,b,c]){P.push(...p);N.push(...M(n,1/m));C.push(...col)}}
 function quad(a,b,c,e,col){tri(a,b,c,col);tri(a,c,e,col)}
 function tube(a,b,w,z,col,k=4){const v=U(S(b,a)),u=U(cross(v,Math.abs(v[1])>.92?[1,0,0]:[0,1,0])),s=cross(v,u),at=(p,r,i)=>A(p,A(M(u,r*Math.cos(i*T/k)),M(s,r*Math.sin(i*T/k))));for(let i=0;i<k;i++)quad(at(a,w,i),at(a,w,i+1),at(b,z,i+1),at(b,z,i),col)}
 const dry=stage==='dry',fall=stage==='fall',young=stage==='young',flower=stage==='mature'||young,green=fall?[.48,.49,.25]:[.29,.45,.20],stem=dry?[.49,.37,.24]:[.37,.44,.23],count=Math.round(2+([8,11,15][L]-2)*d),nodes=Math.round(3+([6,8,10][L]-3)*d),baseHeight=j(.45,.68);
 function blade(p,a,len,w,col){const u=rad(a,1),v=rad(a+Math.PI/2,1),mid=A(p,A(M(u,len*.5),[0,len*.13,0])),tip=A(p,A(M(u,len),[0,len*.20,0])),x=A(mid,M(v,w)),y=A(mid,M(v,-w));tri(p,x,tip,col);tri(p,tip,y,shade(col,.92));tri(p,tip,x,col);tri(p,y,tip,col)}
 function leaf(p,a,len,col){const tip=A(p,rad(a,len,.14*len));tube(p,tip,.0008,.00035,col,3);const lobes=[3,4,5][L];for(let i=0;i<lobes;i++){const t=(i+1)/(lobes+1),o=A(p,M(S(tip,p),t));for(const sign of [-1,1])blade(o,a+sign*.88,len*(.45-.24*t),len*.035,col)}blade(tip,a,len*.20,len*.027,col)}
 function head(p,a,kind){const size=j(.80,1.22),w=.008*size,h=.033*size,base=A(p,[0,.001,0]),top=A(base,[0,h,0]),k=[6,9,12][L],disk=kind==='bud'?[.32,.46,.18]:kind==='dry'?[.39,.29,.18]:[.38,.25,.13];
 tube(base,A(base,[0,h*.13,0]),w*.65,w,disk,k);tube(A(base,[0,h*.13,0]),A(base,[0,h*.85,0]),w,w*.80,disk,k);tube(A(base,[0,h*.85,0]),top,w*.80,.001,disk,k);
 if(kind==='bud')return;
 if(L>0){const rows=L===2?9:5,around=L===2?13:8;for(let row=0;row<rows;row++)for(let col=0;col<around;col++){const t=(row+.5)/rows,ang=col*T/around+row*.5,rr=w*(1-.2*t),o=A(base,rad(ang,rr,h*t)),tip=A(o,rad(ang,.0009*size,.001*size));tube(o,tip,.0008*size,.00025*size,shade(disk,j(.87,1.25)),3)}}
 if(kind==='dry')return;
 const petals=5+Math.floor(r()*3);for(let n=0;n<petals;n++){const ang=a+n*T/petals+j(-.1,.1),root=A(base,rad(ang,w*.74,.002)),len=j(.022,.036)*size,mid=A(root,rad(ang,len*.43,-len*.42)),end=A(root,rad(ang,len*.56,-len)),v=rad(ang+Math.PI/2,len*.14),vv=M(v,.65),yellow=shade([.97,.72,.08],j(.89,1.12));quad(root,A(mid,v),end,S(mid,v),yellow);quad(A(mid,v),A(end,vv),S(end,vv),S(mid,v),yellow);tri(root,end,A(mid,v),yellow);tri(root,S(mid,v),end,yellow);}
 }
 for(let i=0;i<count;i++){const a=i*2.39996+j(-.25,.25),base=rad(a,j(.012,.055)),h=baseHeight*j(.65,1.18),spread=j(.08,.23),at=t=>A(base,rad(a+.18*Math.sin(t*3),spread*t*t,h*t));let prev=base;for(let k=1;k<=9;k++){const p=at(k/9);tube(prev,p,.0025*(1-.70*(k-1)/9),.0025*(1-.70*k/9),stem,L===2?6:4);prev=p;}
 if(!dry){for(let k=0;k<nodes;k++){const t=.06+.52*k/(nodes-1);if(fall&&r()<.40)continue;leaf(at(t),a+k*2.399,j(.09,.15)*(1-.5*t),shade(green,j(.8,1.18)));}}
 if(flower||fall||dry){head(at(1),a,fall||dry?'dry':young&&i%2===0?'bud':'bloom');const branches=Math.round(1+([2,3,4][L]-1)*d);for(let b=0;b<branches;b++){const t=.32+.26*b/Math.max(1,branches-1),p=at(t),ang=a+(b%2?1:-1)*1.10,e=A(p,rad(ang,j(.10,.18),h*j(.25,.43)));tube(p,e,.0018,.0008,stem,4);if(!dry&&!fall)leaf(p,ang+.6,.075,green);head(e,ang,fall||dry?'dry':young&&b%2===0?'bud':'bloom');}}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-ratibida-columnifera",
  "scientific": "Ratibida columnifera",
  "common": "Mexican Hat",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=RACO3",
  "morphology": "https://rangeplants.tamu.edu/plant/upright-prairie-coneflower/",
  "notes": "Original procedural yellow-flowered straight-species expression for park planting. Basal and lower-stem finely divided leaves, branching stalks, elongate dark columnar disks and drooping yellow rays; enlarged details for landscape readability. Natural red-brown ray variation exists but is not represented in this park-focused model. Taprooted clustered habit; Texas A&M reports reproduction from seed or short underground stems. Seed recruitment may produce groups, but not a continuous groundcover; no colony-fill overlay recommended. Dry heads and stems retained illustratively, no fixed flowering calendar. Existing native palette eligibility retained, county-level BONAP audit not repeated.",
  "growthArchitecture": true,
  "architectureNote": "Development increases basal shoots, lower foliage nodes and flowering lateral branches. Short underground stems not explicitly modeled; no spread beyond saved footprint or new plant recruitment. Seasonal flowering independent of development.",
  "growthProfile": {
    "scientific": "Ratibida columnifera",
    "habit": "Taprooted upright branching perennial clump with divided lower foliage and elevated flower heads",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        1,
        1.5
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=RACO3"
      ],
      [
        "Texas A&M Plants of Texas Rangelands",
        "https://rangeplants.tamu.edu/plant/upright-prairie-coneflower/"
      ],
      [
        "Missouri Botanical Garden",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=277224"
      ],
      [
        "World Flora Online",
        "https://www.worldfloraonline.org/taxon/wfo-0000083837"
      ]
    ],
    "note": "Missouri Botanical Garden gives 1–3 ft height and 1–1.5 ft spread; preserve palette 2 x 1.5 ft target. Stock and two-year timing are design assumptions, not measured annual rates; flower timing not predicted."
  },
  "stageLabels": {
    "leafy": "Leafy clump",
    "young": "Buds and opening flowers",
    "mature": "Yellow flowers",
    "fall": "Dry seed heads",
    "dry": "Dormant stems"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 9120,
      "medium": 4488,
      "low": 2208
    },
    "young": {
      "high": 45306,
      "medium": 12948,
      "low": 4200
    },
    "mature": {
      "high": 73314,
      "medium": 20658,
      "low": 4638
    },
    "fall": {
      "high": 65050,
      "medium": 16344,
      "low": 2690
    },
    "dry": {
      "high": 60150,
      "medium": 13992,
      "low": 1568
    }
  },
  "tests": "75 base + 150 development cases passed with repository validator functions in connector evaluator; visual review pending."
};
