export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),P=[],N=[],C=[],pi=Math.PI;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,w,v,col,k){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u);for(let i=0;i<k;i++){let q=i*2*pi/k,t=(i+1)*2*pi/k,off=x=>add(mul(u,Math.cos(x)),mul(z,Math.sin(x))),A=add(a,mul(off(q),w)),B=add(a,mul(off(t),w)),D=add(b,mul(off(q),v)),E=add(b,mul(off(t),v));tri(A,B,D,col);tri(B,E,D,col)}}
const lod=detail==='high'?2:detail==='medium'?1:0,scale=stage==='young'?.48:1,wood=[.48,.47,.43],fruit=stage==='fall'||stage==='dry'||stage==='mature',flower=false;
function leaf(a,angle){let l=(.022+r()*.014)*[2.1,1.55,1.12][lod],w=l*.49,d=[Math.cos(angle),.15+r()*.6,Math.sin(angle)],u=[-Math.sin(angle),0,Math.cos(angle)],g=.8+r()*.2,col=[.13*g,.32*g,.12*g],mid=add(a,mul(d,l*.5)),tip=add(a,mul(d,l));let prev=a;for(let side of [-1,1]){prev=a;let steps=lod===2?8:lod===1?4:2;for(let j=1;j<=steps;j++){let t=j/steps,b=add(add(a,mul(d,l*t)),mul(u,side*w*Math.sin(pi*t)*(j%2?.85:1)));if(j===steps)b=tip;tri(mid,prev,b,col);tri(mid,b,prev,col);prev=b;}}}
function berry(a,col,rad){let top=add(a,[0,rad,0]),bot=add(a,[0,-rad,0]);for(let j=0;j<6;j++){let q=j*pi/3,t=(j+1)*pi/3,b=add(a,[rad*Math.cos(q),0,rad*Math.sin(q)]),c=add(a,[rad*Math.cos(t),0,rad*Math.sin(t)]);tri(top,c,b,col);tri(bot,b,c,col)}}
const woodAge=.35+.65*development;
for(let i=0;i<Math.max(1,Math.round(1+4*development));i++){let ang=i*2*pi/5+r()*.5,h=(2.9+r()*1.1)*scale,base=[(.09+.035*i)*Math.cos(ang),0,(.09+.035*i)*Math.sin(ang)],top=[.55*Math.cos(ang)*scale,h,.55*Math.sin(ang)*scale];const on=t=>add(add(base,mul(sub(top,base),t)),[Math.sin(pi*t)*.13*Math.cos(ang+.9)*scale,0,Math.sin(pi*t)*.13*Math.sin(ang+.9)*scale]);for(let k=0;k<5;k++){let t=k/5,u=(k+1)/5,rad=(.045+.009*i)*scale;tube(on(t),on(u),(rad*(1-t)+.012*scale)*woodAge,(rad*(1-u)+.012*scale)*woodAge,wood,10+lod);}
for(let j=0;j<Math.max(4,Math.round(12*(.36+.64*development)));j++){let t=.25+j*.06,a=on(t),q=ang+j*2.4,reach=(.35+.9*Math.sin(pi*t))*scale,b=add(a,[Math.cos(q)*reach,.35*scale,Math.sin(q)*reach]);tube(a,b,.018*scale*woodAge,.004*scale*woodAge,wood,5);
for(let k=0;k<Math.max(3,Math.round((9+lod)*(.45+.55*development)));k++){let f=(k+1)/(10+lod),c=add(a,mul(sub(b,a),f)),v=q+(k%2?1:-1)*(1+r()*.5),e=add(c,[Math.cos(v)*.32*scale,(.12+r()*.23)*scale,Math.sin(v)*.32*scale]);tube(c,e,.003,.001,wood,4);
for(let m=0;m<Math.max(4,Math.round((14+lod)*(.5+.5*development)));m++){let p=add(c,mul(sub(e,c),(m+1)/(15+lod)));leaf(p,v+(m%2?1:-1)*1.2);if(fruit&&m%4===0)for(let z=0;z<3;z++)berry(add(p,[.009*Math.cos(z*2.4),-.008,.009*Math.sin(z*2.4)]),[.92,.035,.025],[.012,.007,.0035][lod]);if(flower&&m%5===0){for(let n=0;n<4;n++)berry(add(p,[.003*Math.cos(n*pi/2),.004,.003*Math.sin(n*pi/2)]),[.94,.93,.82],.0018);}}
}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-ilex-vomitoria",
  "scientific": "Ilex vomitoria",
  "common": "Yaupon",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ILVO",
  "morphology": "Upright multi-stem evergreen, alternate small elliptic crenate leaves, gray bark, axillary pale flowers and red female drupes.",
  "notes": "Original artistic approximation: five unequal curved gray trunks, branch spacing and colors illustrative. Fruiting stages represent a pollinated female; dry retains evergreen foliage. Flowers and fruit simplified at all LODs. No imported assets. Revision 2: fuller distance-readable foliage or more varied frond structure; low-detail feature exaggeration is illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 344400,
      "medium": 149950,
      "low": 65900
    },
    "young": {
      "high": 344400,
      "medium": 149950,
      "low": 65900
    },
    "mature": {
      "high": 439440,
      "medium": 236350,
      "low": 143660
    },
    "fall": {
      "high": 439440,
      "medium": 236350,
      "low": 143660
    },
    "dry": {
      "high": 439440,
      "medium": 236350,
      "low": 143660
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "defaultMatureEquality": 30,
    "warnings": 0,
    "method": "120 additional juvenile cases and mature subset of base cases; exact mature comparisons across all five seasons and three LODs."
  },
  "stageLabels": {
    "leafy": "Evergreen foliage",
    "young": "Young shrub",
    "mature": "Mature fruiting female",
    "fall": "Female fruit",
    "dry": "Winter evergreen fruit"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds basal trunks, increases trunk and branch thickness, and expands branchlets and leaf sites. Fruiting appearance represents a pollinated female. Legacy young-stage geometry retained for compatibility; age is independent of the stage control.",
  "growthProfile": {
    "scientific": "Ilex vomitoria",
    "habit": "Upright evergreen shrub or small tree, single or multiple trunks",
    "reference": {
      "height": [
        12,
        20
      ],
      "spread": [
        10,
        15
      ],
      "foliage": null
    },
    "design": {
      "height": 16,
      "spread": 12,
      "initialHeight": 3,
      "initialSpread": 1.5,
      "heightYears": 12,
      "spreadYears": 15
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ilvo"
      ],
      [
        "Austin Watershed Protection",
        "https://www.austintexas.gov/watershed-protection/plant-guide/holly-yaupon"
      ]
    ],
    "note": "Austin lists 12–20 ft height and 10–15 ft spread. Wildflower Center reports larger specimens and usually up to 25 ft. Chosen target applies to straight species, not dwarf cultivars. Nursery size and timing are editable estimates; fruit requires a pollinated female."
  }
};
