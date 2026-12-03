// MIT — original procedural botanical mesh.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const H=21.336,W=13.716,d=Math.max(0,Math.min(1,development)),L=detail==="high"?3:detail==="medium"?2:1;
 let state=seed>>>0;const rnd=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],T=Math.PI*2,dry=stage==="dry",fall=stage==="fall",bloom=stage==="mature"||stage==="young",fruit=fall||dry,green=fall?[.49,.45,.22]:[.23,.43,.16],wood=dry?[.47,.35,.23]:[.32,.38,.19],tan=[.51,.36,.20],gold=[.98,.71,.04];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),mix=(a,b,t)=>add(a,mul(sub(b,a),t)),rad=(a,r,y=0)=>[r*Math.cos(a),y,r*Math.sin(a)];
 function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(let q of [a,b,c]){P.push(...q);N.push(...n);C.push(...col)}}
 function quad(a,b,c,e,col,two=false){tri(a,b,c,col);tri(a,c,e,col);if(two){tri(c,b,a,col);tri(e,c,a,col)}}
 function tube(o,axis,rows,col,k=4+L,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),rings=rows.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rings.length;j++)for(let i=0;i<k;i++)quad(rings[j-1][i],rings[j-1][(i+1)%k],rings[j][(i+1)%k],rings[j][i],col)}
 function stem(a,b,r,col=wood,end=.65){tube(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*end]],col)}
 function leaf(o,a,len,width,rise=.25,arch=.1,col=green,teeth=false){let prev;const side=rad(a+Math.PI/2,1),steps=L===1?2:L+2;for(let j=0;j<=steps;j++){let t=j/steps,w=width*Math.sin(Math.PI*t)*(teeth&&j%2===0?.75:1),mid=add(o,rad(a,len*t,len*(rise*t+arch*Math.sin(Math.PI*t)))),row=[add(mid,mul(side,w)),add(mid,[0,len*.025*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev){quad(prev[0],row[0],row[1],prev[1],col,true);quad(prev[1],row[1],row[2],prev[2],mul(col,.88),true)}prev=row}}
 function ball(o,r,col){tube(add(o,[0,-r,0]),[0,1,0],[[0,.1*r],[r,r],[2*r,.1*r]],col,4+L*2)}
 function head(o,r,n,col,disk){ball(o,r*.32,fruit?tan:disk);if(!fruit)for(let i=0;i<n;i++)leaf(add(o,rad(T*i/n,r*.2,r*.05)),T*i/n,r*.8,r*.13,-.13,.08,col)}
 let h=H*(.35+.65*d),w=W*(.35+.65*d),bark=[.35,.29,.23],col=fall?[.82,.67,.17]:[.37,.50,.18],young=stage==='young';
function thorn(o,a,len){let tip=add(o,rad(a,len,.05));stem(o,tip,len*.035,bark,.01);for(let k of [-1,1]){let q=mix(o,tip,.4);stem(q,add(q,rad(a+k*.9,len*.42,.025)),len*.022,bark,.01)}}
function pinnate(o,a,len){let end=add(o,rad(a,len,len*.16));stem(o,end,.0018,col);let n=L===1?3:L===2?4:5;for(let i=1;i<=n;i++){let q=mix(o,end,i/(n+1));for(let k of [-1,1])leaf(q,a+k*1.1,len*.22,len*.059,.07,.04,col)}leaf(end,a,len*.18,len*.042,.1,.03,col)}
function pod(o,a){let last=null;for(let j=0;j<=6+L;j++){let t=j/(6+L),p=add(o,rad(a+t*2.1,.10*t,-.34*t)),side=rad(a+t*2.1+Math.PI/2,.013*Math.sin(Math.PI*t)+.001),row=[add(p,side),sub(p,side)];if(last)quad(last[0],row[0],row[1],last[1],[.30,.16,.09],true);last=row}}
let root=[0,.012,0],fork=rad(rnd()*T,w*.028,h*.31),leader=add(fork,rad(rnd()*T,w*.045,h*.59));stem(root,fork,.38*(.4+.6*d),bark,.66);stem(fork,leader,.25*(.4+.6*d),bark,.08);for(let j=1;j<=4+Math.round(5*d);j++)thorn(mix(root,fork,j/(5+Math.round(5*d))),j*2.399,.15+.12*rnd());
let n=4+Math.round(d*(L===1?6:8));for(let i=0;i<n;i++){let t=(i+.5)/n,a=i*2.399+rnd()*.4,base=mix(fork,leader,t*.88),end=add(base,rad(a,w*(.22+.22*Math.sin(Math.PI*t)),h*(.07+.08*rnd())*(1-.5*t)));stem(base,end,.16*(1-.76*t)*(.5+.5*d),bark,.15);thorn(base,a+.8,.16);let kmax=2+Math.round(d*(L===1?1:2));for(let j=1;j<=kmax;j++){let u=j/kmax,q=mix(base,end,u),az=a+(j%2?1:-1)*(.65+rnd()*.4),tip=add(q,rad(az,w*.12*(1-.55*u),h*.08));stem(q,tip,.04*(1-.5*u),bark,.18);if(j%2===0)thorn(q,az,.12);for(let k=1;k<=1+L;k++){let o=mix(q,tip,k/(1+L)),phi=az+k*2.399,tw=add(o,rad(phi,w*.065,h*.05));stem(o,tw,.008,bark,.2);if(!dry){let c=L===1?3:4;for(let z=1;z<=c;z++){let p=mix(o,tw,z/c),a2=phi+z*2.399,len=L===1?.65:L===2?.32:.22;if(L>1&&z%2===0){let e=add(p,rad(a2,len,.025));stem(p,e,.002,col);for(let m of [-1,1])pinnate(mix(p,e,.7),a2+m*.8,len*.65)}else pinnate(p,a2,len);if(young&&z===c&&k%2===0)for(let x=0;x<3;x++)ball(add(p,rad(x*2.399,.012,.005)),.004,[.64,.65,.28])}}if(fruit&&j%2===0&&k===2)pod(tw,phi)}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-gleditsia-triacanthos",
  "scientific": "Gleditsia triacanthos",
  "common": "Honey Locust",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GLTR",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=gltr ; https://research.fs.usda.gov/feis/species-reviews/gletri",
  "notes": "WFC 30–75 ft height and comparable spread; existing 70 x 45 ft design retained. Wild thorny form, not thornless cultivar. Branched trunk thorns, feathery pinnate/bipinnate foliage, greenish flowers, long twisted brown pods, yellow fall color. USFS documents root suckers and seed recruitment, not a continuous lawn; no automatic thicket overlay. Leaflet clusters enlarged at low LOD; actual crown density and branch taper need visual review. Existing native eligibility unchanged, BONAP county maps not rechecked.",
  "architectureNote": "Development increases primary branches, laterals, twig and leaf clusters; seasons independent. Pods illustrative, not a calendar age or pollination prediction.",
  "growthArchitecture": true,
  "growthProfile": {
    "scientific": "Gleditsia triacanthos",
    "habit": "Large deciduous thorny tree with airy pinnate and bipinnate foliage",
    "reference": {
      "height": [
        30,
        75
      ],
      "spread": [
        30,
        75
      ],
      "foliage": null
    },
    "design": {
      "height": 70,
      "spread": 45,
      "initialHeight": 6,
      "initialSpread": 2,
      "heightYears": 25,
      "spreadYears": 30
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=gltr"
      ],
      [
        "US Forest Service FEIS",
        "https://research.fs.usda.gov/feis/species-reviews/gletri"
      ],
      [
        "US Forest Service Silvics",
        "https://research.fs.usda.gov/silvics/honeylocust"
      ]
    ],
    "note": "WFC 30–75 ft height and comparable spread; existing 70 x 45 ft design retained. Wild thorny form, not thornless cultivar. Branched trunk thorns, feathery pinnate/bipinnate foliage, greenish flowers, long twisted brown pods, yellow fall color. USFS documents root suckers and seed recruitment, not a continuous lawn; no automatic thicket overlay. Leaflet clusters enlarged at low LOD; actual crown density and branch taper need visual review. Existing native eligibility unchanged, BONAP county maps not rechecked. Installation and timing estimates, not observed rates."
  },
  "stageLabels": {
    "leafy": "Feathery green crown",
    "young": "Greenish flower clusters",
    "mature": "Mature summer foliage",
    "fall": "Yellow foliage and curled pods",
    "dry": "Thorny winter silhouette"
  },
  "framing": "bounds",
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 432454,
      "medium": 204540,
      "low": 13770
    },
    "young": {
      "high": 443974,
      "medium": 209148,
      "low": 15930
    },
    "mature": {
      "high": 432454,
      "medium": 204540,
      "low": 13770
    },
    "fall": {
      "high": 433318,
      "medium": 205308,
      "low": 14050
    },
    "dry": {
      "high": 6310,
      "medium": 4860,
      "low": 2170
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
