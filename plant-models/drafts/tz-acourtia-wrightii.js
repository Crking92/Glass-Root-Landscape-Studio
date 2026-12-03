// Original MIT procedural geometry; no imported assets.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0; const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[], T=Math.PI*2, q=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,ra,rb,col,k=5){let w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);for(let j=0;j<k;j++){let f=t=>add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),x=f(T*j/k),y=f(T*(j+1)/k);quad(add(a,mul(x,ra)),add(a,mul(y,ra)),add(b,mul(y,rb)),add(b,mul(x,rb)),col)}}
let dry=stage==='dry', bloom=stage==='mature'||stage==='young', fruit=stage==='fall', scale=stage==='young'?.72:1;
const stem=dry?[.48,.35,.23]:[.31,.43,.20];
function leaf(a,ang,L){let d=[Math.cos(ang),.16+r()*.25,Math.sin(ang)],v=[-Math.sin(ang),0,Math.cos(ang)], prev=null, col=fruit?[.46,.48,.22]:[.24+r()*.12,.43+r()*.12,.19];let k=4*q+2;for(let j=0;j<=k;j++){let t=j/k,w=L*.23*Math.pow(Math.sin(Math.PI*t),.75)*(j%2?.86:1),m=add(a,mul(d,L*t));m[1]-=.025*t*t;let l=add(m,mul(v,w)),h=add(m,mul(v,-w));l[1]-=w*.25;h[1]-=w*.25;if(prev){quad(prev[0],prev[1],m,l,col);quad(prev[1],prev[2],h,m,mul(col,.88))}prev=[l,m,h]}tube(a,add(a,mul(d,L*.85)),.00065,.0002,[.45,.55,.27],3)}
function head(a){let base=add(a,[0,-.009,0]);tube(base,a,.004,.007,[.42,.49,.24],6);let count=8+q;for(let j=0;j<count;j++){let t=j*2.39996,rad=.006*Math.sqrt(j/count),p=add(a,[rad*Math.cos(t),0,rad*Math.sin(t)]);if(bloom){let tip=add(p,[.003*Math.cos(t),.009+r()*.003,.003*Math.sin(t)]);tube(p,tip,.0008,.0014,[.78,.37,.57],4);for(let k=0;k<5;k++){let z=T*k/5+t, v=[Math.cos(z),0,Math.sin(z)],w=[-v[2],0,v[0]],end=add(tip,add(mul(v,.0028),[0,.002,0]));tri(tip,add(end,mul(w,.0007)),add(end,mul(w,-.0007)),[.94,.57+r()*.13,.75])}}else{let tip=add(p,[0,.008,0]);tube(p,tip,.0009,.0005,[.42,.29,.17],3);for(let k=0;k<q+3;k++){let z=T*k/(q+3);tri(tip,add(tip,[.004*Math.cos(z),.007,.004*Math.sin(z)]),add(tip,[.004*Math.cos(z+.13),.007,.004*Math.sin(z+.13)]),[.78,.72,.59])}}}}
for(let i=0;i<dc(5+q*3,2);i++){let a=i*2.39996+r()*.3,H=(.36+r()*.22)*scale,R=.09+r()*.13,prev=[.035*Math.cos(a),0,.035*Math.sin(a)];const nodes=dc(8,5);for(let j=1;j<=nodes;j++){let t=j/nodes,p=[R*t*t*Math.cos(a),H*t,R*t*t*Math.sin(a)];tube(prev,p,.0035*(1-.7*(j-1)/nodes),.0035*(1-.7*t),stem);if(!dry&&j<nodes)leaf(p,a+j*2.39996,(.055+r()*.055)*(1-.45*t)*scale);if(j>=Math.min(5,nodes-1)&&j<=nodes-1){let z=a+j*2.39996,b=add(p,[.065*Math.cos(z),.09,.065*Math.sin(z)]);tube(p,b,.0018,.0008,stem);if(!dry)leaf(add(p,mul(sub(b,p),.45)),z+1,.045);if(bloom||fruit||dry){for(let k=0;k<dc(q+2,2);k++){let f=k*T/(q+2),e=add(b,[.022*Math.cos(f),.025+r()*.012,.022*Math.sin(f)]);tube(b,e,.0008,.0004,stem,4);head(e)}}}prev=p}if(bloom||fruit||dry)head(prev)}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}

export const metadata={
  "id": "tz-acourtia-wrightii",
  "scientific": "Acourtia wrightii",
  "common": "Brownfoot",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACWR5",
  "morphology": "Branched perennial herb, alternate simple finely toothed wavy leaves, terminal clusters of rose-pink heads with 8–12 florets; typical height 0.46–0.61 m. Source: primary profile.",
  "notes": "Original artistic approximations: branching, leaf tooth spacing, five-lobed floret geometry, pappus and stage colors; stages are illustrative, not calendar phenology. No county nativity assertion. Wildflower Center documents branched perennial with seed propagation, University of Arizona Extension describes shrub-like branching and brown woolly stem bases. No confirmed exact-taxon clonal mechanism in retrieved sources; individual crown growth only, no automatic recruitment. Dry stems illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 9940,
      "medium": 6050,
      "low": 3120
    },
    "young": {
      "high": 46340,
      "medium": 27412,
      "low": 14016
    },
    "mature": {
      "high": 46340,
      "medium": 27412,
      "low": 14016
    },
    "fall": {
      "high": 43876,
      "medium": 24552,
      "low": 11856
    },
    "dry": {
      "high": 35476,
      "medium": 19712,
      "low": 9616
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young flowering",
    "mature": "Mature flowering",
    "fall": "Seedheads",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Adds basal stems, leaf nodes, laterals and clustered flower heads while retaining exact mature buffers.",
  "growthProfile": {
    "scientific": "Acourtia wrightii",
    "habit": "Branched perennial herb with alternate toothed leaves and rose-pink terminal heads",
    "reference": {
      "height": [
        1.5,
        2
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.3,
      "initialSpread": 0.3,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ACWR5"
      ],
      [
        "University of Arizona Extension",
        "https://yavapaiplants.extension.arizona.edu/acourtia-wrightii"
      ]
    ],
    "note": "WFC typical height 1.5–2 ft, occasionally up to about 4 ft; spread unverified. Existing editable 1.5 x 1.5 ft target retained. Stock/timing estimates; BONAP county verification not repeated."
  },
  "growthArchitecture": true
};
