export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const R=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296), D={high:3,medium:2,low:1}[detail]||2;
const p=[],n=[],c=[], add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=cross(sub(b,a),sub(d,a));if(Math.hypot(...v)<1e-12)return;v=unit(v);for(const x of [a,b,d]){p.push(...x);n.push(...v);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,r,t,col,k=4){let u=unit(sub(b,a)),v=unit(cross(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cross(u,v);for(let j=0;j<k;j++){let q=i=>add(mul(v,Math.cos(i*2*Math.PI/k)),mul(w,Math.sin(i*2*Math.PI/k)));let x=q(j),y=q(j+1);quad(add(a,mul(x,r)),add(a,mul(y,r)),add(b,mul(y,t)),add(b,mul(x,t)),col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',flower=stage!=='leafy',scale=young?.72:1;
const green=dry?[.66,.55,.36]:fall?[.51,.49,.27]:[.32,.46,.34],stem=dry||fall?[.58,.45,.28]:[.39,.48,.30];
function blade(a,ang,len,h,w,col){let side=[-Math.sin(ang),0,Math.cos(ang)],last;for(let j=0;j<=D+3;j++){let t=j/(D+3),mid=add(a,[Math.cos(ang)*len*t*t,h*Math.sin(t*2.05),Math.sin(ang)*len*t*t]),width=w*(1-t)*(.65+.35*Math.sin(Math.PI*t));let pair=[add(mid,mul(side,width)),add(mid,[0,width*.3,0]),add(mid,mul(side,-width))];if(last){quad(last[0],last[1],pair[1],pair[0],col);quad(last[1],last[2],pair[2],pair[1],mul(col,.86));quad(pair[0],pair[1],last[1],last[0],col);quad(pair[1],pair[2],last[2],last[1],mul(col,.86))}last=pair}}
function tuft(a,male){for(let j=0;j<Math.max(2,Math.round((3+D*2)*(.45+.55*development)));j++){let ang=R()*Math.PI*2;blade(a,ang,(.045+R()*.09)*scale,(.045+R()*.085)*scale,.0013+R()*.0012,mul(green,.83+R()*.25))}
if(!flower||R()>(young?.25:.65))return;
if(male){let h=(.11+R()*.11)*scale,ang=R()*6.283,tip=add(a,[Math.cos(ang)*.018,h,Math.sin(ang)*.018]);tube(a,tip,.0013,.00065,stem);let branches=2+Math.floor(R()*2);for(let j=0;j<branches;j++){let root=add(tip,[0,-j*.014,0]),theta=ang+j*1.7,dir=[Math.cos(theta),.22,Math.sin(theta)],end=add(root,mul(dir,.023+R()*.012));tube(root,end,.0008,.00035,stem);for(let k=0;k<4+D;k++){let b=add(root,mul(sub(end,root),(k+.4)/(4+D))),v=add(b,[0,-.005,0]);tube(b,v,.0016,.00045,dry||fall?[.66,.49,.28]:[.53,.55,.30],3);if(!dry&&!fall&&!young)tube(v,add(v,[0,-.0025,0]),.00065,.0004,[.86,.73,.37],3)}}}
else{let b=add(a,[0,.025+R()*.015,0]);tube(a,b,.0015,.001,stem);for(let j=0;j<3;j++){let theta=j*2.094+R()*.3,root=add(b,[Math.cos(theta)*.003,0,Math.sin(theta)*.003]),mid=add(root,[0,.004,0]),end=add(mid,[Math.cos(theta)*.002,.004,Math.sin(theta)*.002]);tube(root,mid,.001,.003,dry||fall?[.61,.43,.25]:[.45,.52,.29],5);tube(mid,end,.003,.0005,dry||fall?[.61,.43,.25]:[.45,.52,.29],5)}}}
const male=R()<.5;tuft([0,0,0],male);
for(let i=0;i<Math.max(2,Math.round((3+D*2)*(.24+.76*development)));i++){let angle=i*2.399+R()*.4,prev=[0,.003,0];for(let j=1;j<=Math.max(2,Math.round((3+D)*(.42+.58*development)));j++){let dist=j*(.035+R()*.018)*scale,ang=angle+(R()-.5)*.35,a=[Math.cos(ang)*dist,.003,Math.sin(ang)*dist];tube(prev,a,.0017,.0013,stem);tuft(a,male);prev=a}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-bouteloua-dactyloides",
  "scientific": "Bouteloua dactyloides",
  "common": "Buffalograss",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BODA2",
  "morphology": "https://www.wildflower.org/gallery/species.php?id_plant=BODA2",
  "notes": "Original low stoloniferous sod patch with connected nodes, fine arching gray-green blades, seed-selected male or female individual; male elevated unilateral short racemes, female low clustered bur-like heads. Wildflower Center verified male record: https://www.wildflower.org/gallery/result.php?id_image=28047 . Dimensions, density, colors and stage transitions illustrative; no cultivar claim.",
  "triangleCounts": {
    "leafy": {
      "high": 22212,
      "medium": 9352,
      "low": 3100
    },
    "young": {
      "high": 23800,
      "medium": 10480,
      "low": 3558
    },
    "mature": {
      "high": 30872,
      "medium": 14344,
      "low": 6016
    },
    "fall": {
      "high": 27050,
      "medium": 12184,
      "low": 4786
    },
    "dry": {
      "high": 27050,
      "medium": 12184,
      "low": 4786
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Vegetative sod",
    "young": "Early growth",
    "mature": "Flowering",
    "fall": "Autumn sod",
    "dry": "Dormant straw"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases radial stolons, rooted nodes and blades per tuft. Seed-selected male and female reproductive structures and mature sod geometry preserved; patch expansion illustrative.",
  "growthProfile": {
    "scientific": "Bouteloua dactyloides",
    "habit": "Low warm-season stoloniferous sod-forming grass with fine curly leaves",
    "reference": {
      "height": [
        0.25,
        1
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 0.5,
      "spread": 2,
      "initialHeight": 0.167,
      "initialSpread": 0.35,
      "heightYears": 1,
      "spreadYears": 2
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=BODA2"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/bouteloua-dactyloides/"
      ]
    ],
    "note": "Wildflower Center gives 3–12 inches unmowed; NC State confirms stolons and describes 4–8 inch height and 6–12 inch clump width. Colony spread is not bounded by that clump width. Two-foot design patch is an adjustable coverage allowance. Installation size and durations are illustrative, not measured growth or a mowing simulation."
  }
};
