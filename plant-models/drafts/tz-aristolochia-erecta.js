// Original MIT procedural swanflower, no external assets.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let state=seed>>>0;const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],q=detail==='high'?12:detail==='medium'?8:5;
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col);}
function quad(a,b,c,d,col,back=false){tri(a,b,c,col);tri(a,c,d,col);if(back){tri(c,b,a,col);tri(d,c,a,col);}}
function sweep(points,radii,col,n=q,rib=0){let rings=points.map((p,i)=>{let d=unit(sub(points[Math.min(i+1,points.length-1)],points[Math.max(0,i-1)])),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);return Array.from({length:n},(_,j)=>{let a=j*2*Math.PI/n,r=radii[i]*(1+rib*Math.cos(5*a));return add(p,add(mul(u,r*Math.cos(a)),mul(v,r*Math.sin(a))));});});for(let i=0;i<rings.length-1;i++)for(let j=0;j<n;j++){let k=(j+1)%n;quad(rings[i][j],rings[i][k],rings[i+1][k],rings[i+1][j],col);}}
const dry=stage==='dry',fall=stage==='fall',green=fall?[.55,.48,.24]:[.31,.49,.19],stem=dry?[.48,.35,.22]:[.35,.45,.23];
function leaf(p,a){let l=.10+rnd()*.045,w=.003+rnd()*.002,u=[Math.cos(a),0,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)],prev=null;for(let i=0;i<=q;i++){let t=i/q,mid=add(p,add(mul(u,l*t),[0,l*(.65*t-.68*t*t),0])),width=w*Math.pow(Math.sin(Math.PI*t),.7)+.00005;let row=[add(mid,mul(v,-width)),add(mid,[0,width*.25,0]),add(mid,mul(v,width))];if(prev){quad(prev[0],row[0],row[1],prev[1],green,true);quad(prev[1],row[1],row[2],prev[2],mul(green,.86),true);}prev=row;}}
function bloom(p,a){let u=[Math.cos(a),0,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)],at=(x,y)=>add(p,add(mul(u,x),[0,y,0]));sweep([p,at(.006,.012),at(.013,.023)],[.001,.001,.001],stem,5);sweep([at(.013,.023),at(.019,.029),at(.024,.035),at(.025,.043),at(.022,.052),at(.015,.057)],[.002,.0045,.004,.0022,.002,.003], [.39,.16,.20]);let prev=null;for(let i=0;i<=q*2;i++){let t=i/(q*2),mid=at(.015+.034*t+.012*Math.sin(Math.PI*t),.057+.055*Math.sin(Math.PI*t*.85)-.025*t),w=.005*Math.pow(Math.sin(Math.PI*(.08+.92*t)),.6)+.0001;let row=[add(mid,mul(v,-w)),add(mid,[0,.0015*Math.sin(Math.PI*t),0]),add(mid,mul(v,w))];if(prev){let c=i%4===2?[.73,.61,.53]:[.39,.10,.19];quad(prev[0],row[0],row[1],prev[1],c,true);quad(prev[1],row[1],row[2],prev[2],i%5===3?[.70,.57,.51]:[.48,.14,.24],true);}prev=row;}}
function capsule(p,a){let u=[Math.cos(a),0,Math.sin(a)],at=(x,y)=>add(p,add(mul(u,x),[0,y,0]));sweep([p,at(.01,.012),at(.02,.019)],[.001,.001,.001],stem,5);sweep([at(.02,.019),at(.025,.023),at(.031,.029),at(.039,.035),at(.043,.038)],[.001,.006,.008,.006,.0006],dry?[.42,.29,.15]:[.48,.52,.24],detail==='low'?5:10,.15);}
let count=dc(stage==='young'?3:5,2);for(let k=0;k<count;k++){let a=k*2.399+rnd()*.5,h=.095+rnd()*.075,reach=.055+rnd()*.065,u=[Math.cos(a),0,Math.sin(a)],pts=[];const nodes=dc(6,4);for(let i=0;i<=nodes;i++){let t=i/nodes;pts.push(add(mul(u,reach*t*t),[0,h*(t-.12*t*t),0]));}sweep(pts,pts.map((_,i)=>.0017-i*.00018),stem,Math.max(5,q));for(let i=1;i<=nodes;i++){let angle=a+(i%2?1:-1)*(1+rnd()*.5);if(!dry)leaf(pts[i],angle);if(stage==='mature'&&i===Math.min(nodes,4+(k%2)))bloom(pts[i],angle);if((fall||dry)&&i===4&&k%2===0)capsule(pts[i],angle);}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-aristolochia-erecta",
  "scientific": "Aristolochia erecta",
  "common": "Swanflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ARER",
  "morphology": "Low erect to sprawling herb, narrow lance-linear leaves, solitary axillary curved brown-purple calyx with single strap limb, ribbed ovoid capsule. Confirmed via Flora of North America at https://test.worldfloraonline.org/taxon/wfo-0000547771 and https://www.npsot.org/posts/native-plant/aristolochia-erecta/; burgundy and pale markings corroborated by https://tpwmagazine.com/wildlife-conservation/swanflowers-serve-as-hosts-to-pipevine-swallowtails/.",
  "notes": "Original artistic approximation of stem count, curvature, calyx markings and seasonal persistence; primary profile link retained but not directly retrieved. Dry stage shows residual stems and capsules, not a phenology prediction. No browser review. Wildflower Center and NPSOT describe a low, sprawling deciduous perennial and Pipevine swallowtail larval host. Sprawling stems alone do not demonstrate rooting runners; no continuous colony fill without stronger evidence. Existing palette height/spread 1.5 ft are larger than the source ranges, recommend review for new placements, preserve existing saved dimensions.",
  "triangleCounts": {
    "leafy": {
      "high": 3600,
      "medium": 2400,
      "low": 1500
    },
    "young": {
      "high": 2160,
      "medium": 1440,
      "low": 900
    },
    "mature": {
      "high": 5260,
      "medium": 3540,
      "low": 2250
    },
    "fall": {
      "high": 3900,
      "medium": 2700,
      "low": 1680
    },
    "dry": {
      "high": 1020,
      "medium": 780,
      "low": 480
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Capsules",
    "dry": "Dry remnants"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Adds stems, nodes, narrow leaves and flower positions, with exact original mature buffers.",
  "growthProfile": {
    "scientific": "Aristolochia erecta",
    "habit": "Low erect to sprawling deciduous perennial herb",
    "reference": {
      "height": [
        0.5,
        0.75
      ],
      "spread": [
        0.25,
        0.5
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.2,
      "initialSpread": 0.2,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ARER"
      ],
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/aristolochia-erecta/"
      ]
    ],
    "note": "NPSOT reports 6–9 inches height and 3–6 inches spread; WFC upper height about 10 inches. Preserve editable legacy 1.5 x 1.5 ft design for compatibility; recommend coordinator review smaller default for new plants. Installation/timing estimates. NPSOT links BONAP map taxon 1802; county colors not independently verified."
  },
  "growthArchitecture": true
};
