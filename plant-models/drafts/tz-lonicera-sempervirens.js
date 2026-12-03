const hone=true;
// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const green=fall?(hone?[.37,.46,.23]:[.49,.46,.23]):hone?[.24,.43,.32]:[.27,.49,.22],wood=hone?[.34,.28,.19]:[.30,.42,.20],flower=hone?[.88,.17,.085]:[.65,.29,.70],dryLeaf=hone?[.37,.42,.24]:[.45,.39,.24];
function foliage(p,a,len,triShape=false,c=green){const base=A(p,R(a,.012,.004)),tip=A(base,R(a,len,.014)),mid=A(base,R(a,len*(triShape?.26:.50),.009)),side=R(a+1.5708,len*(triShape?.40:.29)),l=A(mid,side),r=S(mid,side),ridge=A(mid,[0,.008,0]);tube(p,base,.0014,.0008,wood,3);if(triShape){let l2=A(base,R(a-1.12,len*.48,.004)),r2=A(base,R(a+1.12,len*.48,.004));tri(base,l2,ridge,c);tri(base,ridge,r2,M(c,.82));tri(l2,l,ridge,c);tri(r2,ridge,r,M(c,.82));}tri(base,l,ridge,c);tri(l,tip,ridge,c);tri(base,ridge,r,M(c,.82));tri(ridge,tip,r,M(c,.82))}
function blossom(p,a){const len=hone?.049:.025,axis=U(R(a,1,hone?.22:-.15)),u=U(X(axis,[0,1,0])),v=X(axis,u),b=A(p,M(axis,len*.70)),end=A(p,M(axis,len)),col=stage==='young'?M(flower,.74):flower;tube(p,b,hone?.0034:.0030,hone?.0048:.0050,col,[7,5,4][L]);tube(b,end,hone?.0048:.0050,hone?.008:.009,col,[7,5,4][L]);let n=5;for(let j=0;j<n;j++){let q=j*6.283/n,side=A(M(u,Math.cos(q)),M(v,Math.sin(q))),tang=A(M(u,-Math.sin(q)),M(v,Math.cos(q))),root=A(end,M(side,.005)),tip=A(A(end,M(side,hone?.012:.013)),M(axis,hone?.006:.004)),s=M(tang,.004);tri(root,A(tip,s),tip,col);tri(root,tip,S(tip,s),M(col,.85));}let center=A(end,M(axis,.002));if(hone){for(let j=0;j<5;j++)tube(center,A(A(center,M(axis,.012)),M(u,(j-2)*.0015)),.0006,.0003,[.92,.78,.24],3)}else{tri(end,A(end,M(u,.006)),A(end,M(v,.007)),[.96,.81,.64]);}}
const n=dc((hone?[12,8,5]:[15,10,6])[L],2),height=hone?3.3:1.45,width=hone?.66:.42;
for(let i=0;i<n;i++){let a=i*2.399+rand()*.24,h=height*(.55+.45*rand())*(.67+.33*age),r=width*(.5+.5*rand()),phase=rand()*6.283,segments=dc(hone?22:18,7),turns=hone?1.8+rand():.7+rand()*.8;let prev=R(a,.035+rand()*.04,0);for(let j=1;j<=segments;j++){let t=j/segments,theta=a+phase+t*turns*6.283,p=R(theta,r*(.15+.85*Math.sin(t*Math.PI*.66)),h*t);tube(prev,p,(hone?.012:.0032)*(1-.74*(j-1)/segments),(hone?.012:.0032)*(1-.74*t),wood,[6,4,3][L]);let az=theta+1.2,len=(hone?.092:.032)*(.75+rand()*.45);if(!dry||hone&&j%4===0){foliage(p,az,len,!hone,dry?dryLeaf:green);if(hone)foliage(p,az+Math.PI,len,false,dry?dryLeaf:green)}
if(j>segments*.25&&j%3===0){let b=A(p,R(az,(hone?.23:.14)*(.7+.5*rand()),.11)),c=A(b,R(az+.5,hone?.15:.10,.07));tube(p,b,hone?.004:.0018,.001,wood,3);tube(b,c,.0015,.0007,wood,3);if(!dry){foliage(b,az+.6,len,!hone);foliage(c,az-.6,len*.8,!hone);if(hone)foliage(b,az+3.74,len,false)}if(!hone&&bloom){if(fall)berry(c,.005,[.38,.32,.20]);else blossom(c,az)}}
if(hone&&j===segments){if(!dry){let disk=12;for(let k=0;k<disk;k++)tri(p,A(p,R(k*6.283/disk,.051)),A(p,R((k+1)*6.283/disk,.051)),green)}if(bloom){for(let k=0;k<[7,5,4][L];k++){let aa=k*6.283/[7,5,4][L]+a,q=A(p,R(aa,.018,.015));tube(p,q,.0015,.0007,wood,3);if(fall)berry(q,.006,[.79,.08,.045]);else blossom(q,aa)}}}else if(!hone&&j%4===0&&bloom&&!fall){let q=A(p,R(az,.028,.012));tube(p,q,.001,.0006,wood,3);blossom(q,az)}prev=p}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-lonicera-sempervirens",
  "scientific": "Lonicera sempervirens",
  "common": "Coral Honeysuckle",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=LOSE",
  "morphology": "Woody twining climber with opposite oval blue-green leaves, fused terminal leaf disks, red-orange tubular flowers and red berries.",
  "notes": "NC State gives 10–20 ft height with support. Width and support dimensions are design estimates. Evergreen to deciduous according to climate; dry stage retains sparse leaves. No assumed spread into neighboring objects. Original geometry; no copied imagery. Idealized cylindrical support envelope, not an included trellis or physical attachment to Studio structures. County BONAP not rechecked.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Flowers",
    "fall": "Berries",
    "dry": "Winter / dry shoots"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Changes number of ascending climbing axes, nodes, lateral shoots and reproductive structures independently. Honeysuckle uses stem twining; snapdragon uses a scrambling envelope rather than falsely modeling true stem twining as a diagnostic trait.",
  "growthProfile": {
    "scientific": "Lonicera sempervirens",
    "habit": "Woody twining vine with opposite leaves and terminal trumpet clusters",
    "reference": {
      "height": [
        10,
        20
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 12,
      "spread": 5,
      "initialHeight": 1.5,
      "initialSpread": 0.8,
      "heightYears": 5,
      "spreadYears": 5
    },
    "sources": [
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/lonicera-sempervirens/"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=LOSE"
      ]
    ],
    "note": "NC State gives 10–20 ft height with support. Width and support dimensions are design estimates. Evergreen to deciduous according to climate; dry stage retains sparse leaves. No assumed spread into neighboring objects. Installation and development timing are editable estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 11616,
      "medium": 7040,
      "low": 4180
    },
    "young": {
      "high": 17832,
      "medium": 9680,
      "low": 5420
    },
    "mature": {
      "high": 17832,
      "medium": 9680,
      "low": 5420
    },
    "fall": {
      "high": 13128,
      "medium": 7680,
      "low": 4460
    },
    "dry": {
      "high": 5232,
      "medium": 2784,
      "low": 1520
    }
  },
  "tests": "Actual repo validators: 75 base, 150 development, profile errors 0; shared profile/proposed database true; visual review pending. []"
};
