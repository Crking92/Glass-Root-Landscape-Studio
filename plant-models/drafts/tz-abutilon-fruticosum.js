// Original procedural geometry, MIT. No imported assets.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0; const rand=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[], add=(a,b)=>a.map((v,i)=>v+b[i]), mul=(a,k)=>a.map(v=>v*k), sub=(a,b)=>add(a,mul(b,-1)), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let normal=unit(cross(sub(b,a),sub(d,a)));for(const v of [a,b,d]){p.push(...v);n.push(...normal);c.push(...col)}}
const lod=detail==='high'?3:detail==='medium'?2:1, sides=lod+3, tau=2*Math.PI;
function connected(pts,radius,col,k=6){let prev;for(let j=0;j<pts.length;j++){const t=j/(pts.length-1),w=unit(sub(pts[Math.min(j+1,pts.length-1)],pts[Math.max(j-1,0)])),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),ring=Array.from({length:k},(_,a)=>add(pts[j],add(mul(u,radius(t)*Math.cos(a*2*Math.PI/k)),mul(v,radius(t)*Math.sin(a*2*Math.PI/k)))));if(prev)for(let a=0;a<k;a++){let b=(a+1)%k;tri(prev[a],prev[b],ring[b],col);tri(prev[a],ring[b],ring[a],col)}prev=ring;}}
function tube(a,b,r,t,col){let axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u);for(let i=0;i<sides;i++){let ring=j=>add(mul(u,Math.cos(j*tau/sides)),mul(v,Math.sin(j*tau/sides)));let x=ring(i),y=ring(i+1),A=add(a,mul(x,r)),B=add(a,mul(y,r)),C=add(b,mul(y,t)),D=add(b,mul(x,t));tri(A,B,C,col);tri(A,C,D,col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',scale=young?.57:1, green=fall?[.48,.49,.29]:[.39,.48,.34],wood=dry?[.46,.36,.24]:[.39,.40,.27];
function leaf(a,angle,L){let u=[Math.cos(angle),.24+rand()*.32,Math.sin(angle)],v=[-Math.sin(angle),0,Math.cos(angle)],base=add(a,mul(u,L*.28));tube(a,base,.0009,.0005,green);let center=add(base,mul(u,L*.42)),ring=[],steps=lod*6+6;for(let j=0;j<steps;j++){let t=j*tau/steps, x=Math.sin(t),y=Math.cos(t),long=.47+.53*y-.17*Math.max(0,-y)*Math.pow(1-Math.abs(x),4),width=x*.40*(1-.23*y)*(j%2?.91:1);ring.push(add(add(base,mul(u,L*long)),add(mul(v,L*width),[0,-L*.10*Math.abs(x),0])))}let shade=rand()*.09;let col=green.map(x=>x+shade);for(let j=0;j<steps;j++){let b=ring[j],d=ring[(j+1)%steps];tri(center,b,d,col);tri(center,d,b,col.map(x=>x*.86+.06))}if(lod>1)for(let j of [0,Math.floor(steps*.25),Math.floor(steps*.75)])tube(base,ring[j],.00035,.00012,[.56,.61,.43]);}
function flower(a,angle,fruit){let b=add(a,[.022*Math.cos(angle),.018,.022*Math.sin(angle)]);tube(a,b,.0008,.0006,green);if(fruit){let k=8;for(let j=0;j<k;j++){let t=j*tau/k,rad=[Math.cos(t),0,Math.sin(t)],q=add(b,mul(rad,.0031));tube(q,add(q,[0,.007,0]),.002,.0015,dry||fall?[.45,.32,.19]:green)}return}for(let j=0;j<5;j++){let t=j*tau/5+angle,u=[Math.cos(t),0,Math.sin(t)],v=[-u[2],0,u[0]],mid=add(b,add(mul(u,.006),[0,.002,0])),tip=add(b,add(mul(u,.010),[0,.004,0])),left=add(mid,mul(v,.004)),right=add(mid,mul(v,-.004)),col=[.98,.67+rand()*.12,.12];tri(b,left,mid,col);tri(b,mid,right,col);tri(mid,left,tip,col);tri(mid,tip,right,col);tri(b,mid,left,col);tri(b,right,mid,col);tri(mid,tip,left,col);tri(mid,right,tip,col);tri(b,add(b,mul(u,.004)),add(b,[0,-.003,0]),green)}tube(b,add(b,[0,.005,0]),.0012,.0018,[.96,.78,.23]);}
let count=dc(5+Math.floor(rand()*3),2);for(let i=0;i<count;i++){let angle=i*tau/count+rand()*.5,H=(.55+rand()*.30)*scale,R=(.13+rand()*.14)*scale,base=[.035*Math.cos(angle),0,.035*Math.sin(angle)],on=t=>add(base,[Math.cos(angle+.23*Math.sin(t*4))*R*t**1.7,H*t,Math.sin(angle+.23*Math.sin(t*4))*R*t**1.7]);connected(Array.from({length:8},(_,j)=>on(j/7)),t=>(.009+.002*(i%3))*(1-.86*t)*scale,wood,sides);const activeNodes=dc(7,3);for(let j=1;j<=activeNodes;j++){let t=j/activeNodes,at=on(t);if(j<1)continue;let az=angle+j*2.399; if(!dry&&(!fall||rand()>.35))leaf(at,az,(.045+rand()*.045)*scale*(1-t*.25));if(j>=Math.min(3,activeNodes)){let end=add(at,[Math.cos(az)*.16*scale*(1-t*.5),.11*scale,Math.sin(az)*.16*scale*(1-t*.5)]);tube(at,end,.0026*scale,.0007,wood);let nodes=dc(lod+2,2);for(let k=1;k<=nodes;k++){let q=add(at,mul(sub(end,at),k/nodes)),dir=az+k*2.399;if(!dry&&(!fall||rand()>.48))leaf(q,dir,(.032+rand()*.038)*scale);if((stage==='mature'&&rand()<.45)||(fall&&rand()<.40)||(dry&&rand()<.22))flower(q,dir,stage!=='mature'||rand()<.12);}}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata={
  "id": "tz-abutilon-fruticosum",
  "scientific": "Abutilon fruticosum",
  "common": "Indian Mallow",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ABFR3",
  "morphology": [
    "Branched perennial with woody base, alternate cordate serrate leaves, gray pubescence and solitary five-petaled yellow-orange flowers.",
    "Regional flora supports 6–9 carpels: https://fwbg.org/wp-content/uploads/2025/04/FNCT_0618-1076-Fab-Zygo.pdf",
    "Fruit and leaf morphology corroborated by https://www.worldfloraonline.org/taxon/wfo-0000511912"
  ],
  "notes": [
    "Original artistic approximation: matte gray-green colors substitute for microscopic hairs; eight fruit segments, branching density, leaf angles and seasonal retention are illustrative. Flowers simplified; no calendar phenology implied.",
    "Continuous main stems; species-specific basal form and fuller foliage. Display proportions illustrative.",
    "Taprooted woody-based perennial with multiple stems; seed propagation documented by Wildflower Center. No evidence of stolon/rhizome mat or continuous colony formation; no colony fill recommended. Leaf loss in dry stage illustrative, not guaranteed winter response."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 16080,
      "medium": 10860,
      "low": 4000
    },
    "young": {
      "high": 16080,
      "medium": 10860,
      "low": 4000
    },
    "mature": {
      "high": 20463,
      "medium": 14065,
      "low": 5963
    },
    "fall": {
      "high": 13980,
      "medium": 9312,
      "low": 4392
    },
    "dry": {
      "high": 3204,
      "medium": 2490,
      "low": 1848
    }
  },
  "tests": "75 base and 150 developmental checks passed; 75 exact mature buffer comparisons passed; profile schema valid. Numerical connector validation, visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Adds basal stems, main-stem nodes, lateral branches and leaf-bearing nodes as development increases, retaining exact mature geometry. Seed recruitment not simulated.",
  "growthProfile": {
    "scientific": "Abutilon fruticosum",
    "habit": "Taprooted, woody-based, multiple-stemmed perennial subshrub with much-branched upper stems",
    "reference": {
      "height": [
        2,
        3
      ],
      "spread": [
        2,
        5
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2.5,
      "initialHeight": 0.6,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ABFR3"
      ],
      [
        "SAWS Garden Style San Antonio",
        "https://www.gardenstylesanantonio.com/plants/indian-mallow/"
      ]
    ],
    "note": "Wildflower Center gives 2–3 ft typical height and taproot; SAWS garden listing gives 3–6 ft height and 2–5 ft width. Retain current 3 ft x 2.5 ft palette target rather than a biological maximum. Installation stock and three-year timing are editable estimates, not field data. Existing regional eligibility unchanged; BONAP county map not independently rechecked."
  }
};
