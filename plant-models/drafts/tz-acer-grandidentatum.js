// Original procedural mesh, MIT. No imported assets.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[], tau=Math.PI*2, add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
const tri=(a,b,c,col)=>{let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col);}};
const two=(a,b,c,col)=>{tri(a,b,c,col);tri(c,b,a,col.map(v=>v*.84));};
const lod={high:0,medium:1,low:2}[detail]??0, sides=[8,6,4][lod];
function tube(a,b,w,z,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let j=0;j<sides;j++){let ring=t=>add(mul(u,Math.cos(t)),mul(v,Math.sin(t))),q=ring(j*tau/sides),p=ring((j+1)*tau/sides),A=add(a,mul(q,w)),B=add(a,mul(p,w)),D=add(b,mul(q,z)),E=add(b,mul(p,z));let c=col.map(x=>x*(.83+.17*(j%2)));tri(A,B,D,c);tri(B,E,D,c);}}
const bark=[.32,.27,.23],twig=[.43,.25,.19], fall=stage==='fall',dry=stage==='dry',young=stage==='young',scale=1;
const outline=[[0,0],[-.23,.08],[-.48,.25],[-.34,.39],[-.79,.48],[-.92,.67],[-.67,.72],[-.59,.91],[-.35,.78],[-.23,.63],[-.18,.95],[0,1.16],[.18,.95],[.23,.63],[.35,.78],[.59,.91],[.67,.72],[.92,.67],[.79,.48],[.34,.39],[.48,.25],[.23,.08]];
function leaf(a,angle,len,col){let u=[Math.cos(angle),0,Math.sin(angle)],v=[-Math.sin(angle)*.85,.52,Math.cos(angle)*.85],base=add(a,mul(v,len*.32));tube(a,base,.0015,.0008,twig);let center=add(base,add(mul(v,len*.49),[0,len*.045,0]));let points=outline.map(([x,y])=>add(base,add(mul(u,x*len*.53),mul(v,y*len))));for(let i=0;i<points.length;i++)two(center,points[i],points[(i+1)%points.length],col);}
function samara(a,ang){for(let sign of [-1,1]){let u=[Math.cos(ang)*sign,0,Math.sin(ang)*sign],b=add(a,add(mul(u,.009),[0,-.012,0])),c=add(a,add(mul(u,.015),[0,-.028,0])),d=add(a,add(mul(u,.005),[0,-.032,0]));two(a,b,c,[.58,.65,.28]);two(a,c,d,[.65,.71,.35]);}}
// Tapered connected rings with irregular bark ridges and low diverging scaffold limbs.
function limb(points,radii,col){let prev;for(let k=0;k<points.length;k++){const axis=unit(sub(points[Math.min(k+1,points.length-1)],points[Math.max(0,k-1)])),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u),ring=Array.from({length:sides},(_,j)=>{const a=j*tau/sides,rr=radii[k]*(1+.065*Math.cos(3*a+.4*k));return add(points[k],add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))});if(prev)for(let j=0;j<sides;j++){const i=(j+1)%sides,cc=col.map(z=>z*(.83+.17*Math.cos(j*tau/sides)**2));tri(prev[j],prev[i],ring[j],cc);tri(prev[i],ring[i],ring[j],cc)}prev=ring;}}
const trunks=Math.max(1,Math.round((2+Math.floor(r()*2))*(.55+.45*development))),woodAge=.30+.70*development,rotation=r()*tau;
for(let t=0;t<trunks;t++){
 const angle=rotation+t*2.399+r()*.3,dx=Math.cos(angle),dz=Math.sin(angle),H=5.1+r()*1.15-t*.22,lean=.58+r()*.60,thick=(.15+r()*.055)*(1-.10*t)*woodAge;
 const root=[dx*.075,0,dz*.075],flare=[dx*.11,.20,dz*.11],fork=[dx*.27,.95+r()*.35,dz*.27],bend=[dx*.46,H*.48,dz*.46],top=[dx*lean,H,dz*lean],pts=[root,flare,fork,bend,top];
 limb(pts,[thick*1.55,thick*1.08,thick,thick*.65,thick*.15],bark);
 for(let j=0;j<3;j++){const a=angle+j*2.094,rr=.24+r()*.14;limb([[root[0]+Math.cos(a)*rr,0,root[2]+Math.sin(a)*rr],root,flare],[thick*.15,thick*.55,thick*.58],bark);}
 const on=f=>f<.45?add(fork,mul(sub(bend,fork),f/.45)):add(bend,mul(sub(top,bend),(f-.45)/.55));
 const branches=Math.max(3,Math.round(10*(.40+.60*development))),twigs=Math.max(2,Math.round([5,4,3][lod]*(.55+.45*development))),nodes=Math.max(3,Math.round([14,9,6][lod]*(.50+.50*development)));
 for(let j=0;j<branches;j++){
  const f=.04+.90*j/(branches-1),a=on(f),ang=angle+j*2.399+r()*.46,reach=(1.03+1.44*Math.sin(Math.PI*(.16+f*.78)))*(.85+r()*.29),rise=(.48+r()*.67)*(1-.35*f),mid=add(a,[Math.cos(ang)*reach*.52,rise*.38,Math.sin(ang)*reach*.52]),b=add(a,[Math.cos(ang)*reach,rise,Math.sin(ang)*reach]);limb([a,mid,b],[(.078*(1-f)+.018)*woodAge,.034*woodAge,.009*woodAge],bark);
  for(let k=0;k<twigs;k++){const q=.12+.86*k/(twigs-1),base=q<.52?add(a,mul(sub(mid,a),q/.52)):add(mid,mul(sub(b,mid),(q-.52)/.48));for(const side of [-1,1]){const theta=ang+side*(.62+r()*.64),len=.46+r()*.55,end=add(base,[Math.cos(theta)*len,.24+r()*.48,Math.sin(theta)*len]);tube(base,end,.012*woodAge,.003,twig);
   for(let m=0;m<nodes;m++){const h=.08+.92*(m+1)/nodes,node=add(base,mul(sub(end,base),h)),az=theta+m*1.57;if(dry)continue;
    for(const sign of [-1,1]){const a2=az+(sign===1?0:Math.PI),len=(.096+r()*.051)*(young?.82:1)*[1,1.10,1.25][lod],tone=r(),col=fall?(tone<.33?[.76,.19,.07]:tone<.66?[.91,.42,.08]:[.91,.68,.14]):[.18+tone*.14,.37+tone*.18,.10+tone*.10];leaf(node,a2,len,col);}
    if(fall&&m===2&&r()<.4)samara(node,az);if(young&&m===2&&r()<.4){for(let n=0;n<4;n++){const p=add(node,[Math.cos(n*1.57)*.012,-.035,Math.sin(n*1.57)*.012]);tube(node,p,.001,.002,[.58,.62,.22]);}}
   }
  }}
 }
}
return {positions:new Float32Array(P.map(v=>v*scale)),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-acer-grandidentatum",
  "scientific": "Acer grandidentatum",
  "common": "Bigtooth Maple",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACGR3",
  "morphology": [
    "Rounded spreading deciduous crown, opposite simple coarsely lobed leaves, paired winged fruits, small yellow-green spring flowers.",
    "https://extension.usu.edu/rangeplants/shrubs-and-trees/bigtooth-maple",
    "https://research.fs.usda.gov/feis/species-reviews/acegra"
  ],
  "notes": [
    "Owner-requested revision: short irregular flared trunk group, continuous tapered bark rings, uneven scaffold forks, fuller rounded crown with leafy sprays beginning on lower and interior branches. Leaf size and LOD display exaggeration are illustrative. Spring state independent of age; no cultivar claim."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 340160,
      "medium": 163920,
      "low": 76320
    },
    "young": {
      "high": 345408,
      "medium": 166512,
      "low": 77600
    },
    "mature": {
      "high": 340160,
      "medium": 163920,
      "low": 76320
    },
    "fall": {
      "high": 340816,
      "medium": 164352,
      "low": 76640
    },
    "dry": {
      "high": 4160,
      "medium": 2640,
      "low": 1440
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "warnings": 0,
    "revision": "Owner-requested trunk/canopy changes; intentionally different from prior mature model."
  },
  "stageLabels": {
    "leafy": "Green foliage",
    "young": "Spring leaf flush and flowers",
    "mature": "Mature green crown",
    "fall": "Autumn foliage and samaras",
    "dry": "Dormant bare branches"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development increases basal trunk count, trunk and limb radii, scaffold and lateral branch counts and paired leaf nodes independently of seasonal appearance.",
  "growthProfile": {
    "scientific": "Acer grandidentatum",
    "habit": "Deciduous shrub or small to medium tree, short trunk, rounded dense crown, stout branches",
    "reference": {
      "height": [
        20,
        30
      ],
      "spread": [
        20,
        25
      ],
      "foliage": null
    },
    "design": {
      "height": 25,
      "spread": 22.5,
      "initialHeight": 5,
      "initialSpread": 2,
      "heightYears": 25,
      "spreadYears": 30
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ACGR3"
      ],
      [
        "Utah State University Arboretum",
        "https://extension.usu.edu/botanicalcenter/trees-of-varga-arboretum/bigtooth-maple"
      ],
      [
        "Utah State University Extension",
        "https://extension.usu.edu/rangeplants/shrubs-and-trees/bigtooth-maple"
      ]
    ],
    "note": "USU arboretum reports 20–30 ft height and 20–25 ft spread; Wildflower Center gives upper height near 45 ft and variable shrub/tree habit. Chosen size is an illustrative landscape target, not a Central Texas maximum. Installation stock, age timing and branching counts are editable estimates."
  }
};
