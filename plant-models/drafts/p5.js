// Original procedural mesh, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[];
const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),mix=(a,b,t)=>add(mul(a,1-t),mul(b,t)),unit=a=>mul(a,1/Math.hypot(...a));
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-12)return;n=mul(n,1/m);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
const [sides,leafStride,pairs,florets]={high:[8,1,7,14],medium:[5,2,5,8],low:[3,2,3,5]}[detail];
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=stage==='mature'||fall;
function tube(a,b,r0,r1,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.95?[1,0,0]:[0,1,0])),v=cross(d,u);const ring=(p,r,k)=>add(p,add(mul(u,r*Math.cos(k*2*Math.PI/sides)),mul(v,r*Math.sin(k*2*Math.PI/sides))));for(let k=0;k<sides;k++)quad(ring(a,r0,k),ring(a,r0,k+1),ring(b,r1,k+1),ring(b,r1,k),col.map(x=>x*(.86+.14*k/sides)));}
const bark=[.37,.32,.26],twig=[.40,.23,.17],tips=[];
// Irregular low crown, two dominant leaning axes and four smaller basal shoots.
const stems=Math.max(2,Math.round(2+4*development)),laterals=Math.max(2,Math.round(2+3*development)),shoots=Math.max(2,Math.round(2+2*development)),nodes=Math.max(4,Math.round(4+6*development)),woodAge=.45+.55*development;
for(let i=0;i<stems;i++){let a=[.2,2.7,4.3,1.4,5.5,3.5][i]+(rnd()-.5)*.35,dx=Math.cos(a),dz=Math.sin(a),h=(i<2?.69:.46)+rnd()*.12,reach=(i<2?.28:.39)+rnd()*.08,base=[dx*.035,0,dz*.035],at=t=>add(base,[dx*reach*t*t,h*t,dz*reach*t*t]),rad=(i<2?.014:.008)*woodAge;
for(let j=0;j<5;j++)tube(at(j/5),at((j+1)/5),rad*(1-j/5)* (j===0?1.4:1)+.001,rad*(1-(j+1)/5)+.001,bark);
for(let k=0;k<laterals;k++){let t=.18+k*.15,p=at(t),ang=a+(k%2?1:-1)*(.65+rnd()*.65),len=.19+.12*rnd(),end=add(p,[Math.cos(ang)*len,.13+.12*rnd(),Math.sin(ang)*len]),mid=mix(p,end,.55);tube(p,mid,.0045*(1-t)+.001,.0025,bark);tube(mid,end,.0025,.001,twig);
for(let j=0;j<shoots;j++){let b=mix(mid,end,.12+j*.26),az=ang+(j%2?1:-1)*(.6+rnd()*.6),tip=add(b,[Math.cos(az)*(.09+.06*rnd()),.07+.06*rnd(),Math.sin(az)*(.09+.06*rnd())]);tube(b,tip,.0015,.00055,twig);tips.push([b,tip,az]);}
}tips.push([at(.8),at(1),a]);}
// Adapt starter folded blade rows into tiny paired leaflets on pinnate leaves.
function leaflet(p,d,len,w,col){let u=unit(d),v=unit(cross(u,[0,1,0])),mid=add(p,mul(u,len*.52)),end=add(p,mul(u,len)),l=add(mid,mul(v,w)),r=add(mid,mul(v,-w)),ridge=add(mid,[0,w*.35,0]);for(const [a,b,c] of [[p,l,ridge],[l,end,ridge],[end,r,ridge],[r,p,ridge]]){tri(a,b,c,col);tri(c,b,a,col.map(x=>x*.85));}}
for(let i=0;i<tips.length;i++){let [b,e,az]=tips[i];if(!dry)for(let j=0;j<nodes;j+=leafStride){let p=mix(b,e,(j+1)/(nodes+1)),a=az+(j%2?1:-1)*1.3,d=[Math.cos(a),.25,Math.sin(a)],len=young?.020:.030,end=add(p,mul(d,len)),v=[-Math.sin(a),0,Math.cos(a)],col=fall?[.40,.43,.19]:[.17,.37,.17];tube(p,end,.00035,.0002,col);for(let k=0;k<pairs;k++){let x=mix(p,end,(k+1)/(pairs+1));for(let sign of [-1,1])leaflet(x,add(mul(v,sign),mul(d,.35)),.0062*(1-.25*k/pairs),.0019,col);}leaflet(end,d,.005,.0018,col);}
if(bloom||dry){let len=.025+(i%3)*.006,top=add(e,[0,len,0]);tube(e,top,.0008,.00035,twig);for(let j=0;j<florets;j++){let t=(j+.5)/florets,a=j*2.399,p=add(mix(e,top,t),[Math.cos(a)*.004,0,Math.sin(a)*.004]),col=dry?[.44,.32,.20]:fall?[.47,.18,.47]:[.55,.19,.69],w=dry?.0018:.0035,dir=[Math.cos(a),.35,Math.sin(a)];leaflet(p,dir,w*2,w*.65,col);if(!dry)leaflet(add(p,[0,.001,0]),[Math.cos(a+.5),.8,Math.sin(a+.5)],w*1.5,w*.55,[.68,.30,.78]);}}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "p5",
  "scientific": "Dalea frutescens",
  "common": "Black Dalea",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DAFR2",
  "morphology": "Deciduous thornless mounding shrub to about 0.9 m, gray-brown stems, reddish fine twigs, alternate pinnate leaves with tiny leaflets and terminal purple flower heads.",
  "notes": "Wildflower Center verified. Six basal stems, flare, branching angles and scaffold heights are illustrative interpretations, not measured species averages. Simplified pea florets, leaf counts and seasonal colors; no imported assets. Woody topology shared across LODs; dormant visual inspection pending. Owner foliage revision: four secondary shoots per lateral, ten compound-leaf sites per shoot and slightly larger paired leaflets; low-detail foliage density increased. Dormant crown retained.",
  "triangleCounts": {
    "leafy": {
      "high": 174720,
      "medium": 63840,
      "low": 40320
    },
    "young": {
      "high": 174720,
      "medium": 63840,
      "low": 40320
    },
    "mature": {
      "high": 204960,
      "medium": 81228,
      "low": 51156
    },
    "fall": {
      "high": 204960,
      "medium": 81228,
      "low": 51156
    },
    "dry": {
      "high": 19488,
      "medium": 11424,
      "low": 7056
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Vegetative mound",
    "young": "New foliage",
    "mature": "Purple flowering heads",
    "fall": "Late bloom",
    "dry": "Dormant woody crown"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds basal woody axes, lateral branches, secondary shoots and compound leaf sites; original fuller mature foliage and dormant crown preserved.",
  "growthProfile": {
    "scientific": "Dalea frutescens",
    "habit": "Low branching thornless deciduous shrub with fine pinnate foliage",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        3,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2.5,
      "spread": 3,
      "initialHeight": 0.6,
      "initialSpread": 0.6,
      "heightYears": 4,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=DAFR2"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/dalea-black"
      ]
    ],
    "note": "Wildflower Center reports height up to 3 ft; Austin lists 1–3 ft height and representative 3-ft spread. Chosen target and installation dimensions and timing are editable design estimates."
  }
};
