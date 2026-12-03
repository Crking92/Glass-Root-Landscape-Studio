const K="acacia";
// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const will=K==='willow',ac=K==='acacia',gum=K==='gum',wood=will?[.28,.25,.20]:ac?[.37,.30,.23]:[.31,.24,.17],green=fall?(will?[.66,.67,.20]:[.47,.46,.22]):will?[.32,.54,.21]:ac?[.32,.47,.18]:[.18,.36,.16];
function leaf(p,a,len){if(ac){let e=A(p,R(a,len,.025));tube(p,e,.0015,.0007,[.30,.40,.18],3);for(let j=1;j<=[3,2,1][L];j++){let z=A(p,R(a,len*j/4));for(let sign of [-1,1]){let az=a+sign*1.1,sz=len*.33*(1-.35*j/4);tube(z,A(z,R(az,sz)),.001,.0004,[.28,.39,.16],3);for(let k=1;k<=[3,2,2][L];k++){let q=A(z,R(az,sz*k/5));for(let s of [-1,1])blade(q,az+s*1.2,sz*.27,sz*.08,-.004,green)}}}}else if(gum){for(let k=0;k<[5,4,3][L];k++){let az=a+k*1.25,tip=A(p,R(az,len,.01)),mid=A(p,R(az,len*.68,.022)),side=R(az+1.5708,len*.26),l=A(mid,side),r=S(mid,side),ridge=A(mid,[0,.009,0]);tri(p,l,ridge,green);tri(l,tip,ridge,green);tri(p,ridge,r,M(green,.83));tri(ridge,tip,r,M(green,.83))}}else blade(p,a,len,len*.11,-.045,green)}
function reproductive(p,a){if(gum){for(let j=0;j<[5,4,3][L];j++){let z=A(p,R(j*2.399,.022,.01));if(fall||dry)berry(z,.009,[.13,.10,.17]);else for(let k=0;k<5;k++)blade(z,k*1.256,.009,.003,.003,[.92,.92,.78]);}}else if(ac&&(fall||dry)){blade(p,a,.10,.013,-.045,[.46,.34,.18]);}else{let prev=p;for(let j=1;j<=[6,5,4][L];j++){let z=A(p,R(a,(will?.09:.07)*j/7,-.02*j/7));tube(prev,z,.0018,.0008,wood,3);berry(z,will?.006:.009,will?[.69,.75,.32]:[.92,.88,.66]);prev=z;}}}
const H=will?14.5:ac?6:9,W=will?4.6:ac?3.6:4,tr=will?.31:ac?.16:.23,nt=dc(will?3:ac?3:2,1);
for(let i=0;i<nt;i++){let a=i*2.399+rand()*.4,h=H*(.72+.28*rand())*(.52+.48*age),lean=W*(.09+.12*i),base=R(a,i*.085),old=base,ns=dc(12,5);function center(t){return A(base,R(a,lean*t*t,h*t))}for(let j=1;j<=ns;j++){let t=j/ns,p=center(t);tube(old,p,tr*(1-.9*(j-1)/ns),tr*(1-.9*t),wood);old=p}
let nb=dc([7,6,4][L],2);for(let j=0;j<nb;j++){let t=(ac?.30:gum?.33:.42)+.53*j/nb,az=a+j*2.399+rand()*.4,p=center(t),len=W*(.48+.45*Math.sin(Math.PI*t))*(.8+rand()*.3),rise=H*(will?.24:ac?.14:.17)*(1-.35*t),mid=A(p,R(az,len*.52,rise*.63)),end=A(p,R(az,len,rise));tube(p,mid,tr*.34*(1-.4*t),tr*.15,wood);tube(mid,end,tr*.15,.012,wood);
let nl=dc([3,2,2][L],1);for(let k=0;k<nl;k++){let f=(k+1)/(nl+1),root=f<.52?A(p,M(S(mid,p),f/.52)):A(mid,M(S(end,mid),(f-.52)/.48)),aa=az+(k%2?1:-1)*(.7+rand()*.4),tl=len*(.30+.18*rand())*(1-.32*f),bend=A(root,R(aa,tl*.55,rise*.17)),tip=A(root,R(aa,tl,rise*.23));tube(root,bend,.018,.009,wood,5);tube(bend,tip,.009,.003,wood,4);if(ac||gum)tube(bend,A(bend,R(aa+1.4,.07,.025)),.004,.0007,wood,3);
let tw=dc([2,2,1][L],1);for(let v=0;v<tw;v++){let z=A(bend,M(S(tip,bend),(v+1)/(tw+1))),za=aa+(v%2?-.7:.7),end2=A(z,R(za,tl*.40,will?-.16:.055));tube(z,end2,.005,.0014,wood,3);if(!dry||ac){let n=[5,4,2][L];for(let l=0;l<n;l++){let q=A(z,M(S(end2,z),(l+1)/n)),sz=(will?.15:ac?.20:.13)*[1,1.3,1.7][L]*(.78+rand()*.44);leaf(q,za+(l%2?1:-1)*(1+rand()*.7),sz)}}if((bloom||dry)&&v===tw-1&&k%2===0&&(!will||stage==='young'||stage==='mature'))reproductive(end2,za);}
}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-senegalia-wrightii",
  "scientific": "Senegalia wrightii",
  "common": "Wright Acacia",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SEWR4",
  "morphology": "Spreading thorny tree with finely bipinnate foliage, cream spikes and flattened legumes.",
  "notes": "Landscape height range; smaller editable target. No verified continuous colony mechanism. Original procedural geometry; leaves enlarged at lower LOD, simplified reproductive organs. County BONAP not independently rechecked. Reduced high and low LOD twig/leaflet counts to limit triangle cost; foliage density requires visual review.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early growth / buds",
    "mature": "Mature foliage",
    "fall": "Late season",
    "dry": "Dry or dormant"
  },
  "growthArchitecture": true,
  "architectureNote": "Independent trunks, branches, lateral twig subdivisions and leaf-bearing architecture change with development. No automatic off-footprint recruitment.",
  "growthProfile": {
    "scientific": "Senegalia wrightii",
    "habit": "Spreading thorny tree with finely bipinnate foliage, cream spikes and flattened legumes.",
    "reference": {
      "height": [
        25,
        30
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 20,
      "spread": 20,
      "initialHeight": 3,
      "initialSpread": 2,
      "heightYears": 12,
      "spreadYears": 15
    },
    "sources": [
      [
        "University of Florida IFAS Extension",
        "https://ask.ifas.ufl.edu/publication/ST006"
      ],
      [
        "UC Davis Arboretum",
        "https://campusgrown.ucdavis.edu/tree-database/wright-acacia-senegalia-wrightii"
      ]
    ],
    "note": "Landscape height range; smaller editable target. No verified continuous colony mechanism. Unknown spread remains null. Zero lower bound denotes upper limit only. Design stock and timing estimated."
  },
  "ready": true,
  "tests": "Actual repository validator functions after LOD reduction: 75 base, 150 development, profile errors 0. Visual/browser review pending.",
  "triangleCounts": {
    "leafy": {
      "high": 120696,
      "medium": 29232,
      "low": 3600
    },
    "young": {
      "high": 125232,
      "medium": 30672,
      "low": 4272
    },
    "mature": {
      "high": 125232,
      "medium": 30672,
      "low": 4272
    },
    "fall": {
      "high": 120864,
      "medium": 29304,
      "low": 3648
    },
    "dry": {
      "high": 120864,
      "medium": 29304,
      "low": 3648
    }
  }
};
