export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const stem=(a,b,r,co)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.7]],L+3,co);
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.55:1,wood=dry?[.45,.32,.20]:[.31,.42,.22];

function leaflet(o,az,len){const d=[Math.cos(az),.12,Math.sin(az)],v=[-Math.sin(az),0,Math.cos(az)],m=add(o,mul(d,len*.48)),e=add(o,mul(d,len)),a=add(m,mul(v,len*.19)),b=add(m,mul(v,-len*.19)),co=fall?[.56,.49,.22]:[.29,.49,.23];tri(o,a,e,co);tri(o,e,b,co);tri(o,e,a,co);tri(o,b,e,co)}
function leaf(o,az){let end=add(o,[.095*scale*Math.cos(az),.018*scale,.095*scale*Math.sin(az)]);stem(o,end,.0008,wood);for(let j=1;j<=5;j++){let q=add(o,mul(sub(end,o),j/6));for(let sign of [-1,1]){let a=az+sign*1.15,e=add(q,[.045*scale*Math.cos(a),.008,.045*scale*Math.sin(a)]);stem(q,e,.00045,wood);for(let k=1;k<=7;k++){let b=add(q,mul(sub(e,q),k/8));leaflet(b,a+1.1,.012*scale);leaflet(b,a-1.1,.012*scale)}}}}
function head(o){if(fall||dry){for(let i=0;i<7;i++){let a=i*.7,prev=o;for(let j=1;j<=5;j++){let t=j/5,q=add(o,[.035*Math.sin(t*2.7)*Math.cos(a),.018*Math.sin(t*3),.035*Math.sin(t*2.7)*Math.sin(a)]);stem(prev,q,.0028,[.35,.24,.13]);prev=q}}return}rings(o,[0,1,0],[[0,.002],[.008,.009],[.016,.009],[.024,.002]],L*3+5,[.88,.91,.79]);for(let i=0;i<12*L;i++){let y=1-2*(i+.5)/(12*L),a=i*2.399,rad=Math.sqrt(1-y*y),d=[rad*Math.cos(a),y,rad*Math.sin(a)],q=add(add(o,[0,.012,0]),mul(d,.008));stem(q,add(q,mul(d,.006)),.0006,[.98,.96,.83])}}
for(let i=0;i<Math.max(1,Math.round(1+6*development));i++){let a=i*2.399+rnd()*.4,H=(.65+rnd()*.55)*scale,R=(.12+rnd()*.22)*scale,prev=[0,.008,0];const nodes=Math.max(4,Math.round(4+5*development));for(let j=1;j<=nodes;j++){let t=j/nodes,q=[R*t*t*Math.cos(a),H*t,R*t*t*Math.sin(a)];stem(prev,q,.004*scale*(1-.8*t),wood);prev=q;if(!dry&&j<nodes)leaf(q,a+j*2.399);if(j>=Math.ceil(nodes*5/9)&&stage!=='leafy'&&stage!=='young'){let az=a+j*2.399,e=add(q,[.07*Math.cos(az),.055,.07*Math.sin(az)]);stem(q,e,.001,wood);head(e)}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}
export const metadata = {
  "id": "tz-desmanthus-illinoensis",
  "scientific": "Desmanthus illinoensis",
  "common": "Illinois Bundleflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DEIL",
  "morphology": [
    "Upright perennial legume with bipinnate leaves, pale globular flower heads and clustered curved flattened pods; Wildflower Center profile reference, not independently retrieved this run."
  ],
  "notes": [
    "Adapted starter tube and triangle primitives; leaflet counts, pod curvature, flower detail and seasonal colors artistic approximations. All 15 combinations passed finite buffer, repeatability and variation checks."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 39508,
      "medium": 38150,
      "low": 36792
    },
    "young": {
      "high": 39508,
      "medium": 38150,
      "low": 36792
    },
    "mature": {
      "high": 57988,
      "medium": 49210,
      "low": 42112
    },
    "fall": {
      "high": 54628,
      "medium": 50750,
      "low": 46872
    },
    "dry": {
      "high": 15876,
      "medium": 13230,
      "low": 10584
    }
  },
  "tests": {
    "baseCases": 75,
    "developmentCases": 150,
    "matureEquality": 75,
    "warnings": 0
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Pods",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds basal stems and compound leaf-bearing nodes, together with more axillary reproductive sites; pale globular heads and curved pod clusters preserved.",
  "growthProfile": {
    "scientific": "Desmanthus illinoensis",
    "habit": "Upright perennial legume with basal stems, bipinnate foliage, globular axillary flowers and clustered pods",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 3,
      "spread": 2,
      "initialHeight": 0.5,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=DEIL"
      ]
    ],
    "note": "Wildflower Center describes one to several upright stems reaching 1–3 ft, sometimes 5 ft. No verified numeric spread; 2-ft design allowance is not a biological limit. Installation stock and time to target are editable estimates. Leaflet counts in retained mesh are simplified; recruitment and root growth not simulated."
  }
};
