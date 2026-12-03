// MIT original procedural species draft. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const d=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,P=[],N=[],C=[],T=2*Math.PI;let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,w,y)=>[Math.cos(a)*w,y,Math.sin(a)*w],mix=(a,b,t)=>add(a,mul(sub(b,a),t)),shade=(c,k)=>c.map(x=>Math.max(0,Math.min(1,x*k)));
const dry=stage==='dry',fall=stage==='fall',young=stage==='young',bloom=young||stage==='mature',green=[.23,.44,.17],wood=[.37,.30,.23],stem=[.30,.39,.18],tan=[.49,.36,.20];
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
function tube(a,b,w,z,col,k=4){const v=unit(sub(b,a)),u=unit(cross(v,Math.abs(v[1])>.95?[1,0,0]:[0,1,0])),h=cross(v,u);for(let i=0;i<k;i++){const o=t=>add(mul(u,Math.cos(t*T/k)),mul(h,Math.sin(t*T/k))),A=add(a,mul(o(i),w)),B=add(a,mul(o(i+1),w)),D=add(b,mul(o(i),z)),E=add(b,mul(o(i+1),z));tri(A,D,B,col);tri(B,D,E,col)}}
function leaf(p,a,len,w,col,shape='oval',rise=.25){const tip=add(p,rad(a,len,len*rise)),u=rad(a+Math.PI/2,1,0),steps=shape==='oak'?[6,8,12][L]:shape==='tooth'?[4,6,8][L]:[2,3,5][L];let m=p,old=[p,p];for(let k=1;k<=steps;k++){const t=k/steps,b=add(mix(p,tip,t),[0,.12*w*Math.sin(Math.PI*t),0]),f=(shape==='oak'&&k%2?.32:shape==='tooth'&&k%2?.72:1),q=k===steps?0:w*Math.sin(Math.PI*t)*f,edges=[add(b,mul(u,q)),add(b,mul(u,-q))];for(let z=0;z<2;z++){tri(m,old[z],edges[z],col);tri(m,edges[z],b,shade(col,z?.9:1))}m=b;old=edges}}
function berry(p,w,c){const A=add(p,[0,w,0]),B=add(p,[0,-w,0]);for(let k=0;k<6;k++){const u=add(p,rad(k*T/6,w,0)),v=add(p,rad((k+1)*T/6,w,0));tri(A,u,v,c);tri(B,v,u,shade(c,.85))}}
function flower(p,a,w,c,n=5,disc=[.89,.67,.14]){for(let k=0;k<n;k++){const q=a+k*T/n,b=add(p,rad(q,w*.55,w*.08)),tip=add(p,rad(q,w,w*.1)),u=rad(q+Math.PI/2,w*.28,0);tri(p,add(b,u),tip,c);tri(p,tip,sub(b,u),shade(c,.91))}berry(p,w*.14,disc)}
function lip(p,a,len,c){const b=add(p,rad(a,len*.55,len*.24));tube(p,b,len*.12,len*.15,c,4);leaf(b,a,len*.45,len*.18,c,'oval',.22);leaf(b,a,len*.46,len*.28,shade(c,1.1),'oval',-.30)}
function pinnate(p,a,len,col,pairs,tooth=false){const tip=add(p,rad(a,len,len*.2));tube(p,tip,.002,.0006,stem,3);for(let k=1;k<=pairs;k++){const b=mix(p,tip,k/(pairs+1));for(const z of [-1,1])leaf(b,a+z*1.05,len*.38,len*.10,col,tooth?'tooth':'oval',.15)}leaf(mix(p,tip,.82),a,len*.4,len*.11,col,tooth?'tooth':'oval')}
function shoot(root,a,H,W,n,style,fn){let last=root;for(let k=1;k<=n;k++){const t=k/n,p=add(root,rad(a,W*t**1.5,H*t));tube(last,p,.007*(1-.76*t),.005*(1-.76*t),style);fn(p,t,k);last=p}return last}

function catkin(p,a,len,c){let last=p;for(let k=1;k<=5;k++){const b=add(p,rad(a,.014*k,-len*k/5));tube(last,b,.008,.004,c,3);berry(b,.012,c);last=b}}
function pin(p,a,len,pairs,col,wide=.075){const tip=add(p,rad(a,len,len*.12));tube(p,tip,.003,.001,stem,3);for(let k=1;k<=pairs;k++){const t=k/(pairs+1),b=mix(p,tip,t),l=len*(.17+.08*Math.sin(t*Math.PI));for(const z of [-1,1])leaf(b,a+z*1.05,l,len*wide,col,'oval',.1)}}
function spray(p,a,len,c){const tip=add(p,rad(a,len,len*.15));tube(p,tip,.006,.002,stem,3);for(let k=1;k<=Math.round([4,6,9][L]);k++){const t=k/[4,6,9][L],b=mix(p,tip,t);for(const z of [-1,1])leaf(b,a+z*.65,len*.28*(1-.5*t),len*.042,c,'oval',.2)}}
function rosette(p,n,len,w,col){for(let k=0;k<n;k++)leaf(p,k*2.39996,j(.75,1.2)*len,w,col,'oval',j(.1,.38))}
function pod(p,a,len,w,c){const b=add(p,rad(a,len,-len*.35));tube(p,b,w,w*.35,c,5)}
function corolla(p,a,len,c){const b=add(p,rad(a,len*.7,len*.18));tube(p,b,len*.12,len*.17,c,4);for(let k=0;k<3;k++)leaf(b,a+(k-1)*.54,len*.42,len*.11,c,'oval',-.35);for(const z of [-1,1])leaf(b,a+z*.42,len*.27,len*.07,c,'oval',.7)}
function pea(p,a,len,c,eye){const b=add(p,rad(a,len*.5,len*.1));tube(p,b,len*.12,len*.17,c,3);leaf(b,a,len*.38,len*.35,c,'oval',1.2);leaf(b,a,len*.48,len*.19,eye,'oval',.55);for(const z of [-1,1])leaf(b,a+z*.45,len*.45,len*.14,c,'oval',-.3)}
const n=Math.round(2+4*d);for(let i=0;i<n;i++){const a=i*2.39996,root=rad(a,.06,0),H=j(2.7,4.1),W=j(.65,1.35);shoot(root,a,H,W,Math.round(4+3*d),wood,(p,t,k)=>{if(t<.28)return;const q=a+(k%2?1:-1)*.85,tip=add(p,rad(q,j(.24,.48),.28));tube(p,tip,.021,.004,wood);if(!dry)for(let z=0;z<Math.round([2,3,5][L]*(.65+.35*d));z++){const b=mix(p,tip,(z+1)/[2,3,5][L]),az=q+z*2.4,axis=add(b,rad(az,.22,.05));tube(b,axis,.002,.0008,stem,3);for(let m=1;m<=[2,3,4][L];m++)for(const side of [-1,1])pin(mix(b,axis,m/([2,3,4][L]+1)),az+side*.9,.13,[3,4,5][L],shade(green,j(.85,1.15)),.045)}if(bloom&&t>.5){const b=add(tip,[0,.065,0]);tube(tip,b,.002,.001,stem,3);berry(b,.017,[.85,.64,.08]);for(let z=0;z<[8,15,25][L];z++){const h=1-2*(z+.5)/[8,15,25][L],v=add(b,rad(z*2.4,.016*Math.sqrt(1-h*h),.016*h));berry(v,.006,[.98,.76,.11])}}if(fall)for(let z=0;z<3;z++)pod(tip,q+z*.6,.12,.009,tan)})}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-leucaena-retusa",
  "scientific": "Leucaena retusa",
  "common": "Goldenball Leadtree",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=LERE5",
  "morphology": "https://www.austintexas.gov/watershed-protection/plant-guide/goldenball-leadtree",
  "notes": "Austin 12–20+ ft height and 12–15 ft spread; palette 15 x 10 retained. Airy canopy, bipinnate leaf approximation and golden globose heads. Branches, compound leaves and flower sites develop independently. Pods simplified. No continuous colony. Existing eligibility preserved. Visual review pending; source-linked dimensions distinct from estimates.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering / spring",
    "mature": "Mature",
    "fall": "Late season / fruit",
    "dry": "Dormant or stressed"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Austin 12–20+ ft height and 12–15 ft spread; palette 15 x 10 retained. Airy canopy, bipinnate leaf approximation and golden globose heads. Branches, compound leaves and flower sites develop independently. Pods simplified. No continuous colony.",
  "growthProfile": {
    "scientific": "Leucaena retusa",
    "habit": "Open multi-stem small tree with bipinnate foliage and golden spherical flowers",
    "reference": {
      "height": [
        12,
        20
      ],
      "spread": [
        12,
        15
      ],
      "foliage": null
    },
    "design": {
      "height": 15,
      "spread": 10,
      "initialHeight": 3,
      "initialSpread": 2,
      "heightYears": 8,
      "spreadYears": 10
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=LERE5"
      ],
      [
        "City of Austin",
        "https://www.austintexas.gov/watershed-protection/plant-guide/goldenball-leadtree"
      ]
    ],
    "note": "Austin 12–20+ ft height and 12–15 ft spread; palette 15 x 10 retained. Airy canopy, bipinnate leaf approximation and golden globose heads. Branches, compound leaves and flower sites develop independently. Pods simplified. No continuous colony. Palette design dimensions retained. Initial stock and target timing estimated, not measured."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 240744,
      "medium": 46632,
      "low": 9696
    },
    "young": {
      "high": 248376,
      "medium": 51384,
      "low": 12432
    },
    "mature": {
      "high": 248376,
      "medium": 51384,
      "low": 12432
    },
    "fall": {
      "high": 241824,
      "medium": 47712,
      "low": 10776
    },
    "dry": {
      "high": 624,
      "medium": 624,
      "low": 624
    }
  },
  "tests": "Actual repo validation: 75 base, 150 development, shared profile pass; 0 errors/warnings; . Visual/browser review pending."
};
