// Original procedural silver bluestem; no imported geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0; const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[], pi=Math.PI, lod=({high:0,medium:1,low:2})[detail]??0;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,t,col,k=4){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let j=0;j<k;j++){let ring=(p,w,i)=>add(p,add(mul(u,w*Math.cos(i*2*pi/k)),mul(v,w*Math.sin(i*2*pi/k))));let A=ring(a,r,j),B=ring(a,r,j+1),D=ring(b,t,j),E=ring(b,t,j+1);tri(A,B,D,col);tri(B,E,D,col)}}
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',leafy=stage==='leafy';
const green=dry?[.64,.52,.34]:fall?[.57,.55,.29]:[.30,.43,.22],stem=dry?[.65,.52,.34]:[.46,.52,.29],silver=dry?[.72,.65,.49]:young?[.67,.72,.55]:[.88,.87,.79];
function blade(base,a,len,w){let prev;for(let j=0;j<=6-lod;j++){let t=j/(6-lod),p=add(base,[Math.cos(a)*len*.74*t*t,len*(1.25*t-.78*t*t),Math.sin(a)*len*.74*t*t]),q=w*(1-t)*(.65+.35*Math.sin(pi*t)),side=[-Math.sin(a)*q,0,Math.cos(a)*q],row=[add(p,side),add(p,[0,q*.38,0]),sub(p,side)];if(prev)for(let k=0;k<2;k++){tri(prev[k],prev[k+1],row[k],green);tri(prev[k+1],row[k+1],row[k],green);tri(row[k],prev[k+1],prev[k],green);tri(row[k],row[k+1],prev[k+1],green)}prev=row}}
for(let i=0;i<Math.max(4,Math.round([48,30,16][lod]*(.25+.75*development)));i++){let a=rnd()*2*pi,r=rnd()*.13;blade([r*Math.cos(a),.005,r*Math.sin(a)],a,.22+rnd()*.30,.003+rnd()*.003)}
if(!leafy)for(let i=0;i<Math.max(1,Math.round([18,11,6][lod]*(.24+.76*development)));i++){let a=rnd()*2*pi,r=.025+rnd()*.10,h=(young?.48:.70)+rnd()*.32,lean=.04+rnd()*.15,base=[r*Math.cos(a),0,r*Math.sin(a)],mid=add(base,[Math.cos(a)*lean*.28,h*.43,Math.sin(a)*lean*.28]),top=add(base,[Math.cos(a)*lean,h,Math.sin(a)*lean]);tube(base,mid,.0025,.002,stem);tube(mid,top,.002,.0013,stem);blade(mid,a+1,.19+rnd()*.12,.004);let L=.10+rnd()*.08,end=add(top,[Math.cos(a)*.025,L,Math.sin(a)*.025]);tube(top,end,.0013,.0006,stem);
for(let j=0;j<[7,5,4][lod];j++){let t=(j+.3)/[7,5,4][lod],b=add(top,mul(sub(end,top),t)),ang=a+j*2.4,reach=.027*(1-t)+.009,tip=add(b,[Math.cos(ang)*reach,.045*(1-t)+.015,Math.sin(ang)*reach]);tube(b,tip,.0009,.0004,stem,3);
for(let k=1;k<=[7,5,3][lod];k++){let p=add(b,mul(sub(tip,b),k/[7,5,3][lod])),d=ang+k*2.4,q=add(p,[Math.cos(d)*.004,.008,Math.sin(d)*.004]);tube(p,q,.0015,.0004,silver,3);for(let m=0;m<[5,3,2][lod];m++){let z=d+m*2.4, hair=add(q,[Math.cos(z)*.0035,.005+ rnd()*.003,Math.sin(z)*.0035]);tube(p,hair,.00045,.00012,silver,3)}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-bothriochloa-laguroides",
  "scientific": "Bothriochloa laguroides",
  "common": "Silver Bluestem",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BOLA2",
  "morphology": [
    "Tufted grass with narrow blades, elevated culms and narrow silvery panicles of hairy spikelets."
  ],
  "notes": [
    "Wildflower Center profile link retained; not independently retrieved this run. Hair thickness, density and seasonal colors are artistic approximations."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 2112,
      "medium": 1080,
      "low": 448
    },
    "young": {
      "high": 35844,
      "medium": 8670,
      "low": 2200
    },
    "mature": {
      "high": 35844,
      "medium": 8670,
      "low": 2200
    },
    "fall": {
      "high": 35844,
      "medium": 8670,
      "low": 2200
    },
    "dry": {
      "high": 35844,
      "medium": 8670,
      "low": 2200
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
    "young": "Young panicles",
    "mature": "Silver panicles",
    "fall": "Fall",
    "dry": "Dry"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases basal blade count and flowering culms, retaining narrow hairy silver panicles and seasonal coloration.",
  "growthProfile": {
    "scientific": "Bothriochloa laguroides",
    "habit": "Warm-season tufted grass with narrow silvery hairy panicles; intended regional native subspecies torreyana",
    "reference": {
      "height": [
        0,
        4
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 1.5,
      "initialHeight": 0.5,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=BOLA2"
      ],
      [
        "Texas A&M Plants of Texas Rangelands, native subspecies torreyana",
        "https://rangeplants.tamu.edu/plant/silver-bluestem/"
      ]
    ],
    "note": "Wildflower Center reports up to about 4 ft, often shorter. Texas A&M describes native subspecies torreyana stems reaching about a meter or slightly more. Native and introduced subspecies exist; stable species-level palette ID/name retained, morphology intended for native torreyana only; county/subspecies nativity not reverified. Width and timing are design estimates, not measured limits or growth rates. No verified separate foliage height."
  }
};
