// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const wood=[.54,.48,.38],green=fall?[.78,.21,.06]:[.25,.48,.18];
function leaf(p,a,len){let end=A(p,R(a,len,.025));tube(p,end,.003,.001,[.33,.43,.2],3);for(let j=1;j<=[7,5,3][L];j++){let t=j/8,b=A(p,R(a,len*t,.025*t));for(let sign of [-1,1]){let sz=len*.31*(1-.58*t);blade(b,a+sign*1.05,sz,sz*.15,-.012,green)}}blade(end,a,len*.14,len*.023,0,green)}
let trunks=dc(4,1);for(let i=0;i<trunks;i++){let a=i*2.399+rand()*.35,H=4.5*(.7+.3*rand())*(.48+.52*age),lean=.6+rand()*.5,base=R(a,i*.075),old=base,n=dc(10,4);for(let j=1;j<=n;j++){let t=j/n,p=A(base,R(a,lean*t*t,H*t));tube(old,p,.105*(1-.89*(j-1)/n),.105*(1-.89*t),wood);old=p}
for(let j=0;j<dc([8,6,4][L],2);j++){let t=.45+.5*j/8,az=a+j*2.399,p=A(base,R(a,lean*t*t,H*t)),len=1.2*(.7+.5*rand())*(1-.35*t),mid=A(p,R(az,len*.52,.48)),end=A(p,R(az,len,.65));tube(p,mid,.04,.018,wood);tube(mid,end,.018,.006,wood);
for(let k=0;k<dc([4,3,2][L],1);k++){let z=A(mid,M(S(end,mid),(k+1)/5)),aa=az+(k%2?1:-1)*.85,tip=A(z,R(aa,.48+rand()*.2,.22));tube(z,tip,.008,.002,wood,4);if(!dry)for(let v=0;v<[5,4,3][L];v++)leaf(A(z,M(S(tip,z),(v+1)/6)),aa+(v%2?1:-1)*1.2,.26+rand()*.07);if(bloom||dry){let old=tip;for(let v=1;v<=[5,4,3][L];v++){let u=v/6,b=A(tip,[0,.15*u,0]);tube(old,b,.0025,.001,wood,3);for(let m=0;m<[5,4,3][L];m++)berry(A(b,R(m*2.399,.05*(1-u))),.007,fall||dry?[.52,.09,.04]:[.88,.85,.58]);old=b}}}
}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-rhus-lanceolata",
  "scientific": "Rhus lanceolata",
  "common": "Prairie Flameleaf Sumac",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=RHLA3",
  "morphology": "Pale-barked, suckering small tree with pinnate narrow leaflets, red autumn foliage and terminal pyramidal fruit panicles.",
  "notes": "Usually under 20 ft, exceptional 30 ft. Basal suckering documented: potential woody thicket candidate, not a flat mat. Stylized original geometry; leaf counts and reproductive structures simplified. County BONAP not independently rechecked.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Mature foliage",
    "fall": "Late season",
    "dry": "Dormant stems"
  },
  "growthArchitecture": true,
  "architectureNote": "Independent basal trunks, major branches, leafy twigs and compound foliage; no automatic recruitment.",
  "growthProfile": {
    "scientific": "Rhus lanceolata",
    "habit": "Pale-barked, suckering small tree with pinnate narrow leaflets, red autumn foliage and terminal pyramidal fruit panicles.",
    "reference": {
      "height": [
        0,
        30
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 15,
      "spread": 12,
      "initialHeight": 3,
      "initialSpread": 2,
      "heightYears": 10,
      "spreadYears": 12
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=rhla3"
      ]
    ],
    "note": "Usually under 20 ft, exceptional 30 ft. Basal suckering documented: potential woody thicket candidate, not a flat mat. Unknown spread null; zero lower limit denotes upper-only range. Design stock and timing estimated."
  },
  "triangleCounts": {
    "leafy": {
      "high": 44928,
      "medium": 16032,
      "low": 4096
    },
    "young": {
      "high": 87168,
      "medium": 29280,
      "low": 6976
    },
    "mature": {
      "high": 87168,
      "medium": 29280,
      "low": 6976
    },
    "fall": {
      "high": 87168,
      "medium": 29280,
      "low": 6976
    },
    "dry": {
      "high": 44928,
      "medium": 14880,
      "low": 3712
    }
  },
  "ready": true,
  "tests": "Actual repository validator functions: 75 base, 150 development; profile errors 0. Visual/browser review pending. []"
};
