// Original procedural mesh; MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),L=Math.max(0,['high','medium','low'].indexOf(detail)),dc=(n,m)=>Math.round(m+(n-m)*age);let state=seed>>>0;const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],A=(a,b)=>a.map((v,i)=>v+b[i]),S=(a,b)=>a.map((v,i)=>v-b[i]),M=(a,s)=>a.map(v=>v*s),U=a=>M(a,1/(Math.hypot(...a)||1)),X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],R=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
const dry=stage==='dry',fall=stage==='fall',bloom=stage!=='leafy'&&!dry;
function tri(a,b,c,col){const n=U(X(S(b,a),S(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function tube(a,b,r,s,col,k=[8,6,4][L]){let d=U(S(b,a)),u=U(X(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=X(d,u);for(let i=0;i<k;i++){const o=j=>A(M(u,Math.cos(j*6.283185/k)),M(v,Math.sin(j*6.283185/k))),x=o(i),z=o(i+1),aa=A(a,M(x,r)),bb=A(a,M(z,r)),cc=A(b,M(x,s)),dd=A(b,M(z,s));tri(aa,bb,cc,col);tri(bb,dd,cc,col)}}
function berry(p,r,c){const n=[6,5,4][L];for(let j=0;j<n;j++){let a=A(p,R(j*6.283185/n,r)),b=A(p,R((j+1)*6.283185/n,r));tri(A(p,[0,r,0]),a,b,c);tri(A(p,[0,-r,0]),b,a,M(c,.77))}}
function blade(p,a,len,w,tilt,col){const t=A(p,R(a,len,tilt)),m=A(p,R(a,len*.44,tilt*.5+.008)),s=R(a+1.5708,w),l=A(m,s),r=S(m,s),ridge=A(m,[0,w*.19,0]);tri(p,l,ridge,col);tri(l,t,ridge,col);tri(p,ridge,r,M(col,.79));tri(ridge,t,r,M(col,.79))}
const wood=[.48,.43,.35],green=[.23,.43,.34],H=.18+6.7*age*age,rr=.14+.19*age,segments=dc(26,4);let old=[0,0,0];for(let j=1;j<=segments;j++){let t=j/segments,p=[.10*t*t,H*t,.04*Math.sin(t*2)];tube(old,p,rr*(1.08-.2*t),rr*(.99-.14*t),wood);if(j>segments*.62||age<.3)for(let k=0;k<[7,5,4][L];k++){let a=k*6.283185/[7,5,4][L]+j*.9,b=A(p,R(a,rr*.85));tri(A(b,R(a+.5,rr*.45,-.10)),A(b,R(a-.5,rr*.45,-.10)),A(b,R(a,rr*.30,.14)),[.41,.36,.26]);}old=p}
const crown=old,n=dc([30,22,15][L],5);for(let i=0;i<n;i++){let a=i*2.399+rand()*.15,t=i/n,pet=(.45+1.0*Math.sin(Math.PI*t*.85))*(.56+.44*age),pitch=.80-1.05*t,b=A(crown,R(a,pet*.45,pet*pitch*.52)),hub=A(crown,R(a,pet,pet*pitch));tube(crown,b,.042,.026,[.30,.43,.24]);tube(b,hub,.026,.013,[.32,.47,.25]);let fan=(.75+.58*rand())*(.60+.40*age),nseg=[26,18,12][L];for(let j=0;j<nseg;j++){let u=j/(nseg-1),az=a+(u-.5)*2.65,sz=fan*(.72+.28*Math.sin(Math.PI*u)),rise=(.32-.72*t)*sz,tip=A(hub,R(az,sz,rise-.22*sz)),bend=A(hub,R(az,sz*.62,rise*.7)),left=A(bend,R(az-1.5708,sz*.045)),right=A(bend,R(az+1.5708,sz*.045)),ridge=A(bend,[0,.045,0]),col=dry&&t>.78?[.48,.39,.21]:M(green,.91+.08*rand());tri(hub,left,ridge,col);tri(hub,ridge,right,M(col,.82));tri(left,tip,ridge,col);tri(ridge,tip,right,M(col,.82))}
if(bloom&&i%5===0&&age>.55){let end=A(crown,R(a,pet*.8,-.25));tube(crown,end,.012,.005,wood,4);for(let k=0;k<5;k++){let z=A(end,R(a+k*.6,.15,.04*k));tube(end,z,.004,.002,wood,3);for(let j=0;j<4;j++)berry(A(z,R(j*2.399,.03)),.012,fall?[.18,.14,.10]:[.85,.83,.58]);}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-sabal-mexicana",
  "scientific": "Sabal mexicana",
  "common": "Texas Palmetto",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SAME8",
  "morphology": "Stocky solitary trunk supporting blue-green, segmented, costapalmate fans.",
  "notes": "Source describes lower Rio Grande native range. No new county eligibility claim. Seed recruitment, not creeping spread. Stylized original geometry; leaf counts and reproductive structures simplified. County BONAP not independently rechecked.",
  "framing": "bounds",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Mature foliage",
    "fall": "Late season",
    "dry": "Older fronds"
  },
  "growthArchitecture": true,
  "architectureNote": "Trunk segment, petiole, fan and leaf-base scar counts change independently; delayed trunk elongation.",
  "growthProfile": {
    "scientific": "Sabal mexicana",
    "habit": "Stocky solitary trunk supporting blue-green, segmented, costapalmate fans.",
    "reference": {
      "height": [
        20,
        48
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 30,
      "spread": 15,
      "initialHeight": 3,
      "initialSpread": 3,
      "heightYears": 30,
      "spreadYears": 12
    },
    "sources": [
      [
        "Texas State Historical Association",
        "https://www.tshaonline.org/handbook/entries/texas-palm"
      ],
      [
        "Texas A&M Forest Service",
        "https://texastreeplanting.tamu.edu/display_onetree.aspx?tid=91"
      ]
    ],
    "note": "Source describes lower Rio Grande native range. No new county eligibility claim. Seed recruitment, not creeping spread. Unknown spread null; zero lower limit denotes upper-only range. Design stock and timing estimated."
  },
  "triangleCounts": {
    "leafy": {
      "high": 4566,
      "medium": 2474,
      "low": 1208
    },
    "young": {
      "high": 6234,
      "medium": 3664,
      "low": 1802
    },
    "mature": {
      "high": 6234,
      "medium": 3664,
      "low": 1802
    },
    "fall": {
      "high": 6234,
      "medium": 3664,
      "low": 1802
    },
    "dry": {
      "high": 4566,
      "medium": 2474,
      "low": 1208
    }
  },
  "ready": true,
  "tests": "Actual repository validator functions: 75 base, 150 development; profile errors 0. Visual/browser review pending. []"
};
