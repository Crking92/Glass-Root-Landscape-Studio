// Original procedural mesh, MIT, meters Y-up.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rnd(),p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],hi=detail==='high',md=detail==='medium',dry=stage==='dry',scale=stage==='young'?.65:r(.85,1.15);
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...x);n.push(...q);c.push(...col)}}
function quad(a,b,d,e,col){tri(a,b,d,col);tri(a,d,e,col)}
function tube(a,b,ra,rb,col,k=5){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),at=(p,r,j)=>add(p,add(mul(u,r*Math.cos(j*6.283185/k)),mul(v,r*Math.sin(j*6.283185/k))));for(let j=0;j<k;j++)quad(at(a,ra,j),at(a,ra,j+1),at(b,rb,j+1),at(b,rb,j),col)}
const green=dry?[.46,.40,.25]:[.28,.46,.19];
function leaf(b,a,L){const side=rad(a+Math.PI/2,1,0),col=[r(.22,.34),r(.40,.53),r(.15,.25)];let prev;for(let j=0;j<=8;j++){const t=j/8,m=add(b,rad(a,L*.85*t,L*(.65*t-.40*t*t))),w=L*.12*Math.sin(Math.PI*t)+.0001,row=[add(m,mul(side,w)),add(m,[0,.002*Math.sin(Math.PI*t),0]),sub(m,mul(side,w))];if(prev)for(let k=0;k<2;k++){quad(prev[k],row[k],row[k+1],prev[k+1],col);quad(prev[k+1],row[k+1],row[k],prev[k],col)}prev=row}}
function head(b,a){tube(b,add(b,[0,.005,0]),.006,.009,green,8);const center=add(b,[0,.005,0]);for(let j=0;j<(hi?45:md?24:12);j++){const q=add(center,rad(j*2.399,.009*Math.sqrt(j/(hi?45:md?24:12)),.002));tube(q,add(q,[0,.003,0]),.0013,.0008,dry||stage==='fall'?[.37,.28,.15]:[.87,.53,.05],3)}if(dry||stage==='fall')return;for(let j=0;j<8;j++){const phi=a+j*Math.PI/4,u=rad(phi,1,0),v=rad(phi+Math.PI/2,1,0),root=add(center,mul(u,.008)),m=add(center,mul(u,.021)),tip=add(center,mul(u,.031)),left=add(m,mul(v,.007)),right=sub(m,mul(v,.007)),col=[.99,.80,.045];quad(root,left,tip,right,col);for(let k=-1;k<=1;k++){const q=add(tip,mul(v,k*.004));tri(m,add(q,mul(v,-.002)),add(q,mul(u,.003)),col);tri(m,add(q,mul(u,.003)),add(q,mul(v,.002)),col)}}}
const basal=Math.max(5,Math.round((hi?42:md?26:16)*(.25+.75*development))),stems=Math.max(1,Math.round((hi?13:md?9:6)*(.23+.77*development)));
for(let i=0;i<basal;i++)if(!dry)leaf(rad(i*2.399,r(.005,.045),.008),i*2.399,r(.08,.19)*scale);
for(let i=0;i<stems;i++){const a=i*2.399+r(-.2,.2),H=r(.35,.65)*scale,R=r(.05,.20)*scale,base=rad(a,.025,0),end=add(base,rad(a,R,H));if(stage==='leafy')continue;tube(base,end,.0025,.0009,green,6);for(let j=1;j<=Math.round(1+2*development);j++){const q=add(base,mul(sub(end,base),j*.17));if(!dry){leaf(q,a+j*2.399,r(.045,.085)*scale);leaf(q,a+j*2.399+Math.PI,r(.045,.085)*scale)}}head(end,a)}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};}

export const metadata = {
  "id": "tz-coreopsis-lanceolata",
  "scientific": "Coreopsis lanceolata",
  "common": "Lanceleaf Coreopsis",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COLA5",
  "morphology": "Basal lanceolate foliage, opposite lower stem leaves, long flowering stems, yellow eight-rayed heads with toothed tips.",
  "notes": "Original stylized mesh; ray teeth and disk florets simplified; fall seed heads illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 2688,
      "medium": 1664,
      "low": 1024
    },
    "young": {
      "high": 12386,
      "medium": 7244,
      "low": 4312
    },
    "mature": {
      "high": 12386,
      "medium": 7244,
      "low": 4312
    },
    "fall": {
      "high": 11554,
      "medium": 6668,
      "low": 3928
    },
    "dry": {
      "high": 3874,
      "medium": 1548,
      "low": 600
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Basal foliage",
    "young": "Young flowering",
    "mature": "Flowering",
    "fall": "Seed heads",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases basal leaf number, flowering stems and stem leaf pairs independently of seasonal flowering. Legacy early-flowering proportions preserved.",
  "growthProfile": {
    "scientific": "Coreopsis lanceolata",
    "habit": "Clumping perennial with basal foliage and upright flowering stalks; can form colonies",
    "reference": {
      "height": [
        1,
        2
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 1.75,
      "spread": 1.5,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=COLA5"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/coreopsis-lanceolata/"
      ]
    ],
    "note": "Wildflower Center describes 1–2 ft height; NC State reports 1–3 ft height and 1–2 ft spread. Height includes flowering stalks. Design target, stock dimensions and timing are editable estimates; self-seeding and new colony recruitment are not simulated."
  }
};
