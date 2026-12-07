// Original trumpet creeper geometry, MIT. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),grow=(a,b)=>Math.round(a+(b-a)*age);

let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[],l=Math.max(0,['high','medium','low'].indexOf(detail)),dry=stage==='dry',fall=stage==='fall',young=stage==='young';
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
const radial=(a,r,y=0)=>[Math.cos(a)*r,y,Math.sin(a)*r];
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function rings(a,b,r,t,col,k=[10,7,5][l],lobes=0){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);const p=(o,rr,j,w)=>{let h=j*2*Math.PI/k;return add(o,mul(add(mul(u,Math.cos(h)),mul(v,Math.sin(h))),rr*(1+w*Math.cos(5*h))))};for(let j=0;j<k;j++){const A=p(a,r,j,0),B=p(a,r,j+1,0),D=p(b,t,j,lobes),E=p(b,t,j+1,lobes);tri(A,B,D,col);tri(B,E,D,col)}}
const bark=[.36,.24,.14],green=fall?[.58,.49,.16]:[.22,.43,.13];
function leaflet(p,a,len){const d=radial(a,1,.16),w=radial(a+Math.PI/2,1),steps=[8,6,4][l];let prev=p,pl=p,pr=p;for(let i=1;i<=steps;i++){let t=i/steps,mid=add(p,mul(d,len*t)),width=len*.24*Math.sin(Math.PI*t)**.8*(i%2?.78:1),left=add(mid,mul(w,width)),right=sub(mid,mul(w,width));mid=add(mid,[0,.009*Math.sin(Math.PI*t),0]);tri(prev,pl,left,green);tri(prev,left,mid,green);tri(prev,mid,right,mul(green,.85));tri(prev,right,pr,mul(green,.85));prev=mid;pl=left;pr=right}}
function compound(p,a){let d=radial(a,1,.22),q=add(p,mul(d,.27));rings(p,q,.002,.0008,green,4);for(let j=1;j<=4;j++){let b=add(p,mul(d,.052*j));for(let sign of [-1,1])leaflet(b,a+sign*.92,.095-.008*j)}leaflet(q,a,.083)}
function flower(p,a){const d=radial(a,1,.42),q=add(p,mul(d,.025)),r=add(p,mul(d,.065)),t=add(p,mul(d,.085));rings(p,q,.006,.009,[.45,.28,.10],5);if(young){rings(q,r,.009,.002,[.78,.25,.07],8);return}const k=[20,15,10][l];rings(q,r,.009,.019,[.84,.22,.045],k);rings(r,t,.019,.032,[.96,.34,.065],k,.20);rings(t,r,.030,.016,[.66,.12,.025],k,.0)}
for(let i=0;i<grow(1,[6,4,3][l]);i++){const a=i*2.399+rnd()*.5,H=(2.5+rnd()*1.1)*(young?.75:1);let prev=radial(a,.07);for(let j=1,nodes=grow(7,16);j<=nodes;j++){let t=j/nodes,p=radial(a+.65*Math.sin(t*5+i),.09+.35*t,H*t);rings(prev,p,.025*(1-.85*t),.024*(1-.85*t),bark);if(t<13/16){for(let k=0;k<3;k++){let root=add(p,radial(a+Math.PI+.25*k,.045,-.045));rings(p,root,.002,.0005,bark,4)}}if(t>3/16&&j%2===0){let az=a+j*1.7,b=add(p,radial(az,.32+.25*rnd(),.13));rings(p,b,.006,.002,bark);if(!dry){compound(b,az+.8);compound(b,az-.8);compound(add(p,mul(sub(b,p),.5)),az+2.1)}if(t>=10/16&&stage!=='leafy'){for(let k=0;k<[5,4,3][l];k++){let angle=az+k*1.25,tip=add(b,radial(angle,.07,.06));rings(b,tip,.002,.001,bark,4);if(fall||dry){let end=add(tip,radial(angle,.025,-.14));rings(tip,add(tip,mul(sub(end,tip),.5)),.004,.012,[.48,.33,.16],6);rings(add(tip,mul(sub(end,tip),.5)),end,.012,.001,[.48,.33,.16],6)}else flower(tip,angle)}}}prev=p}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-campsis-radicans",
  "scientific": "Campsis radicans",
  "common": "Trumpet Creeper",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CARA2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=CARA2",
  "notes": "Original stylized supported climbing vine segment, woody stems with aerial rootlets, opposite odd-pinnate serrated leaflets, terminal orange-red five-lobed trumpet flowers and elongated capsules. Support not included; seasonal stages illustrative. Profile verification from prior run; not independently repeated here. Growth retrofit: Development adds climbing shoots, stem nodes and lateral leaf/flower-bearing branches. Existing palette target retained.",
  "triangleCounts": {
    "leafy": {
      "high": 39516,
      "medium": 19744,
      "low": 9996
    },
    "young": {
      "high": 43596,
      "medium": 21920,
      "low": 11220
    },
    "mature": {
      "high": 56076,
      "medium": 26656,
      "low": 12804
    },
    "fall": {
      "high": 43356,
      "medium": 21792,
      "low": 11148
    },
    "dry": {
      "high": 8328,
      "medium": 4488,
      "low": 2706
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Buds",
    "mature": "Trumpet flowers",
    "fall": "Capsules and autumn foliage",
    "dry": "Bare woody vine and capsules"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds climbing shoots, stem nodes and lateral leaf/flower-bearing branches.",
  "growthProfile": {
    "scientific": "Campsis radicans",
    "habit": "Woody climbing vine with aerial rootlets, pinnate foliage and terminal trumpet flowers.",
    "reference": {
      "height": [
        0,
        35
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 30,
      "spread": 4.5,
      "initialHeight": 2,
      "initialSpread": 1,
      "heightYears": 8,
      "spreadYears": 5
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=cara2"
      ]
    ],
    "note": "Reference is potential supported climbing length, not freestanding height. Preserve palette dimensions; support required. Rootlet attachment approximated; no automatic colony expansion. Stock dimensions and calendar growth durations are illustrative estimates."
  }
};
