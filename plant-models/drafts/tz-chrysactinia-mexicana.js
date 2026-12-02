// Original procedural Damianita, MIT, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rnd(),p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],hi=detail==='high',md=detail==='medium',young=stage==='young',dry=stage==='dry',scale=young?.58:r(.85,1.15);
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...q);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,ra,rb,col,k=5){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),at=(p,r,j)=>add(p,add(mul(u,r*Math.cos(j*6.283185/k)),mul(v,r*Math.sin(j*6.283185/k))));for(let j=0;j<k;j++)quad(at(a,ra,j),at(a,ra,j+1),at(b,rb,j+1),at(b,rb,j),col)}
function leaf(b,a){const L=r(.008,.018)*scale,w=r(.0011,.002)*scale,u=rad(a,L,r(.003,.009)*scale),v=rad(a+Math.PI/2,w,0),m=add(b,mul(u,.48)),e=add(b,u),col=dry?[.38,.43,.22]:[r(.18,.28),r(.35,.48),r(.13,.23)];quad(b,add(m,v),e,sub(m,v),col);quad(b,sub(m,v),e,add(m,v),col)}
function head(b,a){const e=add(b,rad(a,.008,.022*scale));tube(b,e,.0008,.0006,[.35,.43,.20],4);tube(e,add(e,[0,.003,0]),.004,.005,[.53,.40,.09],8);if(dry)return;const k=hi?12:md?10:8;for(let j=0;j<k;j++){const a=j*6.283185/k,u=rad(a,1,0),v=rad(a+Math.PI/2,1,0),root=add(e,mul(u,.004)),m=add(e,add(mul(u,.010*scale),[0,.001,0])),tip=add(e,add(mul(u,.016*scale),[0,.002,0]));quad(root,add(m,mul(v,.0026)),tip,sub(m,mul(v,.0026)),[.99,.79,.06]);}for(let j=0;j<(hi?20:8);j++){const q=add(e,rad(j*2.399,.004*Math.sqrt(j/(hi?20:8)),.003));tube(q,add(q,[0,.0018,0]),.0007,.0005,[.94,.63,.05],3)}}
const count=Math.max(3,Math.round((hi?26:md?18:12)*(.25+.75*development))),branches=Math.max(2,Math.round((hi?7:md?5:4)*(.48+.52*development))),shoots=Math.max(2,Math.round((hi?4:md?3:2)*(.6+.4*development))),nodes=Math.max(3,Math.round((hi?12:md?9:7)*(.55+.45*development)));
for(let i=0;i<count;i++){const a=i*2.399+r(-.2,.2),f=r(.2,1),base=rad(a,r(.012,.045)*scale,0),end=rad(a,.22*f*scale,(.25-.11*f*f)*scale);tube(base,end,.0045*scale,.0018*scale,[.40,.32,.22],6);for(let j=0;j<branches;j++){const t=.15+.85*j/(branches-1),b=add(base,mul(sub(end,base),t)),az=a+(j%2?1:-1)*r(.5,1.7),tip=add(b,rad(az,r(.035,.085)*scale,r(.025,.075)*scale));tube(b,tip,.0017,.0007,[.36,.39,.20],4);for(let k=0;k<shoots;k++){const q=add(b,mul(sub(tip,b),(.2+.8*k/(shoots-1)))),phi=az+k*2.399,e=add(q,rad(phi,r(.012,.035)*scale,r(.012,.035)*scale));tube(q,e,.0007,.00035,[.33,.43,.19],3);for(let z=0;z<nodes;z++){const node=add(q,mul(sub(e,q),(z+.5)/nodes));leaf(node,phi+z*2.399)}if(stage!=='leafy'&&rnd()<(dry?.12:young?.15:stage==='fall'?.25:.48))head(e,phi)}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};}

export const metadata = {
  "id": "tz-chrysactinia-mexicana",
  "scientific": "Chrysactinia mexicana",
  "common": "Damianita",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CHME3",
  "morphology": "Low evergreen woody mound, narrow aromatic leaves and solitary yellow radiate flower heads.",
  "notes": "Original stylized foliage and composite heads; leaf dimensions and ray counts illustrative. Dry stage retains foliage.",
  "triangleCounts": {
    "leafy": {
      "high": 41080,
      "medium": 12276,
      "low": 3792
    },
    "young": {
      "high": 59896,
      "medium": 16600,
      "low": 5024
    },
    "mature": {
      "high": 98032,
      "medium": 24604,
      "low": 7136
    },
    "fall": {
      "high": 71488,
      "medium": 19268,
      "low": 5816
    },
    "dry": {
      "high": 43408,
      "medium": 12948,
      "low": 4032
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "Young plant",
    "mature": "Flowering",
    "fall": "Late flowering",
    "dry": "Dry heads"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds basal woody shoots, branching, secondary shoots and leaf nodes; yellow flowering heads remain seasonal. Counts illustrative.",
  "growthProfile": {
    "scientific": "Chrysactinia mexicana",
    "habit": "Low evergreen aromatic woody mound with narrow leaves and yellow composite heads",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1.5,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 1.25,
      "spread": 1.75,
      "initialHeight": 0.35,
      "initialSpread": 0.4,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=chme3"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/damianita"
      ]
    ],
    "note": "Wildflower Center describes 1–2 ft overall height; Austin lists 1 ft height and 1.5–2 ft spread. Chosen design target, initial stock and years are editable estimates. Seasonal young proportions retained for compatibility."
  }
};
