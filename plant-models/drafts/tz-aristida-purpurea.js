export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),P=[],N=[],C=[],tau=2*Math.PI;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col);}}
function tube(a,b,r,t,col,k=3){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){let ring=j=>add(mul(u,Math.cos(tau*j/k)),mul(v,Math.sin(tau*j/k)));let x=ring(i),y=ring(i+1),A=add(a,mul(x,r)),B=add(a,mul(y,r)),D=add(b,mul(x,t)),E=add(b,mul(y,t));tri(A,B,D,col);tri(B,E,D,col);}}
const lod={high:0,medium:1,low:2}[detail],dry=stage==='dry',fall=stage==='fall',young=stage==='young',leafy=stage==='leafy',green=dry?[.63,.49,.29]:fall?[.48,.47,.25]:[.32,.46,.24],head=dry?[.68,.52,.32]:fall?[.53,.32,.24]:young?[.43,.48,.28]:[.43,.23,.38];
const radial=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
for(let i=0;i<Math.max(5,Math.round([100,65,35][lod]*(.22+.78*development)));i++){let a=rand()*tau,L=(.09+rand()*.16)*(young?.8:1),base=radial(a,rand()*.045,0),prev=base;let steps=[8,5,3][lod];for(let j=1;j<=steps;j++){let t=j/steps,pt=add(base,radial(a+.35*t*t,L*.72*t*t,L*(Math.sin(t*1.8)*.85)));tube(prev,pt,.0013*(1-(j-1)/steps)+.00025,.0013*(1-t)+.00015,green,3);prev=pt;}}
if(!leafy){for(let i=0;i<Math.max(1,Math.round([23,15,8][lod]*(.24+.76*development)));i++){let a=rand()*tau,h=(.28+rand()*.23)*(young?.72:1),base=radial(a,rand()*.04,0),lean=.035+rand()*.06;let axis=t=>add(base,radial(a,lean*t*t,h*t-.025*t*t*t));for(let j=0;j<6;j++)tube(axis(j/6),axis((j+1)/6),.0015,.0011,green);
for(let j=0;j<[5,4,3][lod];j++){let t=.62+j*.075,b=axis(t),ang=a+j*2.4,tip=add(b,radial(ang,.018+rand()*.035,.035-rand()*.025));tube(b,tip,.00065,.0004,head);
for(let k=0;k<[3,2,2][lod];k++){if(dry&&rand()<.25)continue;let root=add(b,mul(sub(tip,b),.45+.25*k)),p=add(root,radial(ang+k*1.8,.008+rand()*.009,.009));tube(root,p,.00045,.00035,head);let end=add(p,radial(ang,.004,.009));tube(p,end,.0014,.0004,head);tube(p,add(p,radial(ang+.4,.002,.006)),.0011,.00015,head);let len=(.032+rand()*.028)*(young?.45:1);for(let m=-1;m<=1;m++){let az=ang+m*2.05,mid=add(end,radial(az,len*.45,len*.24)),last=add(end,radial(az,len*.93,len*(m===0?.15:-.18)));tube(end,mid,m===0?.00065:.00048,.00035,head);tube(mid,last,.00035,.00007,head);}}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}

export const metadata = {
  "id": "tz-aristida-purpurea",
  "scientific": "Aristida purpurea",
  "common": "Purple Threeawn",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ARPU9",
  "morphology": "https://rangeplants.tamu.edu/plant/purple-threeawn/",
  "notes": "Texas A&M and USDA NRCS https://www.nrcs.usda.gov/plantmaterials/txpmcpg13613.pdf confirm tufted narrow rolled basal blades, sparse nodding panicles, unequal glumes and three divergent awns. Wildflower Center link retained but not independently retrieved. Artistic approximations: enlarged awn thickness, simplified glumes, culm density and seasonal retention; no variety claim.",
  "triangleCounts": {
    "leafy": {
      "high": 4800,
      "medium": 1950,
      "low": 630
    },
    "young": {
      "high": 24948,
      "medium": 9330,
      "low": 3654
    },
    "mature": {
      "high": 24948,
      "medium": 9330,
      "low": 3654
    },
    "fall": {
      "high": 24948,
      "medium": 9330,
      "low": 3654
    },
    "dry": {
      "high": 20628,
      "medium": 8196,
      "low": 3276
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
    "young": "Emerging panicles",
    "mature": "Purple three-awned heads",
    "fall": "Bronze seedheads",
    "dry": "Dry tuft"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases rolled basal blades and reproductive culms, preserving three divergent awns per modeled floret and narrow nodding panicles. Counts illustrative.",
  "growthProfile": {
    "scientific": "Aristida purpurea",
    "habit": "Dense tuft of fine rolled basal leaves with narrow nodding panicles and three spreading awns",
    "reference": {
      "height": [
        1,
        1.6666666666666667
      ],
      "spread": null,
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
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=arpu9"
      ],
      [
        "Texas A&M Plants of Texas Rangelands",
        "https://rangeplants.tamu.edu/plant/purple-threeawn/"
      ]
    ],
    "note": "Wildflower Center describes typical 12–20 inch stature and separately lists culms 25–70 cm; Texas A&M gives up to 20 inches and describes a perennial. Wildflower Center duration field says annual, conflicting with Texas A&M. Use the regional perennial interpretation without modeling lifespan. Separate foliage height and clump width not verified; 1-ft design width, initial stock and timing are editable estimates."
  }
};
