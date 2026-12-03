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
const n=Math.round(4+15*d);for(let i=0;i<n;i++){const a=i*2.39996+j(-.2,.2);shoot(rad(a,j(.003,.025),0),a,j(.10,.19),j(.045,.15),Math.round(4+5*d),stem,(p,t,k)=>{for(const side of [-1,1])leaf(p,a+side*1.45,j(.012,.024),.006,shade(dry?[.29,.34,.19]:green,j(.8,1.2)),'oval',.1);if(t>.45&&stage!=='leafy'){const q=a+(k%2?1:-1);if(bloom)lip(p,q,.019,[.36,.22,.70]);else berry(p,.004,[.31,.34,.19])}if(k%2===0&&d>.25){const q=a+1,tip=add(p,rad(q,.025,.015));tube(p,tip,.0015,.0008,stem,3);leaf(tip,q,.019,.005,green);if(bloom&&r()<.65)lip(tip,q,.015,[.43,.28,.79])}})}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-scutellaria-wrightii",
  "scientific": "Scutellaria wrightii",
  "common": "Wright's Skullcap",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SCWR2",
  "morphology": "https://www.npsot.org/posts/native-plant/scutellaria-wrightii/",
  "notes": "NPSOT 0.5–0.75 ft height and 0.5–1 ft spread; evergreen. Wildflower Center lists synonym Scutellaria resinosa; exact palette name retained. Branching, paired blades and hooded flowers change; no verified stolons. Numerical validation passed; visual density, reproductive geometry and browser performance remain unreviewed. Existing nativity flags unchanged; county map not independently checked.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature",
    "fall": "Late season / fruit",
    "dry": "Dormant or stressed"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "NPSOT 0.5–0.75 ft height and 0.5–1 ft spread; evergreen. Wildflower Center lists synonym Scutellaria resinosa; exact palette name retained. Branching, paired blades and hooded flowers change; no verified stolons.",
  "growthProfile": {
    "scientific": "Scutellaria wrightii",
    "habit": "Low densely branched skullcap with purple hooded flowers",
    "reference": {
      "height": [
        0.5,
        0.75
      ],
      "spread": [
        0.5,
        1
      ],
      "foliage": null
    },
    "design": {
      "height": 0.75,
      "spread": 1,
      "initialHeight": 0.2,
      "initialSpread": 0.25,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SCWR2"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/scutellaria-wrightii/"
      ]
    ],
    "note": "NPSOT 0.5–0.75 ft height and 0.5–1 ft spread; evergreen. Wildflower Center lists synonym Scutellaria resinosa; exact palette name retained. Branching, paired blades and hooded flowers change; no verified stolons. Editable design, installation stock and timing are estimates, not measured rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 8512,
      "medium": 5168,
      "low": 3496
    },
    "young": {
      "high": 14112,
      "medium": 8528,
      "low": 5736
    },
    "mature": {
      "high": 14112,
      "medium": 8528,
      "low": 5736
    },
    "fall": {
      "high": 9652,
      "medium": 6308,
      "low": 4636
    },
    "dry": {
      "high": 9652,
      "medium": 6308,
      "low": 4636
    }
  },
  "tests": "75 base and 150 developmental cases passed using actual repository validate and validateDevelopment functions; zero errors or warnings. StudioGrowth.validProfile and validPublished both passed. CLI not run; browser/visual approval pending."
};
