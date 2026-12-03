export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const stem=(a,b,r,co)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.7]],L+3,co);
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.45:1,wood=dry?[.57,.36,.19]:fall?[.55,.46,.24]:[.36,.49,.23];
const reproductive=stage==='mature'||fall||dry;
function blade(o,a,len,w){const co=dry?[.64,.43,.24]:fall?[.59,.48,.25]:[.24+rnd()*.12,.42+rnd()*.13,.19];const side=[-Math.sin(a),0,Math.cos(a)];let prev;for(let j=0;j<=L+5;j++){let t=j/(L+5),r=len*(.15*t+.62*t*t),h=len*(1.12*t-.66*t*t),mid=add(o,[r*Math.cos(a),h,r*Math.sin(a)]),width=w*(.75+.25*Math.sin(Math.PI*t))*(1-.97*t*t),row=[add(mid,mul(side,width)),add(mid,[0,width*.35,0]),add(mid,mul(side,-width))];if(prev)for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],co);tri(prev[k],row[k+1],prev[k+1],co);tri(prev[k],row[k+1],row[k],co);tri(prev[k],prev[k+1],row[k+1],co)}prev=row}}
const count=dc(detail==='high'?18:detail==='medium'?12:7,2),leafCount=dc(4,2),panicleRows=dc(detail==='high'?8:detail==='medium'?7:5,3),panicleBranches=detail==='low'?2:3,secondary=detail==='low'?2:3;
for(let i=0;i<count;i++){let a=i*2.399+rnd()*.5,r=.025+rnd()*.075,o=[r*Math.cos(a),.008,r*Math.sin(a)],height=(.85+rnd()*.55)*scale,lean=(.13+rnd()*.25)*(fall||dry?1.6:1)*scale;const point=t=>add(o,[lean*t*t*Math.cos(a),height*(t-(fall||dry?.13:.035)*t*t),lean*t*t*Math.sin(a)]);
for(let j=0;j<leafCount;j++){let at=point(j*.075);blade(at,a+j*2.4,(.32+rnd()*.28)*scale,.0035*scale)}
if(!reproductive)continue;
let prev=o;for(let j=1;j<=8;j++){let at=point(j/8);stem(prev,at,.0016*scale*(1-j*.075),wood);prev=at}
const seedCol=dry?[.55,.35,.22]:fall?[.62,.43,.27]:[.48,.27,.39];
for(let j=0;j<panicleRows;j++){let t=panicleRows===8?.62+j*.045:.62+j*.315/Math.max(1,panicleRows-1),at=point(t),spread=(.055+.13*Math.sin(Math.PI*(j+1)/(panicleRows+1)))*scale;for(let k=0;k<panicleBranches;k++){let az=a+j*2.4+k*T/panicleBranches,tip=add(at,[spread*Math.cos(az),.055*scale,spread*Math.sin(az)]);stem(at,tip,.00055,wood);for(let m=1;m<=secondary;m++){let base=add(at,mul(sub(tip,at),m/secondary)),az2=az+(m%2?1:-1)*.85,end=add(base,[.037*Math.cos(az2),.028,.037*Math.sin(az2)]);stem(base,end,.00035,wood);for(let z=0;z<L+1;z++){let q=add(base,mul(sub(end,base),.45+.55*z/L));rings(q,[.2*Math.cos(az2),1,.2*Math.sin(az2)],[[0,.0007],[.003,.0015],[.007,.0005]],L+3,seedCol)}}}}
}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata={
  "id": "tz-eragrostis-trichodes",
  "scientific": "Eragrostis trichodes",
  "common": "Sand Love Grass",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ERTR3",
  "morphology": [
    "Perennial bunchgrass to 1.52 m; arching linear alternate foliage, fine purple open panicles, rusty tan dormant foliage (Wildflower Center)."
  ],
  "notes": [
    "Adapted starter ring and triangle geometry into narrow folded blades, arching culms and branched panicles. Spikelets, density, stage colors and late-season leaning are artistic approximations; microscopic florets and roots omitted.",
    "Texas A&M describes a tufted warm-season perennial with airy purplish panicles and rusty tan dormant foliage. Missouri Botanical Garden documents self-seeding and rooting along ground-contact stem nodes. Nominate bounded upright grass fill, not flat mat: illustrative extra fill 0/.10/.35/.60/.85/1 at installation/Y1/Y3/Y5/Y10/mature, no independent recruitment. Coordinator owns overlay, not implemented here. Optimized medium and low culm/branch counts because existing draft is unpublished and unapproved. High mature geometry retained. https://rangeplants.tamu.edu/plant/sand-lovegrass/ https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?isprofile=0&n=1&taxonid=285275"
  ],
  "triangleCounts": {
    "leafy": {
      "high": 4608,
      "medium": 2688,
      "low": 1344
    },
    "young": {
      "high": 4608,
      "medium": 2688,
      "low": 1344
    },
    "mature": {
      "high": 151488,
      "medium": 59088,
      "low": 7952
    },
    "fall": {
      "high": 151488,
      "medium": 59088,
      "low": 7952
    },
    "dry": {
      "high": 151488,
      "medium": 59088,
      "low": 7952
    }
  },
  "tests": "75 base + 150 developmental cases and 25 exact high-detail mature-buffer comparisons passed. Medium and low geometry intentionally reduced; prior draft unapproved and unpublished. Connector evaluator; visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Increases tiller count, blade count and panicle rows by development; medium and low LOD reduced culm and inflorescence counts. No colony overlay implemented.",
  "growthProfile": {
    "scientific": "Eragrostis trichodes",
    "habit": "Warm-season tufted perennial bunchgrass, arching culms and open purple-tinted panicles",
    "reference": {
      "height": [
        2,
        5
      ],
      "spread": [
        2,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2,
      "initialHeight": 0.4,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Texas A&M AgriLife",
        "https://rangeplants.tamu.edu/plant/sand-lovegrass/"
      ],
      [
        "Missouri Botanical Garden",
        "https://www.missouribotanicalgarden.org/PlantFinder/PlantFinderDetails.aspx?isprofile=0&n=1&taxonid=285275"
      ],
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ERTR3"
      ]
    ],
    "note": "AgriLife gives 2–5 ft height; Missouri Botanical Garden 2–3 ft spread. Existing 3 x 2 ft design retained. Stock and growth duration estimated. Existing native eligibility retained; county-level BONAP not rechecked."
  }
};
