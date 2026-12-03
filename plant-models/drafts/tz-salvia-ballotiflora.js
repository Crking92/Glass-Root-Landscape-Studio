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
const n=Math.round(4+9*d);for(let i=0;i<n;i++){const a=i*2.39996+j(-.2,.2);shoot(rad(a,.025,0),a,j(.85,1.45),j(.18,.55),Math.round(5+5*d),wood,(p,t,k)=>{if(k<2)return;for(const z of [-1,1]){const q=a+z*j(.8,1.3),tip=add(p,rad(q,.16,.14));tube(p,tip,.006,.002,[.48,.43,.36]);for(let k2=1;k2<=Math.round(2+3*d);k2++){const b=mix(p,tip,k2/Math.round(2+3*d));if(!dry){leaf(b,q+1.3,.052,.017,green,'tooth');leaf(b,q-1.3,.052,.017,green,'tooth')}if(bloom&&k2>=2&&r()<.5)lip(b,q,.014,[.37,.40,.79]);if(fall&&k2===3)berry(b,.004,tan)}}})}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-salvia-ballotiflora",
  "scientific": "Salvia ballotiflora",
  "common": "Shrubby Blue Sage",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SABA5",
  "morphology": "https://texaswildbuds.com/salvia-ballotiflora.html",
  "notes": "Regional flora summary 4–6 ft tall and 2–3 ft wide. Gray twigs, rough toothed leaves, small blue bilabiate flowers. Branch and node counts change. Numerical validation passed; visual density, reproductive geometry and browser performance remain unreviewed. Existing nativity flags unchanged; county map not independently checked. Low-detail geometry is relatively costly; prioritize LOD/performance refinement before large mass placements.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature",
    "fall": "Late season / fruit",
    "dry": "Dormant or stressed"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Regional flora summary 4–6 ft tall and 2–3 ft wide. Gray twigs, rough toothed leaves, small blue bilabiate flowers. Branch and node counts change.",
  "growthProfile": {
    "scientific": "Salvia ballotiflora",
    "habit": "Fine-branched woody sage with small blue axillary flowers",
    "reference": {
      "height": [
        4,
        6
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 5,
      "spread": 3,
      "initialHeight": 1,
      "initialSpread": 0.7,
      "heightYears": 5,
      "spreadYears": 5
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SABA5"
      ],
      [
        "Texas Wildbuds",
        "https://texaswildbuds.com/salvia-ballotiflora.html"
      ]
    ],
    "note": "Regional flora summary 4–6 ft tall and 2–3 ft wide. Gray twigs, rough toothed leaves, small blue bilabiate flowers. Branch and node counts change. Editable design, installation stock and timing are estimates, not measured rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 68432,
      "medium": 49712,
      "low": 30992
    },
    "young": {
      "high": 86592,
      "medium": 60608,
      "low": 38256
    },
    "mature": {
      "high": 86592,
      "medium": 60608,
      "low": 38256
    },
    "fall": {
      "high": 71240,
      "medium": 52520,
      "low": 33800
    },
    "dry": {
      "high": 2912,
      "medium": 2912,
      "low": 2912
    }
  },
  "tests": "75 base and 150 developmental cases passed using actual repository validate and validateDevelopment functions; zero errors or warnings. StudioGrowth.validProfile and validPublished both passed. CLI not run; browser/visual approval pending."
};
