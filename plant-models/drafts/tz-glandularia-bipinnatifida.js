// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const green=dry?[.46,.38,.22]:fall?[.44,.48,.24]:[.26,.46,.20],stem=dry?[.47,.36,.21]:[.31,.45,.20],petal=[.56,.33,.76],calyx=[.34,.43,.19];
function dividedLeaf(p,a,len){if(L===2){let b=A(p,R(a,.004,.002)),tip=A(b,R(a,len,.010)),mid=A(b,R(a,len*.5,.006)),side=R(a+1.5708,len*.035);tri(b,A(mid,side),tip,green);tri(b,tip,S(mid,side),M(green,.83));for(let j=1;j<=3;j++){let t=j/4,z=A(b,R(a,len*t,.010*t));for(let sign of [-1,1]){let az=a+sign*(1.18-.25*t),l=len*.30*(1-.62*t),e=A(z,R(az,l,.003)),m=A(z,R(az,l*.45,.002)),w=R(az+1.5708,l*.19);tri(z,A(m,w),e,green);tri(z,e,S(m,w),M(green,.83));}}return;}let base=A(p,R(a,.007,.004)),tip=A(base,R(a,len,.012));tube(p,base,.0008,.0004,stem,3);let old=base;for(let j=1;j<=5;j++){let t=j/5,z=A(base,R(a,len*t,.012*t)),w=len*.035*(1-.5*t);tube(old,z,w*.28,w*.19,green,3);if(j<5){for(let sign of [-1,1]){let az=a+sign*(1.2-.35*t),lob=len*.34*(1-.68*t),e=A(z,R(az,lob,.006));blade(z,az,lob,lob*.16,.006,green);if(L!==2||j%2===0){let q=A(z,M(S(e,z),.40));blade(q,az-sign*.82,lob*.48,lob*.10,.004,green);blade(q,az+sign*.80,lob*.47,lob*.10,.004,green);}}}old=z;}blade(tip,a,len*.12,len*.022,.003,green);}
function floret(p,az,c){let e=A(p,R(az,.002,.009));tube(p,e,.0015,.0023,c,[6,5,4][L]);let n=5;for(let k=0;k<n;k++){let a=k*6.283185/n+az,r=k===0?.006:.0052,mid=A(e,R(a,r*.5,.001)),tip=A(e,R(a,r,.001)),side=R(a+1.5708,.0025);tri(e,A(mid,side),tip,c);tri(e,tip,S(mid,side),M(c,.91));}berry(A(e,[0,.0008,0]),.0011,[.75,.67,.86]);}
function cluster(p,a){let n=[16,11,6][L],radius=.020+rand()*.008;for(let j=0;j<n;j++){let az=j*2.399+a,t=j/(n-1),rad=radius*Math.sqrt(t),q=A(p,R(az,rad,.014*(1-t))),b=A(q,[0,.006,0]);tube(p,q,.0008,.00055,stem,3);tube(q,b,.0016,.0018,calyx,4);if(dry||fall){let e=A(b,[0,.003,0]);tube(b,e,.0018,.0013,[.50,.39,.23],4);}else if(stage==='young'&&j%3){berry(b,.0028,[.45,.34,.58]);}else floret(b,az,M(petal,.92+.08*rand()));}}
let n=dc([20,14,9][L],3);for(let i=0;i<n;i++){let a=i*2.399+rand()*.35,rad=(.19+.18*rand())*(.7+.3*age),h=.10+.16*rand(),old=R(a,.012),nn=dc([10,9,7][L],4);function center(t){return R(a+.17*Math.sin(t*3+i),rad*t,.014+.018*Math.sin(Math.PI*t)+h*Math.max(0,t-.60)/.40)}for(let j=1;j<=nn;j++){let t=j/nn,p=center(t);tube(old,p,.0021*(1-.55*(j-1)/nn),.0021*(1-.55*t),stem,4);if(!dry){let az=a+Math.PI/2+j*.25,len=.042*(.74+.50*rand())*[1,1.12,1.35][L];dividedLeaf(p,az,len);dividedLeaf(p,az+Math.PI,len);}if(j>2&&j<nn-1&&j%3===0&&age>.2){let az=a+(j%2?1:-1)*.94,b=A(p,R(az,.06,.014)),z=A(b,R(az,.035,.055+.035*rand()));tube(p,b,.0015,.001,stem,3);tube(b,z,.001,.0006,stem,3);if(!dry){dividedLeaf(b,az+.7,.036);dividedLeaf(b,az+.7+Math.PI,.036);}if(stage!=='leafy')cluster(z,az);}old=p;}if(stage!=='leafy')cluster(old,a);}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-glandularia-bipinnatifida",
  "scientific": "Glandularia bipinnatifida",
  "common": "Prairie Verbena",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=GLBI2",
  "morphology": "Low spreading or ascending shoots with opposite deeply dissected leaves and rounded clusters of five-lobed pink-purple flowers.",
  "notes": "UT Austin Williamson County flora reports 10–40 cm stature (0.328–1.312 ft), decumbent to ascending stems and adventitious roots where nodes touch the ground; Texas Tech reports 1–2 ft spread. Wildflower Center describes rounded pink-purple clusters and divided foliage. Short-lived perennial or annual behavior varies. Within-footprint runner and branch count represents spreading architecture; actual rooting is not drawn below grade. Recommend separate low foliage/flower patch fill capacity estimates 0/.25/.65/.85/.9/.9 (installation/Y1/Y3/Y5/Y10/mature) subject to climate, mortality and competition; not measured closure or implied perpetual survival. Do not change shared colony logic. Original stylized procedural geometry; low LOD reduces secondary leaf lobes and floret numbers. Native eligibility preserved, BONAP county status not independently rechecked. Optimized low LOD retains three pairs of visible primary lobes with a flat central blade; simplified flowers and fewer nodes reduce mass-planting cost.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds / early bloom",
    "mature": "Flowering",
    "fall": "Seed clusters",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent radial runner count, stem nodes, lateral shoots and rounded inflorescences; roots at ground-contact nodes represented by spreading stems, no off-footprint recruitment.",
  "growthProfile": {
    "scientific": "Glandularia bipinnatifida",
    "habit": "Low spreading herb with ground-contact rooting stems and dissected foliage",
    "reference": {
      "height": [
        0.328,
        1.312
      ],
      "spread": [
        1,
        2
      ],
      "foliage": null
    },
    "design": {
      "height": 0.9,
      "spread": 2,
      "initialHeight": 0.25,
      "initialSpread": 0.4,
      "heightYears": 1.5,
      "spreadYears": 2
    },
    "sources": [
      [
        "UT Austin Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Glandularia%20bipinnatifida.html"
      ],
      [
        "Texas Tech University",
        "https://www.depts.ttu.edu/plantresources/Pages/directories/landscape-info-sheets/herbaceous-info/Glandularia_bipinnatifida.php"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=GLBI2"
      ]
    ],
    "note": "UT Austin Williamson County flora reports 10–40 cm stature (0.328–1.312 ft), decumbent to ascending stems and adventitious roots where nodes touch the ground; Texas Tech reports 1–2 ft spread. Wildflower Center describes rounded pink-purple clusters and divided foliage. Short-lived perennial or annual behavior varies. Within-footprint runner and branch count represents spreading architecture; actual rooting is not drawn below grade. Recommend separate low foliage/flower patch fill capacity estimates 0/.25/.65/.85/.9/.9 (installation/Y1/Y3/Y5/Y10/mature) subject to climate, mortality and competition; not measured closure or implied perpetual survival. Do not change shared colony logic. Editable design stock and timing estimates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 67360,
      "medium": 43232,
      "low": 2628
    },
    "young": {
      "high": 100240,
      "medium": 57680,
      "low": 5652
    },
    "mature": {
      "high": 113440,
      "medium": 63560,
      "low": 6948
    },
    "fall": {
      "high": 88480,
      "medium": 53396,
      "low": 5004
    },
    "dry": {
      "high": 23200,
      "medium": 11508,
      "low": 2988
    }
  },
  "tests": "Actual repo validators after LOD optimization: 75 base, 150 development, profile errors 0; shared profile/proposed database true; visual review pending."
};
