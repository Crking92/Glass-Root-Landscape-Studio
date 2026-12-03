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
const H=10,W=4.4,tr=.26*(.5+.5*d),sp=t=>[.18*Math.sin(t*4),H*t,.12*Math.sin(t*3)];for(let k=0;k<10;k++)tube(sp(k/10),sp((k+1)/10),tr*(1-.93*k/10),tr*(1-.93*(k+1)/10),wood,6);const n=Math.round(4+7*d);for(let i=0;i<n;i++){const a=i*2.39996+j(-.3,.3),t=.19+.62*i/n,b=sp(t),reach=W*Math.sin(Math.PI*(.18+.72*i/n))*j(.8,1.2),e=add(b,rad(a,reach,H*j(.13,.23))),m=mix(b,e,.5);tube(b,m,tr*.4,tr*.20,wood);tube(m,e,tr*.20,.018,wood);for(let k=0;k<Math.round(2+4*d);k++){const p=mix(m,e,(k+1)/Math.round(2+4*d)),q=a+(k%2?1:-1)*j(.7,1.4),tip=add(p,rad(q,reach*.42,H*.09));tube(p,tip,.033,.004,wood);for(let z=0;z<Math.round([6,11,17][L]*(.6+.4*d));z++){const az=z*2.39996,at=add(tip,rad(az,j(.03,.56),j(-.2,.27)));if(!dry)leaf(at,az,j(.14,.22)*[1.8,1.3,1][L],.09*[1.6,1.2,1][L],fall?shade([.76,.64,.15],j(.8,1.2)):shade(green,j(.8,1.25)),r()<.25?'oak':'tooth',j(-.35,.4));if(young&&z%4===0)catkin(at,q,.035,[.63,.67,.33]);if(stage==='mature'&&z%5===0){const b=add(at,[0,-.026,0]);tube(at,b,.002,.001,stem,3);for(let h=0;h<3;h++)for(let m=0;m<4;m++)berry(add(b,rad(m*T/4,.006,-h*.007)),.005,r()<.4?[.51,.12,.16]:[.15,.07,.17])}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-morus-rubra",
  "scientific": "Morus rubra",
  "common": "Red Mulberry",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=MORU2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=MORU2",
  "notes": "WFC upper 65 ft, yellow autumn foliage, aggregate fruit 0.75–1.25 inches. Fruit-bearing representation is illustrative, not all trees fruit. Large broad serrate leaves with occasional lobed forms, hanging flower catkins and red-black fruit. Branch tiers and leafy shoots change; no continuous colony fill. Existing eligibility preserved. Visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering / spring",
    "mature": "Mature",
    "fall": "Late season / fruit",
    "dry": "Dormant or stressed"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "WFC upper 65 ft, yellow autumn foliage, aggregate fruit 0.75–1.25 inches. Fruit-bearing representation is illustrative, not all trees fruit. Large broad serrate leaves with occasional lobed forms, hanging flower catkins and red-black fruit. Branch tiers and leafy shoots change; no continuous colony fill.",
  "growthProfile": {
    "scientific": "Morus rubra",
    "habit": "Broad rounded deciduous tree with large rough toothed variably lobed leaves",
    "reference": {
      "height": [
        0,
        65
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 47.5,
      "spread": 35,
      "initialHeight": 7,
      "initialSpread": 4,
      "heightYears": 25,
      "spreadYears": 30
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=MORU2"
      ],
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=MORU2"
      ]
    ],
    "note": "WFC upper 65 ft, yellow autumn foliage, aggregate fruit 0.75–1.25 inches. Fruit-bearing representation is illustrative, not all trees fruit. Large broad serrate leaves with occasional lobed forms, hanging flower catkins and red-black fruit. Branch tiers and leafy shoots change; no continuous colony fill. Initial stock and target timing estimated, not measured."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 37008,
      "medium": 16832,
      "low": 6360
    },
    "young": {
      "high": 66708,
      "medium": 34652,
      "low": 18240
    },
    "mature": {
      "high": 76128,
      "medium": 46532,
      "low": 26032
    },
    "fall": {
      "high": 37008,
      "medium": 16832,
      "low": 6360
    },
    "dry": {
      "high": 824,
      "medium": 824,
      "low": 824
    }
  },
  "tests": "Actual repo validation: 75 base, 150 development, shared profile pass; 0 errors/warnings; . Visual/browser review pending."
};
