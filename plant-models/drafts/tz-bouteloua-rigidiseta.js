export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),P=[],N=[],C=[],pi=Math.PI;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,w,v,col,k=4){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u);for(let j=0;j<k;j++){const off=t=>add(mul(u,Math.cos(t)),mul(z,Math.sin(t))),x=off(j*2*pi/k),y=off((j+1)*2*pi/k),A=add(a,mul(x,w)),B=add(a,mul(y,w)),D=add(b,mul(x,v)),E=add(b,mul(y,v));tri(A,B,D,col);tri(B,E,D,col)}}
const lod=detail==='high'?2:detail==='medium'?1:0,dry=stage==='dry',fall=stage==='fall',young=stage==='young',green=dry?[.56,.45,.27]:fall?[.49,.49,.24]:[.26,.43,.19],head=dry||fall?[.72,.59,.36]:[.46,.34,.36];
function blade(base,angle,len,w){const d=[Math.cos(angle),0,Math.sin(angle)],u=[-d[2],0,d[0]],steps=[4,7,11][lod],curl=.6+r()*.5;let prev=null;for(let j=0;j<=steps;j++){let t=j/steps,m=add(base,add(mul(d,len*curl*t*t),[0,len*(Math.sin(t*1.8)*.76-.20*t*t),0])),width=w*(1-t)*(.7+.3*Math.sin(t*pi));let row=[add(m,mul(u,width)),add(m,[0,width*.3,0]),add(m,mul(u,-width))];if(prev)for(let k=0;k<2;k++){tri(prev[k],row[k],prev[k+1],green);tri(prev[k+1],row[k],row[k+1],green);tri(prev[k+1],row[k],prev[k],green);tri(row[k+1],row[k],prev[k+1],green)}prev=row}}
for(let i=0;i<Math.max(5,Math.round([24,45,75][lod]*(.25+.75*development)));i++){let a=r()*2*pi,rad=.035*Math.sqrt(r());blade([rad*Math.cos(a),0,rad*Math.sin(a)],a+r()-.5,(.065+r()*.065)*(young?.75:1),.0008+r()*.0004)}
if(stage!=='leafy')for(let i=0;i<Math.max(1,Math.round([5,8,12][lod]*(.24+.76*development)));i++){let a=r()*2*pi,d=[Math.cos(a),0,Math.sin(a)],base=mul(d,r()*.028),h=(.22+r()*.19)*(young?.65:1),lean=.025+r()*.045,at=t=>add(base,add(mul(d,lean*t*t),[0,h*t,0]));for(let j=0;j<8;j++)tube(at(j/8),at((j+1)/8),.0008,.00065,green,4);for(let j=1;j<=2;j++){let p=at(j*.23);tube(p,add(p,[0,.003,0]),.0011,.0011,[.26,.24,.16]);blade(p,a+j*2.1,.07+r()*.035,.001)}
let count=6+Math.floor(r()*3),side=a+r()*.5;for(let j=0;j<count;j++){if(dry&&r()<.35)continue;let p=at(.78+.21*j/(count-1)),ang=side+(r()-.5)*.55,dir=[Math.cos(ang),-.35,Math.sin(ang)],tip=add(p,mul(dir,.009));tube(p,tip,.00045,.00022,head);for(let k=0;k<4;k++){let b=add(p,mul(dir,.002+k*.0015)),fan=[-dir[2],0,dir[0]],axis=unit(add(dir,add(mul(fan,(k-1.5)*.55),[0,-.65,0]))),end=add(b,mul(axis,.0045));tube(b,end,.0011,.00025,head,4);for(let n=-1;n<=1;n++){let e=add(end,add(mul(axis,.0022),mul(fan,n*.0014)));tube(end,e,.00016,.00003,head,3)}if(lod===2)for(let n=0;n<3;n++)tube(b,add(b,add(mul(fan,(r()-.5)*.003),[0,-.002*r(),0])),.00009,.00002,[.73,.69,.55],3)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-bouteloua-rigidiseta",
  "scientific": "Bouteloua rigidiseta",
  "common": "Texas Grama",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BORI",
  "morphology": "Small tufted perennial, narrow curling basal blades, slender leafy culms with dark nodes, 6–8 short unilateral branches with bell-shaped clusters of 3–5 spikelets and three-awned lemmas. Sources: https://rangeplants.tamu.edu/plant/texas-grama/nggallery/slideshow https://fwbg.org/wp-content/uploads/2025/04/FNCT_1077-1352-Acor-Zanni.pdf https://www.npsot.org/posts/native-plant/bouteloua-rigidiseta/",
  "notes": "Original procedural interpretation; primary profile retained but not independently retrieved. Branch angles, colors, tuft density, enlarged awn thickness and dry retention are illustrative. Fine pubescence simplified or omitted at lower LOD. No imported assets.",
  "triangleCounts": {
    "leafy": {
      "high": 6300,
      "medium": 2340,
      "low": 672
    },
    "young": {
      "high": 24548,
      "medium": 10644,
      "low": 5272
    },
    "mature": {
      "high": 24548,
      "medium": 10644,
      "low": 5272
    },
    "fall": {
      "high": 24548,
      "medium": 10644,
      "low": 5272
    },
    "dry": {
      "high": 19948,
      "medium": 7732,
      "low": 3480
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
    "young": "Emerging heads",
    "mature": "Flowering",
    "fall": "Straw-colored seed heads",
    "dry": "Dormant remnant heads"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases basal blades and reproductive culms, preserving one-sided bell clusters and three-awned lemma approximation; counts illustrative.",
  "growthProfile": {
    "scientific": "Bouteloua rigidiseta",
    "habit": "Small tufted warm-season perennial with curling basal blades and short unilateral bell-like branches",
    "reference": {
      "height": [
        1.25,
        1.6666666666666667
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1,
      "initialHeight": 0.25,
      "initialSpread": 0.25,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Texas A&M Plants of Texas Rangelands",
        "https://rangeplants.tamu.edu/plant/texas-grama/"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/bouteloua-rigidiseta/"
      ]
    ],
    "note": "Texas A&M reports 15–20 inches overall height and small distinct clumps; NPSOT lists 1–2 ft spread. Target is the lower end of landscape spread range. Separate vertical foliage height is unverified (blade length does not establish foliage height). Stock sizes and time to target are editable estimates."
  }
};
