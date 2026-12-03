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
const n=Math.round(2+4*d),H=4.4,W=1.38,tr=.075*(.5+.5*d);for(let i=0;i<n;i++){const a=i*2.39996+j(-.16,.16),h=H*j(.78,1),lean=W*j(.12,.48),root=rad(a,i===0?0:j(.035,.095),.008),sp=t=>add(root,rad(a,lean*t*t,h*t));for(let k=0;k<9;k++)tube(sp(k/9),sp((k+1)/9),tr*(1-.93*k/9),tr*(1-.93*(k+1)/9),shade(wood,j(.92,1.08)),5);const nb=Math.round(3+4*d);for(let k=0;k<nb;k++){const t=.34+.56*k/nb,p=sp(t),q=a+k*2.39996+j(-.2,.2),reach=W*Math.sin(Math.PI*(.22+.68*k/nb))*j(.6,.97),end=add(p,rad(q,reach,h*j(.09,.18))),mid=mix(p,end,.49);tube(p,mid,.028*(1-.5*t),.012,wood,4);tube(mid,end,.012,.003,wood,4);const ns=Math.round([2,3,4][L]*(.6+.4*d));for(let z=0;z<ns;z++){const base=mix(mid,end,(z+.7)/ns),az=q+(z%2?1:-1)*j(.65,1.2),tip=add(base,rad(az,j(.19,.34),j(.12,.24)));tube(base,tip,.006,.0015,wood,3);const nl=Math.round([5,7,9][L]*(.65+.35*d));for(let l=0;l<nl;l++){const a2=az+(l%2?1:-1)*1.18,b=mix(base,tip,(l+1)/nl);if(!dry){const p=add(b,rad(a2,.018,.004));tube(b,p,.0018,.001,stem,3);leaf(p,a2,j(.085,.135)*[1.65,1.22,1][L],.031*[1.55,1.18,1][L],shade(fall?[.39,.46,.20]:[.20,.43,.19],j(.83,1.22)),'oval',j(-.23,.34))}if((young||fall||stage==='mature')&&l%3===0){for(let x=0;x<2+(L===2?1:0);x++){const c=add(b,rad(a2+x*.9,.019,.013));tube(b,c,.0009,.0005,stem,3);if(young)flower(c,a2,.004,[.78,.80,.48],5);else berry(c,.0046,fall?(r()<.5?[.13,.085,.13]:[.67,.13,.13]):[.36,.50,.19])}}}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-frangula-caroliniana",
  "scientific": "Frangula caroliniana",
  "common": "Carolina Buckthorn",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=FRCA13",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=FRCA13",
  "notes": "WFC typical 12–15 ft, potential 30 ft; Tennessee Extension typical 12–15 ft tall and 10–15 ft spread. UF/IFAS notes taller shaded examples. Alternate glossy elliptic leaves, small axillary greenish flowers, red-to-black drupes. No clonal overlay assumed; wildlife disperses fruit. Increasing scaffold stems, laterals and foliage sites, independent of season. Existing eligibility preserved; county maps not independently reverified. Visual review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature foliage / flowering",
    "fall": "Late season / fruit",
    "dry": "Dormant or dry"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "WFC typical 12–15 ft, potential 30 ft; Tennessee Extension typical 12–15 ft tall and 10–15 ft spread. UF/IFAS notes taller shaded examples. Alternate glossy elliptic leaves, small axillary greenish flowers, red-to-black drupes. No clonal overlay assumed; wildlife disperses fruit. Increasing scaffold stems, laterals and foliage sites, independent of season.",
  "growthProfile": {
    "scientific": "Frangula caroliniana",
    "habit": "Deciduous understory shrub or small tree with slender open branching",
    "reference": {
      "height": [
        12,
        15
      ],
      "spread": [
        10,
        15
      ],
      "foliage": null
    },
    "design": {
      "height": 16,
      "spread": 10,
      "initialHeight": 3,
      "initialSpread": 2,
      "heightYears": 12,
      "spreadYears": 13
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=FRCA13"
      ],
      [
        "University of Tennessee Extension",
        "https://tnyards.utk.edu/frangula-caroliniana-rhamnus-caroliniana/"
      ],
      [
        "UF IFAS",
        "https://ask.ifas.ufl.edu/publication/st566"
      ],
      [
        "Wildflower Center herbarium",
        "https://www.wildflower.org/herbaria/show.php?id=737"
      ]
    ],
    "note": "WFC typical 12–15 ft, potential 30 ft; Tennessee Extension typical 12–15 ft tall and 10–15 ft spread. UF/IFAS notes taller shaded examples. Alternate glossy elliptic leaves, small axillary greenish flowers, red-to-black drupes. No clonal overlay assumed; wildlife disperses fruit. Increasing scaffold stems, laterals and foliage sites, independent of season. Existing palette dimensions retained; stock and timing editable estimates, not observed rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 35484,
      "medium": 14316,
      "low": 5916
    },
    "young": {
      "high": 77820,
      "medium": 35484,
      "low": 15324
    },
    "mature": {
      "high": 62700,
      "medium": 27924,
      "low": 11964
    },
    "fall": {
      "high": 62700,
      "medium": 27924,
      "low": 11964
    },
    "dry": {
      "high": 2220,
      "medium": 1968,
      "low": 1716
    }
  },
  "tests": "Actual repository validators: 75 base, 150 development; shared profile pass; 0 errors/warnings.  Browser/visual review pending."
};
