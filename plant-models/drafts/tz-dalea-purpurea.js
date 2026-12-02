// Original procedural purple prairie clover, MIT, Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rnd(),p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],hi=detail==='high',md=detail==='medium',dry=stage==='dry',scale=stage==='young'?.65:r(.85,1.15);
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...q);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,ra,rb,col,k=5){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),at=(p,r,j)=>add(p,add(mul(u,r*Math.cos(j*6.283185/k)),mul(v,r*Math.sin(j*6.283185/k))));for(let j=0;j<k;j++)quad(at(a,ra,j),at(a,ra,j+1),at(b,rb,j+1),at(b,rb,j),col)}
const green=dry?[.43,.35,.22]:[.29,.46,.23];
function leaflet(b,a,L){const u=rad(a,L,.003),v=rad(a+Math.PI/2,L*.14,0),m=add(b,mul(u,.48)),e=add(b,u),col=[r(.22,.33),r(.40,.52),r(.17,.25)];quad(b,add(m,v),e,sub(m,v),col);quad(b,sub(m,v),e,add(m,v),col)}
function leaf(b,a){const L=r(.035,.065)*scale,e=add(b,rad(a,L,.012));tube(b,e,.00065,.00025,green,3);for(let j=1;j<=2;j++){const q=add(b,mul(sub(e,b),j*.32));for(const sign of [-1,1])leaflet(q,a+sign*.9,L*.44)}leaflet(e,a,L*.38)}
function spike(b){const L=r(.035,.065)*scale,tip=add(b,[0,L,0]);tube(b,tip,.006*scale,.003*scale,dry||stage==='fall'?[.43,.31,.19]:[.43,.49,.25],8);const levels=hi?16:md?11:7,k=hi?9:md?6:4,band=r(.18,.68);for(let j=0;j<levels;j++){const t=(j+.5)/levels;for(let i=0;i<k;i++){const a=i*6.283185/k+j*1.2,q=add(b,rad(a,.0055*scale*(1-.35*t),L*t)),e=add(q,rad(a,.003*scale,.002));const bloom=!dry&&stage!=='fall'&&Math.abs(t-band)<.24; tube(q,e,.0015,.0007,bloom?[.65,.23,.67]:t<band?[.46,.33,.24]:[.48,.43,.27],4);if(bloom){const side=rad(a+Math.PI/2,.0022,0),top=add(e,rad(a,.002,.0025)),col=[r(.65,.85),r(.22,.35),r(.65,.82)];quad(e,add(top,side),add(top,[0,.002,0]),sub(top,side),col);tube(e,add(e,rad(a,.003,.001)),.00035,.00055,[.94,.69,.16],3)}}}}
const stems=Math.max(2,Math.round((hi?13:md?9:6)*(.25+.75*development))),nodes=Math.max(3,Math.round((hi?10:md?8:6)*(.55+.45*development)));
for(let i=0;i<stems;i++){const a=i*2.399+r(-.25,.25),H=r(.35,.75)*scale,R=r(.04,.20)*scale,base=rad(a,.018,0),end=add(base,rad(a,R,H));tube(base,end,.0022,.0009,green,6);for(let j=1;j<=nodes;j++){const t=j/(nodes+1),q=add(base,mul(sub(end,base),t));if(!dry)leaf(q,a+j*2.399)}if(stage!=='leafy')spike(end);if(i%3===0){const q=add(base,mul(sub(end,base),.45)),e=add(q,rad(a+.8,.12*scale,.22*scale));tube(q,e,.0014,.0006,green,5);if(!dry)for(let j=1;j<=Math.round(2+2*development);j++)leaf(add(q,mul(sub(e,q),j/(Math.round(2+2*development)+1))),a+j*2.399);if(stage!=='leafy')spike(e)}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};}

export const metadata = {
  "id": "tz-dalea-purpurea",
  "scientific": "Dalea purpurea",
  "common": "Purple Prairie Clover",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DAPU5",
  "morphology": "Upright herbaceous stems, alternate pinnate leaves with five narrow leaflets, terminal cylindrical spikes with purple florets opening upward.",
  "notes": "Original stylized mesh; floret geometry and bloom band simplified, seasonal stages illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 4106,
      "medium": 2322,
      "low": 1236
    },
    "young": {
      "high": 35210,
      "medium": 11826,
      "low": 4020
    },
    "mature": {
      "high": 34778,
      "medium": 11874,
      "low": 3988
    },
    "fall": {
      "high": 25130,
      "medium": 8850,
      "low": 3156
    },
    "dry": {
      "high": 21230,
      "medium": 6666,
      "low": 2012
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young flowering",
    "mature": "Flowering spikes",
    "fall": "Seed spikes",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases basal shoot count, pinnate leaf sites and lateral leafy nodes. Terminal flowering spikes retain seasonal behavior. Legacy early-flowering proportions preserved.",
  "growthProfile": {
    "scientific": "Dalea purpurea",
    "habit": "Upright perennial forb with wiry leafy stems and terminal flower spikes",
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
      "spread": 1.25,
      "initialHeight": 0.4,
      "initialSpread": 0.3,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=DAPU5"
      ],
      [
        "Missouri Botanical Garden",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=280337"
      ],
      [
        "USDA Forest Service",
        "https://research.fs.usda.gov/feis/species-reviews/dalpur"
      ]
    ],
    "note": "Missouri Botanical Garden gives 1–3 ft height and 1–1.5 ft spread. USDA describes variable branching and height of 8–35 inches. Selected target, installation size and growth timing are editable design estimates; underground root development not simulated."
  }
};
