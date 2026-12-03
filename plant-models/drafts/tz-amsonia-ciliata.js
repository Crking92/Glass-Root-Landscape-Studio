export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),P=[],N=[],C=[],pi=Math.PI;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,w,v,col,k){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u);for(let i=0;i<k;i++){const q=i*2*pi/k,t=(i+1)*2*pi/k,off=x=>add(mul(u,Math.cos(x)),mul(z,Math.sin(x))),A=add(a,mul(off(q),w)),B=add(a,mul(off(t),w)),D=add(b,mul(off(q),v)),E=add(b,mul(off(t),v));tri(A,B,D,col);tri(B,E,D,col)}}
const lod=detail==='high'?2:detail==='medium'?1:0, sides=[4,5,7][lod],dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=stage==='mature',wood=dry?[.48,.36,.23]:[.29,.42,.18];
function blade(a,ang,l,w,col){const d=[Math.cos(ang),.34,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],steps=[2,3,5][lod];let prev=[a,a,a];for(let j=1;j<=steps;j++){const t=j/steps,mid=add(a,add(mul(d,l*t),[0,-l*.48*t*t,0])),v=w*Math.sin(pi*t),left=add(mid,add(mul(u,v),[0,-v*.35,0])),right=add(mid,add(mul(u,-v),[0,-v*.35,0]));for(const [x,y] of [[0,1],[1,2]]){const next=[left,mid,right];tri(prev[x],next[x],next[y],col);tri(prev[x],next[y],prev[y],col);tri(next[y],next[x],prev[x],col);tri(prev[y],next[y],prev[x],col)}prev=[left,mid,right]}}
function flower(a,ang){const d=unit([.32*Math.cos(ang),1,.32*Math.sin(ang)]),u=unit(cross(d,[1,0,0])),v=cross(d,u),b=add(a,mul(d,.007));tube(a,b,.0008,.0016,[.29,.39,.68],sides);const col=[.56+r()*.12,.70+r()*.1,.92];for(let k=0;k<5;k++){const q=ang+k*2*pi/5,rad=t=>add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),root=add(b,mul(rad(q),.001)),tip=add(b,add(mul(rad(q+.13),.0078),mul(d,.001))),L=add(b,mul(rad(q-.32),.0046)),R=add(b,mul(rad(q+.38),.0046)),ridge=add(b,add(mul(rad(q),.004),mul(d,.0006)));tri(root,L,ridge,col);tri(L,tip,ridge,col);tri(tip,R,ridge,col);tri(R,root,ridge,col);tri(root,ridge,L,col);tri(L,ridge,tip,col);tri(tip,ridge,R,col);tri(R,ridge,root,col)}tube(b,add(b,mul(d,.0007)),.0014,.0011,[.91,.94,.96],sides)}
const count=dc([13,21,30][lod],3);for(let i=0;i<count;i++){const ang=i*2.399963+r()*.35,rad=.035+.20*Math.sqrt(i/count),h=(.42+r()*.17)*(young?.65:1)*(1-.25*i/count),base=[rad*.18*Math.cos(ang),0,rad*.18*Math.sin(ang)],at=t=>add(base,[rad*Math.cos(ang)*t*t,h*t,rad*Math.sin(ang)*t*t]);let last=base;for(let j=1;j<=8;j++){const t=j/8,p=at(t);tube(last,p,.0022*(1-.65*(j-1)/8),.0022*(1-.65*t),wood,sides);last=p}
if(!dry){const leaves=dc([19,29,38][lod],7);for(let j=0;j<leaves;j++){const t=.12+.76*j/leaves,l=(.027+r()*.024)*(1-.38*t)*(young?.8:1),g=.8+r()*.2,col=fall?[.82*g,.63*g,.15*g]:[.22*g,.46*g,.19*g];blade(at(t),j*2.399963+ang,l,.0015+r()*.001,col)}}
if(bloom||fall||dry||young){const tip=at(1),n=dc([4,6,9][lod],2);for(let j=0;j<n;j++){const q=j*2.399963+ang,rr=.009+.026*Math.sqrt(j/n),p=add(tip,[rr*Math.cos(q),.012+r()*.023,rr*Math.sin(q)]);tube(at(.93),p,.0009,.00055,wood,sides);if(bloom)flower(p,q);else if(young)tube(p,add(p,[0,.007,0]),.0013,.0007,[.38,.48,.72],sides);else if(j%2===0){for(const sign of [-1,1]){const len=.07+r()*.045,end=add(p,[sign*.012*Math.cos(q),len,sign*.012*Math.sin(q)]),mid=add(p,[sign*.008*Math.cos(q),len*.5,sign*.008*Math.sin(q)]),col=dry?[.46,.30,.17]:[.49,.45,.22];tube(p,mid,.0012,.0016,col,sides);tube(mid,end,.0016,.00045,col,sides)}}}}
}return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}}

export const metadata={
  "id": "tz-amsonia-ciliata",
  "scientific": "Amsonia ciliata",
  "common": "Blue Amsonia",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AMCI",
  "morphology": "https://www.npsot.org/posts/native-plant/amsonia-ciliata/ ; https://missouriplants.com/Amsonia_ciliata_page.html ; https://plants.ces.ncsu.edu/plants/amsonia-ciliata/common-name/blue-star/",
  "notes": "Primary profile link retained; morphology corroborated by NPSOT and regional descriptions. Ascending clump, crowded alternate linear sessile leaves, terminal five-lobed pale blue tubular flowers, paired erect slender follicles and golden fall foliage. Artistic choices: stem counts, curved folded blades, simplified corolla and pods, retained winter stems; microscopic hairs omitted. No imported assets. NPSOT describes a clump-forming perennial; seed and crown division propagation do not demonstrate a continuous spreading mat. Penn State describes Amsonia crowns as semi-woody caudices. No colony-fill overlay recommended; golden fall foliage and winter dormancy illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 48960,
      "medium": 16296,
      "low": 4784
    },
    "young": {
      "high": 56520,
      "medium": 18816,
      "low": 5616
    },
    "mature": {
      "high": 71100,
      "medium": 25116,
      "low": 8112
    },
    "fall": {
      "high": 61140,
      "medium": 20076,
      "low": 6032
    },
    "dry": {
      "high": 15540,
      "medium": 5460,
      "low": 2080
    }
  },
  "tests": "75 base + 150 developmental cases and 75 exact mature-buffer comparisons passed; profile valid. Connector evaluator, visual/browser pending.",
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Young growth and buds",
    "mature": "Blue flowers",
    "fall": "Golden foliage and follicles",
    "dry": "Dry stems and follicles"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Adds shoots, narrow leaf nodes and terminal inflorescence positions with developmental age; preserves exact mature buffers. Seed recruitment is not simulated.",
  "growthProfile": {
    "scientific": "Amsonia ciliata",
    "habit": "Upright clump-forming herbaceous perennial with narrow leaves and terminal flower clusters",
    "reference": {
      "height": [
        2,
        3
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2,
      "initialHeight": 0.4,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/amsonia-ciliata/"
      ],
      [
        "Missouri Botanical Garden",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?basic=amsonia&isprofile=1&taxonid=276084"
      ],
      [
        "Penn State Extension",
        "https://extension.psu.edu/native-amsonia-for-the-home-garden"
      ]
    ],
    "note": "Missouri Botanical Garden gives 2–3 ft height and spread; existing 2 x 2 ft editable target retained. Stock and timing estimates, not observed annual rates. Existing regional eligibility unchanged; BONAP county map https://bonap.net/TDC/Image/Map?taxonType=Species&taxonId=1354&locationType=County&mapType=Normal located, colors not independently verified."
  }
};
