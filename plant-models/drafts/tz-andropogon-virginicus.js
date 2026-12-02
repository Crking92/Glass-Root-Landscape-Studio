export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[], tau=2*Math.PI, d=detail==='high'?2:detail==='medium'?1:0;
const dry=stage==='dry',fall=stage==='fall',rep=dry||fall||stage==='mature',young=stage==='young';
const green=[.46,.56,.22], straw= dry?[.67,.43,.19]:fall?[.77,.48,.18]:[.59,.56,.29], base= dry||fall?straw:green;
const add=(a,b,c,col)=>{let u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);if(l<1e-12)return;n=n.map(x=>x/l);for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}};
const shift=(p,a,r,y=0)=>[p[0]+Math.cos(a)*r,p[1]+y,p[2]+Math.sin(a)*r];
const rod=(a,b,w,col,flat=1)=>{let k=d+3;for(let i=0;i<k;i++){let p=tau*i/k,q=tau*(i+1)/k;const pt=(v,t,r)=>[v[0]+Math.cos(t)*r,v[1],v[2]+Math.sin(t)*r*flat];let A=pt(a,p,w),B=pt(a,q,w),D=pt(b,p,w*.65),E=pt(b,q,w*.65);add(A,D,B,col);add(B,D,E,col)}};
const blade=(o,a,len,w,rise,col)=>{let last;const steps=4+d*2;for(let i=0;i<=steps;i++){let t=i/steps,p=shift(o,a,len*t*.72,len*(rise*t-.65*t*t)),ww=w*(1-t)*(.7+.3*Math.sin(Math.PI*t));let l=shift(p,a+Math.PI/2,ww/2),r=shift(p,a-Math.PI/2,ww/2),m=[p[0],p[1]+ww*.23,p[2]];if(last){for(const [x,y,z] of [[last[0],l,last[1]],[last[1],l,m],[last[1],m,last[2]],[last[2],m,r]]){add(x,y,z,col);add(z,y,x,col)}}last=[l,m,r]}};
const count=Math.max(3,Math.round([15,26,42][d]*(.24+.76*development)));for(let i=0;i<count;i++){let a=rnd()*tau,r=.065*Math.sqrt(rnd()),o=shift([0,0,0],a,r),h=(.68+rnd()*.44)*(young?.55:stage==='leafy'?.76:1),lean=.035+rnd()*.12,az=a+(rnd()-.5);const at=t=>shift(o,az,lean*t*t,h*t);
let col=base.map(x=>x*(.85+rnd()*.15));for(let j=0;j<5;j++)rod(at(j/5),at((j+1)/5),.0024*(1-j*.09),col,.6);
for(let j=0;j<Math.max(2,Math.round((dry?3:5)*(.55+.45*development)));j++){let t=.025+j*.12;blade(at(t),az+j*2.4,.16+rnd()*.19,.0035+rnd()*.002, .85+rnd()*.35,col)}
if(!rep)continue;
for(let j=0;j<3+d;j++){let t=.45+j*.49/(2+d),p=at(t),b=az+j*2.39,tip=shift(p,b,.025+rnd()*.035,.065+rnd()*.035);rod(p,tip,.0014,straw,.65);
let sheath=shift(tip,b,.006,.027);blade(tip,b,.035,.004,1.45,straw);rod(tip,sheath,.0022,straw,.55);
for(let k=0;k<2+(d===2?1:0);k++){let angle=b+k*2.1,root=shift(tip,angle,.003,.012),end=shift(root,angle,.006,.023);rod(root,end,.00065,straw);for(let n=0;n<5+d*2;n++){let t=n/(5+d*2),p=root.map((v,i)=>v+(end[i]-v)*t),ha=angle+n*2.4;let cream=dry?[.78,.72,.56]:[.92,.88,.74];if(dry&&rnd()<.4)continue;for(let z=0;z<2+d;z++){let aa=ha+z*2.1,q=shift(p,aa,.003+rnd()*.004,.004+rnd()*.005);let l=shift(p,aa+1.57,.00045);add(p,l,q,cream);add(q,l,p,cream)}let aw=shift(p,ha,.003,.012);add(p,shift(p,ha+1.57,.00025),aw,straw);}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-andropogon-virginicus",
  "scientific": "Andropogon virginicus",
  "common": "Broomsedge Bluestem",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ANVI2",
  "morphology": [
    "Texas A&M https://rangeplants.tamu.edu/plant/broomsedge-bluestem/ confirms narrow blades, flattened bases, erect branching culms, sheathed hairy seedheads and 0.6–1.2 m height.",
    "Oklahoma State https://extension.okstate.edu/programs/plant-id/plant-profiles/broomsedge-bluestem confirms orange-brown winter foliage and cream fuzzy racemes with straight awns."
  ],
  "notes": [
    "Primary profile listed but not independently retrieved in this run; supplemental sources verified.",
    "Original artistic approximations: tuft density, branching, folded blade geometry, spathe and hair geometry, stage colors. No county nativity assertion."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 14700,
      "medium": 6760,
      "low": 2550
    },
    "young": {
      "high": 14700,
      "medium": 6760,
      "low": 2550
    },
    "mature": {
      "high": 88830,
      "medium": 24856,
      "low": 7140
    },
    "fall": {
      "high": 88830,
      "medium": 24856,
      "low": 7140
    },
    "dry": {
      "high": 63378,
      "medium": 18431,
      "low": 5510
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Young growth",
    "mature": "Seedheads",
    "fall": "Orange autumn",
    "dry": "Standing dormant"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases basal tillers and blade sites per culm, preserving flattened bases, sheathed hairy reproductive branches and orange dormant coloration.",
  "growthProfile": {
    "scientific": "Andropogon virginicus",
    "habit": "Upright warm-season bunchgrass with flattened basal sheaths, branched culms and sheathed hairy racemes",
    "reference": {
      "height": [
        2,
        4
      ],
      "spread": [
        1,
        2
      ],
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
        "Texas A&M Plants of Texas Rangelands",
        "https://rangeplants.tamu.edu/plant/broomsedge-bluestem/"
      ],
      [
        "NC State Extension (Anatherum virginicum)",
        "https://plants.ces.ncsu.edu/plants/anatherum-virginicum/common-name/beard-grass/"
      ]
    ],
    "note": "Texas A&M reports 24–48 inch stature; NC State gives 2–4 ft height and 1–2 ft width. Retain existing palette scientific name despite synonym usage. Separate foliage height unknown. Installation sizes and time to target are editable design estimates, not measured annual rates."
  }
};
