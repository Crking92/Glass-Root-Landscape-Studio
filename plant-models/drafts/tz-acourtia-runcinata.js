// Original procedural geometry, MIT. Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],tau=Math.PI*2, lod=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]), sub=(a,b)=>a.map((x,i)=>x-b[i]), mul=(a,t)=>a.map(x=>x*t), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
const scale=stage==='young'?.62:1;
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...mul(v,scale));N.push(...n);C.push(...col)}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,r,q,col){let u=unit(cross(sub(b,a),[1,0,0])),v=unit(cross(sub(b,a),u));let ring=(p,R,t)=>add(p,add(mul(u,R*Math.cos(t)),mul(v,R*Math.sin(t))));let k=lod+4;for(let i=0;i<k;i++){let t=tau*i/k,w=tau*(i+1)/k;quad(ring(a,r,t),ring(a,r,w),ring(b,q,w),ring(b,q,t),col)}}
const dry=stage==='dry', fall=stage==='fall', green=dry?[.48,.35,.19]:fall?[.48,.49,.22]:[.23,.39,.17];
let count=dc(7+lod*2,3);
for(let i=0;i<count;i++){
let a=i*2.399+rnd()*.4,L=.105+rnd()*.10,W=L*(.19+rnd()*.06), rise=.025+rnd()*.065, pet=.018+rnd()*.025;
let at=(t,w,h=0)=>[Math.cos(a)*(pet+L*t)-Math.sin(a)*w,.012+rise*Math.sin(t*2.1)+h,Math.sin(a)*(pet+L*t)+Math.cos(a)*w];
tube([0,.008,0],at(0,0),.0015,.001,green);
let steps=lod*12+12;
let row=(j,side)=>{let t=j/steps,env=Math.pow(Math.sin(Math.PI*t),.75)*(.65+.35*t),lobe=.25+.75*Math.pow(.5+.5*Math.cos(t*tau*6),.7),tooth=j%2?.84:1;return at(t,side*W*env*lobe*tooth,-.004*env)};
for(let j=0;j<steps;j++){let a0=at(j/steps,0,.003),b0=at((j+1)/steps,0,.003);for(let side of [-1,1]){let c=row(j,side),d=row(j+1,side),col=green.map(x=>x*(.88+rnd()*.18));if(side>0){quad(a0,c,d,b0,col);quad(b0,d,c,a0,col)}else{quad(a0,b0,d,c,col);quad(c,d,b0,a0,col)}}}
}
if(stage==='mature'||fall||dry){
let heads=dc(2+Math.floor(rnd()*2),1);
for(let j=0;j<heads;j++){let a=j*2.399+rnd(),h=.16+rnd()*.13,r=.025+rnd()*.045,base=[0,.015,0],mid=[Math.cos(a)*r*.35,h*.52,Math.sin(a)*r*.35],tip=[Math.cos(a)*r,h,Math.sin(a)*r];tube(base,mid,.0018,.0013,green);tube(mid,tip,.0013,.0009,green);
let br=[.35,.40,.22];if(dry||fall)br=[.48,.35,.19];
for(let k=0;k<3;k++)for(let i=0;i<8;i++){let t=tau*(i+k*.5)/8, rr=.004+k*.0015, y=-.012+k*.003;let v=[Math.cos(t),0,Math.sin(t)],side=[-v[2],0,v[0]],b=add(tip,[v[0]*rr,y,v[2]*rr]),e=add(b,[v[0]*.003,.008,v[2]*.003]);tri(add(b,mul(side,.0015)),add(b,mul(side,-.0015)),e,br)}
let num=lod===3?37:lod===2?29:25;
for(let i=0;i<num;i++){let t=i*2.399,rr=.007*Math.sqrt(i/num),b=add(tip,[Math.cos(t)*rr,0,Math.sin(t)*rr]),v=[Math.cos(t),0,Math.sin(t)],side=[-v[2],0,v[0]];
if(fall||dry){let e=add(b,[v[0]*.004,.009,v[2]*.004]);tube(b,e,.00065,.0003,[.47,.33,.19]);for(let k=0;k<lod+3;k++){let z=t+k*tau/(lod+3),f=add(e,[Math.cos(z)*.004,.006,Math.sin(z)*.004]);tri(e,add(e,[.00025,0,0]),f,[.79,.73,.57])}}
else{let e=add(b,[v[0]*.003,.010+rnd()*.004,v[2]*.003]),col=[.76+rnd()*.12,.35+rnd()*.12,.66+rnd()*.15];tube(b,e,.00065,.0008,col);let m=add(e,[v[0]*.003,.003,v[2]*.003]),f=add(m,[v[0]*.004,-.001,v[2]*.004]);quad(add(e,mul(side,.0007)),add(e,mul(side,-.0007)),add(m,mul(side,-.0015)),add(m,mul(side,.0015)),col);tri(add(m,mul(side,.0015)),add(m,mul(side,-.0015)),f,col);tube(e,add(e,[0,.003,0]),.00035,.00025,[.92,.75,.85])}
}}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-acourtia-runcinata",
  "scientific": "Acourtia runcinata",
  "common": "Featherleaf Desertpeony",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACRU3",
  "morphology": "Low basal rosette of deeply pinnately lobed, finely toothed oblong leaves; nearly leafless flower stalks bearing pink-lavender composite heads, narrow involucral bracts and pale pappus. Sources: Wildflower Center indexed profile; https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250066007 ; https://www.texaswildbuds.com/acourtia-runcinata.html",
  "notes": "Original artistic approximation of leaf curvature, lobe spacing, floret limbs, color and density. Fall/dry are illustrative fruiting and desiccated states, not fixed phenology. No browser review. WFC describes a perennial with lobed leaves and height up to about 1 ft. Indexed FNA species description identifies clustered fleshy spindle-shaped roots; full eFloras page could not be opened. Storage roots do not establish creeping rhizomes or rooting runners. Individual basal rosette; no automatic colony fill. Size review recommended because existing 1.5 ft target exceeds published upper height.",
  "triangleCounts": {
    "leafy": {
      "high": 5174,
      "medium": 3300,
      "low": 1818
    },
    "young": {
      "high": 5174,
      "medium": 3300,
      "low": 1818
    },
    "mature": {
      "high": 8771,
      "medium": 4962,
      "low": 3675
    },
    "fall": {
      "high": 7550,
      "medium": 4382,
      "low": 3000
    },
    "dry": {
      "high": 7550,
      "medium": 4382,
      "low": 3000
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Basal foliage",
    "young": "Young rosette",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry foliage and heads"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Adds deeply lobed rosette leaves and flower stalks; retains exact mature buffers and independent seasonal states.",
  "growthProfile": {
    "scientific": "Acourtia runcinata",
    "habit": "Low perennial basal rosette, pink-purple heads on slender stalks, fleshy clustered roots",
    "reference": {
      "height": [
        0,
        1
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 1.5,
      "initialHeight": 0.2,
      "initialSpread": 0.25,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ACRU3"
      ],
      [
        "FNA indexed species description (full page inaccessible)",
        "https://www.efloras.org/florataxon.aspx?flora_id=1&taxon_id=250066007"
      ]
    ],
    "note": "WFC upper height about one foot; zero means unknown lower bound, spread unknown. Retain editable legacy 1.5 x 1.5 ft envelope, recommend lower default review for new placements. Stock and timing estimates; BONAP county eligibility not independently rechecked."
  },
  "growthArchitecture": true
};
