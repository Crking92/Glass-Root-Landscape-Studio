// Original procedural Texas sotol, MIT, meters Y-up.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rnd(),p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],hi=detail==='high',md=detail==='medium',young=stage==='young',dry=stage==='dry',scale=young?.55:r(.85,1.15);
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...q);c.push(...col)}}
function tube(a,b,ra,rb,col,k=8){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),at=(p,r,j)=>add(p,add(mul(u,r*Math.cos(j*6.283185/k)),mul(v,r*Math.sin(j*6.283185/k))));for(let j=0;j<k;j++){tri(at(a,ra,j),at(a,ra,j+1),at(b,rb,j+1),col);tri(at(a,ra,j),at(b,rb,j+1),at(b,rb,j),col)}}
tube([0,0,0],[0,.22*scale,0],.12*scale*(.4+.6*development),.10*scale*(.4+.6*development),[.36,.29,.19],12);
const count=Math.max(12,Math.round((hi?180:md?110:65)*(.24+.76*development))),steps=hi?24:md?14:9;
for(let i=0;i<count;i++){const f=i/(count-1),a=i*2.399963+r(-.12,.12),len=r(.55,.90)*scale*(.65+.35*f),spread=.16+.82*f,base=rad(a,.07*scale,.22*scale),col=dry&&f>.62?[.55,.45,.26]:[r(.26,.37),r(.40,.51),r(.23,.34)],side=rad(a+Math.PI/2,1,0);let prev;for(let j=0;j<=steps;j++){const t=j/steps,center=add(base,rad(a,len*spread*t**1.25,len*((1-.52*f)*t-(.12+.48*f)*t*t))),w=.011*scale*Math.sin(Math.PI*(.08+.92*t))+.0002,row=[add(center,mul(side,w)),add(center,[0,.0025*scale,0]),add(center,mul(side,-w))];if(prev){for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],col);tri(prev[k],row[k+1],prev[k+1],col);tri(prev[k],row[k+1],row[k],col);tri(prev[k],prev[k+1],row[k+1],col)}if(hi&&j>2&&j<steps-1){for(const k of [0,2])tri(prev[k],row[k],add(prev[k],add(mul(side,k===0?.003:-.003),rad(a,-.007,.001))),[.58,.51,.30])}}prev=row;}}
if(stage==='mature'||stage==='fall'||dry){const h=3.1*scale,stalk=dry?[.48,.37,.23]:[.47,.49,.28];tube([0,.22*scale,0],[.025,h,0],.025*scale,.009*scale,stalk,10);const clusters=Math.max(8,Math.round((hi?95:md?55:30)*(.45+.55*development)));for(let i=0;i<clusters;i++){const t=i/clusters,y=h*(.57+.42*t),a=i*2.399,reach=.065*scale*(1-.75*t),base=[.025*y/h,y,0],end=add(base,rad(a,reach,.025));tube(base,end,.002,.001,stalk,4);for(let j=0;j<(hi?6:md?4:2);j++){const q=add(end,rad(a+j*2.399,r(.004,.018),r(-.012,.012)));tube(q,add(q,[0,.008,0]),.003,.0015,stage==='mature'?[.79,.77,.51]:[.55,.44,.27],4)}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};}

export const metadata = {
  "id": "tz-dasylirion-texanum",
  "scientific": "Dasylirion texanum",
  "common": "Texas Sotol",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DATE3",
  "morphology": "Dense radial rosette of narrow toothed green leaves, short woody base, tall narrow flowering stalk.",
  "notes": "Original stylized geometry; marginal teeth enlarged, flowering clusters simplified; sex-specific flowers not differentiated. Stage labels illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 41784,
      "medium": 12344,
      "low": 4704
    },
    "young": {
      "high": 41784,
      "medium": 12344,
      "low": 4704
    },
    "mature": {
      "high": 47124,
      "medium": 14564,
      "low": 5444
    },
    "fall": {
      "high": 47124,
      "medium": 14564,
      "low": 5444
    },
    "dry": {
      "high": 47124,
      "medium": 14564,
      "low": 5444
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Leafy rosette",
    "young": "Young rosette",
    "mature": "Flowering",
    "fall": "Fruiting stalk",
    "dry": "Dry stalk"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases leaf number, woody base thickness and reproductive cluster density independently of seasonal stalk appearance. No inferred age at first flowering. Legacy young appearance retained for mature compatibility.",
  "growthProfile": {
    "scientific": "Dasylirion texanum",
    "habit": "Evergreen radial rosette, short woody base, tall narrow reproductive stalk",
    "reference": {
      "height": [
        9,
        15
      ],
      "spread": [
        3,
        4
      ],
      "foliage": [
        1.5,
        2.5
      ]
    },
    "design": {
      "height": 3.5,
      "spread": 3.5,
      "initialHeight": 1,
      "initialSpread": 1,
      "heightYears": 10,
      "spreadYears": 10
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/expert/show.php?frontpage=true&id=8571"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/sotol-texas"
      ]
    ],
    "note": "Wildflower Center distinguishes 1.5–2.5 ft leaf structure and 9–15 ft flower stalks; Austin lists 3–4 ft landscape height and spread. Chosen 3.5-by-3.5-ft landscape target follows Austin. Current renderer normalizes the entire mesh to a single object height; flowering stalks may be compressed in the Studio, and a manual height override scales the whole plant. Seasonal foliage/stalk heights need separate renderer calibration. Installation dimensions and durations are editable estimates, not flowering-age predictions."
  }
};
