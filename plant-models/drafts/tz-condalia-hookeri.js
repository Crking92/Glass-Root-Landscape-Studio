export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),r=(a,b)=>a+(b-a)*rnd(),p=[],n=[],c=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],hi=detail==='high',md=detail==='medium',scale=stage==='young'?.55:1,wood=[.39,.33,.25],green=[.24,.42,.18];
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));for(const x of [a,b,d]){p.push(...mul(x,scale));n.push(...q);c.push(...col)}}
function tube(a,b,ra,rb,col,k){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),at=(p,r,j)=>add(p,add(mul(u,r*Math.cos(j*6.283185/k)),mul(v,r*Math.sin(j*6.283185/k))));for(let j=0;j<k;j++){tri(at(a,ra,j),at(a,ra,j+1),at(b,rb,j+1),col);tri(at(a,ra,j),at(b,rb,j+1),at(b,rb,j),col)}}
const twigs=[],k=hi?8:md?6:4,rot=r(0,6.28);
const stems=dc(3,1),laterals=dc(7,3),twigCount=dc(5,2),leafNodes=dc(6,3);
for(let i=0;i<stems;i++){const a=rot+[0,1.8,3.9][i],base=rad(a,[.03,.12,.19][i],0),H=[3.7,2.9,2.4][i]*r(.9,1.1),R=[.55,1.15,.95][i],on=t=>add(base,rad(a+.15*Math.sin(t*5),R*t*t,H*t));let prev=base;for(let j=1;j<=8;j++){const t=j/8,q=on(t);tube(prev,q,j===1?.13:.075*(1-(j-1)/9),.075*(1-j/9),wood,k);prev=q}for(let j=0;j<laterals;j++){const t=.23+j*.105,q=on(t),az=a+j*2.4,reach=r(.55,1.05)*(1-.4*t),m=add(q,rad(az,reach*.55,.23)),e=add(q,rad(az+.18,reach,.5));tube(q,m,.025,.013,wood,k);tube(m,e,.013,.006,wood,k);for(let z=0;z<twigCount;z++){const b=add(m,mul(sub(e,m),z/twigCount)),phi=az+(z%2?1:-1)*.9,tip=add(b,rad(phi,r(.16,.35),r(.08,.25)));tube(b,tip,.004,.001,wood,4);twigs.push([b,tip,phi]);tube(tip,add(tip,rad(phi,.045,.025)),.0018,.0001,wood,3)}}}
for(const [b,t,a] of twigs){for(let j=1;j<=leafNodes;j++){const q=add(b,mul(sub(t,b),j/leafNodes)),phi=a+(j%2?1:-1)*1.3,L=r(.018,.036),u=rad(phi,L,.004),v=rad(phi+1.57,L*.28,0),m=add(q,mul(u,.5)),tip=add(q,u),keep=rnd(),fruit=rnd();if(stage!=='dry'||keep>.65){if(hi||md&&j%2===0||!md&&!hi&&j%3===0){const col=green.map(x=>x*(.85+keep*.25));tri(q,add(m,v),tip,col);tri(q,tip,sub(m,v),col);tri(q,tip,add(m,v),col);tri(q,sub(m,v),tip,col)}}if((stage==='fall'||stage==='mature')&&fruit<.12&&(hi||j%2===0)){const rr=stage==='fall'?.0045:.002,cc=stage==='fall'?[.12,.08,.16]:[.65,.68,.32],o=add(q,[0,-.006,0]);for(let z=0;z<5;z++){const x=add(o,rad(z*6.283/5,rr,0)),y=add(o,rad((z+1)*6.283/5,rr,0));tri(add(o,[0,rr,0]),x,y,cc);tri(add(o,[0,-rr,0]),y,x,cc)}}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};}

export const metadata={
  "id": "tz-condalia-hookeri",
  "scientific": "Condalia hookeri",
  "common": "Brasil",
  "kind": "shrub",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COHO",
  "morphology": "Thorny shrub or small tree, crooked spreading branches, small alternate leaves, inconspicuous greenish flowers and dark drupes.",
  "notes": "Three asymmetric basal stems and low scaffolds are artistic approximations, not measured specimens. Architecture fixed across LODs; reduced dry foliage is illustrative. Wildflower Center URL from queue, not independently retrieved. Dormant geometry tested numerically, not visually.",
  "triangleCounts": {
  "leafy": {
    "high": 5046,
    "medium": 3522,
    "low": 2838
  },
  "young": {
    "high": 5046,
    "medium": 3522,
    "low": 2838
  },
  "mature": {
    "high": 5686,
    "medium": 3832,
    "low": 3148
  },
  "fall": {
    "high": 5686,
    "medium": 3832,
    "low": 3148
  },
  "dry": {
    "high": 3446,
    "medium": 2674,
    "low": 2314
  }
},
  "tests": 75,
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Dark fruit",
    "dry": "Reduced foliage"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Progressively adds basal stems, scaffold laterals, thorn-bearing twigs and leaf nodes. Seasonal appearance independent of maturity; unchanged original mature buffers.",
  "growthProfile": {
  "scientific": "Condalia hookeri",
  "habit": "Slow-growing thorny thicket-forming semi-evergreen shrub or small tree",
  "reference": {
    "height": [
      12,
      36
    ],
    "spread": [
      8,
      10
    ],
    "foliage": null
  },
  "design": {
    "height": 24,
    "spread": 9,
    "initialHeight": 3,
    "initialSpread": 1.5,
    "heightYears": 20,
    "spreadYears": 15
  },
  "sources": [
    [
      "Native Plant Society of Texas",
      "https://www.npsot.org/posts/native-plant/condalia-hookeri/"
    ]
  ],
  "note": "NPSOT lists 12–36 ft height and 8–10 ft spread and slow growth. Retain existing palette target 24 x 9 ft; individual shrubby or tree forms vary. Initial stock and timing are editable design estimates, not measured rates. Wildflower Center species page unavailable during this pass."
},
  "ready": true
};
