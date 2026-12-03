export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),P=[],N=[],C=[],lod={high:0,medium:1,low:2}[detail],tau=2*Math.PI,add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(let v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,r,t,col,k=[7,5,3][lod]){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let j=0;j<k;j++){let ring=i=>add(mul(u,Math.cos(i*tau/k)),mul(v,Math.sin(i*tau/k))),x=ring(j),y=ring(j+1),p=add(a,mul(x,r)),q=add(a,mul(y,r)),z=add(b,mul(x,t)),w=add(b,mul(y,t));tri(p,q,z,col);tri(q,w,z,col)}}
const dry=stage==='dry',fall=stage==='fall',green=fall?[.55,.49,.17]:[.36,.55,.12],stem=dry?[.48,.32,.16]:[.32,.43,.16];
function blade(a,d,v,L,W,col,bend=.12){let prev=[a,a,a],steps=[6,4,2][lod];for(let j=1;j<=steps;j++){let t=j/steps,m=add(a,add(mul(d,L*t),[0,-L*bend*t*t,0])),w=j===steps?0:W*Math.pow(Math.sin(Math.PI*t),.65),row=[add(m,mul(v,w)),add(m,[0,w*.18,0]),add(m,mul(v,-w))];for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],col);tri(prev[k],row[k+1],prev[k+1],col);tri(row[k+1],row[k],prev[k],col);tri(prev[k+1],row[k+1],prev[k],col)}prev=row}}
function leaf(a,az,L){let d=[Math.cos(az),.12,Math.sin(az)],v=[-Math.sin(az),0,Math.cos(az)],b=add(a,mul(d,.009)),end=add(b,mul(d,L));tube(a,end,.0008,.00025,green,3);let pairs=8+Math.floor(rand()*5);for(let j=0;j<pairs;j++){let t=(j+.5)/pairs,p=add(b,mul(d,L*t)),len=.011*(.7+.3*Math.sin(Math.PI*t));for(let side of [-1,1])blade(p,unit(add(mul(v,side),mul(d,.38))),unit(add(mul(d,-side),mul(v,.38))),len,.0023,green,.08)}}
function flower(a,az){let d=[Math.cos(az),.4,Math.sin(az)],c=add(a,mul(d,.025));tube(a,c,.001,.0006,stem,4);if(stage==='young'){tube(c,add(c,[0,.009,0]),.003,.001,[.66,.66,.15],5);return}if(fall||dry){let e=add(c,[.045*Math.cos(az),-.045,.045*Math.sin(az)]),m=add(c,mul(sub(e,c),.5)),col=dry?[.38,.22,.11]:[.48,.34,.12];tube(c,m,.001,.003,col,4);tube(m,e,.003,.0005,col,4);return}
let u=[-Math.sin(az),0,Math.cos(az)],v=unit(cross(d,u));for(let k=0;k<5;k++){let angle=k*tau/5,dir=add(mul(u,Math.cos(angle)),mul(v,Math.sin(angle))),side=add(mul(u,-Math.sin(angle)),mul(v,Math.cos(angle))),L=k===3?.013:.010;blade(c,dir,side,L,L*.42,[.99,.76,.025],-.12);if(k<2)blade(add(c,mul(dir,.001)),dir,side,.004,.0015,[.66,.12,.035],-.2)}for(let j=0;j<7;j++){let p=add(c,mul(u,(j-3)*.0006));tube(p,add(p,add(mul(d,.004),mul(v,.002))),.00035,.0006,[.65,.38,.04],3)}tube(c,add(c,add(mul(d,.006),mul(v,-.004))),.0004,.00025,[.72,.68,.13],3)}
let h=(.65+rand()*.22)*(stage==='leafy'?.68:stage==='young'?.85:1),lean=(rand()-.5)*.12,axis=t=>[lean*t*t,h*t,.035*t*t];const nodes=dc(16,7);for(let j=0;j<nodes;j++){let t=j/nodes,p=axis(t),q=axis((j+1)/nodes);tube(p,q,.004*(1-t)+.0005,.004*(1-(j+1)/nodes)+.0005,stem);if(j>1&&!dry)leaf(p,j*2.39996,.075*(1-.45*t));if(j>8&&j%2===0&&stage!=='leafy')flower(p,j*2.39996)}
for(let i=0;i<dc(4,1);i++){let t=.48+i*.095,a=axis(t),az=i*2.39996+rand(),len=.19+rand()*.07,b=add(a,[len*Math.cos(az),len*.9,len*Math.sin(az)]);tube(a,b,.0024,.0007,stem);const branchNodes=dc(5,3);for(let j=1;j<=branchNodes;j++){let p=add(a,mul(sub(b,a),j/(branchNodes+1)));if(!dry)leaf(p,az+j*2.39996,.065*(1-j*.07));if(j>=3&&stage!=='leafy'&&(!dry||j%2===1))flower(p,az+j*.9)}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}
}
export const metadata={
  "id": "tz-chamaecrista-fasciculata",
  "scientific": "Chamaecrista fasciculata",
  "common": "Partridge Pea",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CHFA2",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=CHFAF",
  "notes": "Original annual herb geometry: upright slender stem, alternate paripinnate foliage, unequal yellow petals with red basal marks, axillary buds and narrow legumes. Dimensions and seasonal transitions illustrative; no imported assets. Wildflower Center documents annual seed propagation; NC State describes dehiscent pods dispersing seed and sensitive pinnate foliage. Annual individuals mature within one season, not perennial accumulation. Do not treat as rhizomatous colony; optional future seed-bank renewal belongs to separate meadow system. No automatic recruitment.",
  "triangleCounts": {
    "leafy": {
      "high": 28164,
      "medium": 17012,
      "low": 5860
    },
    "young": {
      "high": 28434,
      "medium": 17282,
      "low": 6130
    },
    "mature": {
      "high": 33204,
      "medium": 20372,
      "low": 7540
    },
    "fall": {
      "high": 28524,
      "medium": 17372,
      "low": 6220
    },
    "dry": {
      "high": 544,
      "medium": 464,
      "low": 384
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Buds",
    "mature": "Yellow flowers",
    "fall": "Pods",
    "dry": "Dry stems and pods"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increasing main-stem nodes, lateral branches and branch nodes through one growing season; exact mature geometry preserved. Seed renewal not simulated.",
  "growthProfile": {
    "scientific": "Chamaecrista fasciculata",
    "habit": "Slender erect to spreading annual legume with compound foliage and axillary flowers",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 1,
      "initialHeight": 0.2,
      "initialSpread": 0.15,
      "heightYears": 0.5,
      "spreadYears": 0.5
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=CHFA2"
      ],
      [
        "Ohio State University",
        "https://u.osu.edu/plants/chamaecrista-fasciculata/"
      ],
      [
        "NC State Extension",
        "https://plants.ces.ncsu.edu/plants/chamaecrista-fasciculata/common-name/partridge-pea/"
      ]
    ],
    "note": "Wildflower Center lists 1–3 ft height; Ohio State lists 1–3 ft spread. Retain 2 x 1 ft target. Stock and half-year growth estimates describe one growing season, not survival through multiple years; current year preview cannot model annual recruitment. Existing eligibility unchanged; BONAP county check remains outstanding."
  },
  "growthArchitecture": true
};
