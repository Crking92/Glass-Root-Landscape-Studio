// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
const P=[],N=[],C=[],k={high:3,medium:2,low:1}[detail];let s=seed>>>0;const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,t)=>a.map(v=>v*t),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=a=>[Math.cos(a),0,Math.sin(a)];
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,w,v,col,m=4+k){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u);for(let j=0;j<m;j++){const ring=t=>add(mul(u,Math.cos(t)),mul(z,Math.sin(t))),p=ring(j*6.2831853/m),q=ring((j+1)*6.2831853/m),A=add(a,mul(p,w)),B=add(a,mul(q,w)),D=add(b,mul(p,v)),E=add(b,mul(q,v));tri(A,B,D,col);tri(B,E,D,col)}}
const dry=stage==='dry',fall=stage==='fall',green=fall?[.42,.48,.19]:[.23,.43,.15],stem=dry?[.49,.36,.21]:[.34,.43,.19],yellow=[.98,.77,.075];
function leaf(o,a,l){const d=rad(a),side=rad(a+Math.PI/2),end=add(o,add(mul(d,l),[0,l*.32,0]));let prev=[o,o,o];for(let j=1;j<=k*4;j++){const t=j/(k*4),mid=add(o,add(mul(sub(end,o),t),[0,.009*Math.sin(Math.PI*t),0])),w=.0045*Math.sin(Math.PI*t)*(j%2?.75:1),L=add(mid,mul(side,w)),R=add(mid,mul(side,-w));tri(prev[0],L,mid,green);tri(prev[0],mid,prev[1],green);tri(prev[0],prev[2],mid,green);tri(prev[2],R,mid,green);prev=[mid,L,R]}}
function bloom(o,a){const base=add(o,[0,.014,0]);tube(o,base,.003,.005,stem);if(fall||dry||stage==='young'){tube(base,add(base,[0,.018,0]),.005,.002,dry||fall?[.48,.32,.16]:green,4);return}for(let j=0;j<4;j++){const d=rad(a+j*Math.PI/2),side=rad(a+j*Math.PI/2+Math.PI/2);let last=[base,base];for(let h=1;h<=k*2;h++){const t=h/(k*2),mid=add(base,add(mul(d,.023*t),[0,.009*t*t,0])),w=.014*Math.sin(Math.PI*t*.82),L=add(mid,mul(side,w)),R=add(mid,mul(side,-w));tri(last[0],L,R,yellow);tri(last[0],R,last[1],yellow);last=[L,R]}}for(let j=0;j<8;j++){const p=add(base,mul(rad(j*Math.PI/4),.004));tube(p,add(p,[0,.008,0]),.0007,.0011,[.91,.58,.06],4)}tube(base,add(base,[0,.012,0]),.001,.002,[.35,.29,.08],4)}
for(let i=0;i<dc(5+5*k,2);i++){const a=i*2.39996+r()*.5,d=rad(a),h=.19+r()*.16,spread=.08+r()*.16;let prev=[0,0,0];const nodes=dc(8,4);for(let j=1;j<=nodes;j++){const t=j/nodes,p=add(mul(d,spread*t*t),[0,h*t,0]);tube(prev,p,.0025*(1-.7*(j-1)/nodes),.0025*(1-.7*t),stem);if(!dry){leaf(p,a+j*2.4,.025+r()*.036);if(j>3&&j%2===0){const tip=add(p,add(mul(rad(a+j),.035+r()*.035),[0,.045,0]));tube(p,tip,.0014,.0008,stem);leaf(tip,a+j+1,.035);if(stage!=='leafy'&&(stage!=='young'||j===nodes))bloom(tip,a+j)}}prev=p}if(stage!=='leafy')bloom(prev,a)}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-calylophus-berlandieri",
  "scientific": "Calylophus berlandieri",
  "common": "Berlandier's Sundrops",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CABE6",
  "morphology": "Multistem perennial with narrow sessile toothed leaves, four yellow petals, eight stamens and angular stigma; Wildflower Center specimen https://www.wildflower.org/herbaria/show.php?id=634",
  "notes": "Original procedural interpretation; branching, petal curvature, simplified buds and dry capsules, and seasonal retention are artistic approximations. No imported assets. Wildflower Center describes a bushy, sometimes woody-based perennial and documents seed/cutting propagation; its herbarium specimen 634 records a taproot. No demonstrated natural rooting-runner or rhizome colony mechanism, so no independent mat fill. NPSOT describes semi-evergreen foliage versus Wildflower Center deciduous; dry appearance illustrates stress or seasonal loss. Modern nomenclature requires review: Kew/GRIN recognize Oenothera capillifolia subsp. berlandieri as synonym-linked accepted taxon; preserve exact existing palette ID/name, no silent substitution. https://powo.science.kew.org/taxon/77133601-1",
  "triangleCounts": {
    "leafy": {
      "high": 12811,
      "medium": 6633,
      "low": 2438
    },
    "young": {
      "high": 13691,
      "medium": 7233,
      "low": 2798
    },
    "mature": {
      "high": 23211,
      "medium": 13353,
      "low": 6198
    },
    "fall": {
      "high": 14571,
      "medium": 7833,
      "low": 3158
    },
    "dry": {
      "high": 2680,
      "medium": 1740,
      "low": 980
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Budding",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increasing basal shoots, stem nodes and flowering laterals; exact original mature geometry retained.",
  "growthProfile": {
    "scientific": "Calylophus berlandieri",
    "habit": "Low bushy perennial herb or woody-based subshrub",
    "reference": {
      "height": [
        0.3333333333333333,
        1.6666666666666667
      ],
      "spread": [
        1,
        1
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=cabe6"
      ],
      [
        "Wildflower Center specimen",
        "https://www.wildflower.org/herbaria/show.php?id=634"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/oenothera-berlandieri/"
      ]
    ],
    "note": "Wildflower Center gives 4–20 inches height; NPSOT lists 1 ft spread. Retain editable 1.5 x 1.5 ft design envelope, not a maximum. Stock and timing estimated; BONAP county-level verification not repeated."
  },
  "growthArchitecture": true
};
