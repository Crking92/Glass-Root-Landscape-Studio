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
const n=Math.round(1+3*d);for(let i=0;i<n;i++){const a=i*2.39996,root=rad(a,i===0?0:.15,0);for(let k=0;k<Math.round([6,10,15][L]*(.55+.45*d));k++){const q=k*2.39996+a;if(!dry)leaf(root,q,j(.15,.28),.045,shade(green,j(.8,1.2)),'tooth',j(.3,.75));else tube(root,add(root,rad(q,.10,.10)),.006,.002,tan,3)}for(let k=0;k<Math.round(1+2*d);k++){const q=a+k*2.4,H=j(.82,1.35);shoot(root,q,H,j(.025,.085),Math.round(8+5*d),dry?tan:stem,(p,t,z)=>{if(t<.54&&!dry){leaf(p,q+1.5,.09*(1-t),.023,green,'tooth');leaf(p,q-1.5,.09*(1-t),.023,green,'tooth')}if(t>.55&&stage!=='leafy')for(const side of [-1,1]){const b=add(p,rad(q+side*1.4,.016,.005));if(bloom)lip(b,q+side*1.4,.045,[.58,.075,.18]);else berry(b,.007,tan)}})}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};}
export const metadata={
  "id": "tz-salvia-pentstemonoides",
  "scientific": "Salvia pentstemonoides",
  "common": "Big Red Sage",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=SAPE15",
  "morphology": "https://www.fws.gov/species/big-red-sage-salvia-pentstemonoides",
  "notes": "FWS stalks to 5 ft; Missouri Botanical Garden 3–5 ft. Preserve existing orthographic spelling. Rootstock clump with increasing basal rosettes and upright flower stalks, not a continuous mat. Numerical validation passed; visual density, reproductive geometry and browser performance remain unreviewed. Existing nativity flags unchanged; county map not independently checked.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early flowering",
    "mature": "Mature",
    "fall": "Late season / fruit",
    "dry": "Dormant or stressed"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "FWS stalks to 5 ft; Missouri Botanical Garden 3–5 ft. Preserve existing orthographic spelling. Rootstock clump with increasing basal rosettes and upright flower stalks, not a continuous mat.",
  "growthProfile": {
    "scientific": "Salvia pentstemonoides",
    "habit": "Basal herbaceous crown with tall dark red flowering spikes",
    "reference": {
      "height": [
        3,
        5
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4,
      "spread": 2,
      "initialHeight": 0.65,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=SAPE15"
      ],
      [
        "US Fish and Wildlife Service",
        "https://www.fws.gov/species/big-red-sage-salvia-pentstemonoides"
      ],
      [
        "Missouri Botanical Garden",
        "https://plantfinder.mobot.org/PlantFinderDetails.aspx?.=&isprofile=0&taxonid=281515"
      ]
    ],
    "note": "FWS stalks to 5 ft; Missouri Botanical Garden 3–5 ft. Preserve existing orthographic spelling. Rootstock clump with increasing basal rosettes and upright flower stalks, not a continuous mat. Editable design, installation stock and timing are estimates, not measured rates."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 7632,
      "medium": 5408,
      "low": 3552
    },
    "young": {
      "high": 13392,
      "medium": 8864,
      "low": 5856
    },
    "mature": {
      "high": 13392,
      "medium": 8864,
      "low": 5856
    },
    "fall": {
      "high": 9360,
      "medium": 7136,
      "low": 5280
    },
    "dry": {
      "high": 3336,
      "medium": 3216,
      "low": 3120
    }
  },
  "tests": "75 base and 150 developmental cases passed using actual repository validate and validateDevelopment functions; zero errors or warnings. StudioGrowth.validProfile and validPublished both passed. CLI not run; browser/visual approval pending."
};
