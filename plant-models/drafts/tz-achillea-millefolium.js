// Original MIT procedural yarrow mesh.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const r=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],q={high:3,medium:2,low:1}[detail]||2, dry=stage==='dry', bloom=stage==='mature', fall=stage==='fall', scale=stage==='young'?.55:stage==='leafy'?.48:1;
const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function blade(a,b,w,col){let d=unit(sub(b,a)),u=mul(unit(cross(d,[0,1,.1])),w),m=add(a,mul(sub(b,a),.42)),l=add(m,u),rr=sub(m,u);for(const t of [[a,l,b],[a,b,rr]]){tri(...t,col);tri(t[2],t[1],t[0],col)}}
function tube(a,b,w,v,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),z=cross(d,u),n=q+3;for(let i=0;i<n;i++){let ring=t=>add(mul(u,Math.cos(t)),mul(z,Math.sin(t))),x=ring(i*6.283185/n),y=ring((i+1)*6.283185/n),A=add(a,mul(x,w)),B=add(a,mul(y,w)),D=add(b,mul(x,v)),E=add(b,mul(y,v));tri(A,B,D,col);tri(B,E,D,col)}}
const green=fall?[.43,.46,.24]:[.32,.46,.30],stem=dry?[.48,.35,.21]:green;
function leaf(a,angle,len){let d=unit([Math.cos(angle),.35,Math.sin(angle)]),u=[-Math.sin(angle),0,Math.cos(angle)],b=add(a,mul(d,len));blade(a,b,.001,green);let count=5+q*3;for(let j=1;j<=count;j++){let t=j/(count+1),p=add(a,mul(d,len*t)),w=len*.19*Math.sin(Math.PI*t);for(let sign of [-1,1]){let tip=add(p,add(mul(u,w*sign),mul(d,len*.09)));blade(p,tip,w*.13,green);for(let k=1;k<=q+1;k++){let f=k/(q+2),base=add(p,mul(sub(tip,p),f)),end=add(base,add(mul(d,w*.32*(1-f)),mul(u,sign*w*.13)));blade(base,end,w*.055,green)}}}}
function head(p){let col=dry||fall?[.52,.39,.22]:[.91,.89,.77],rad=.0038;let center=add(p,[0,.0015,0]);for(let i=0;i<5;i++){let a=i*6.283185/5,d=[Math.cos(a),0,Math.sin(a)],u=[-d[2],0,d[0]],tip=add(p,mul(d,rad)),base=add(p,mul(d,.001));blade(base,tip,.0012,col);tri(center,add(base,mul(u,.001)),sub(base,mul(u,.001)),dry||fall?col:[.73,.65,.36])}}
let count=5+q*3;
for(let i=0;i<count;i++){let a=i*2.399+r()*.3,rad=.05+r()*.12,base=[Math.cos(a)*rad,0,Math.sin(a)*rad],h=(.43+r()*.35)*scale,tip=add(base,[Math.cos(a)*.08*scale,h,Math.sin(a)*.08*scale]);tube(base,tip,.0025,.001,stem);if(!dry){for(let j=0;j<7;j++){let t=.08+j*.105;leaf(add(base,mul(sub(tip,base),t)),a+j*2.399,(.11-.008*j)*scale)}leaf(base,a+1,.14*scale)}
if(bloom||fall||dry){let crown=add(tip,[0,.035,0]);for(let k=0;k<4+q*2;k++){let ang=k*2.399,rr=.018+.04*Math.sqrt(k/(4+q*2)),p=add(crown,[Math.cos(ang)*rr,-rr*.12,Math.sin(ang)*rr]);tube(add(tip,[0,-.07,0]),p,.001,.0005,stem);for(let m=0;m<3+q*2;m++){let theta=m*2.399,off=.004*Math.sqrt(m),end=add(p,[Math.cos(theta)*off,.008,Math.sin(theta)*off]);tube(p,end,.0006,.0003,stem);head(end)}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-achillea-millefolium",
  "scientific": "Achillea millefolium",
  "common": "Common Yarrow",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ACMI2",
  "morphology": "Upright herb with finely divided alternate foliage and terminal flat clusters of small whitish heads.",
  "notes": "Original artistic approximations of branching, leaflet divisions, head counts and seasonal colors. Species complex includes native and introduced lineages; model does not establish provenance. Stages illustrative, not calendar predictions.",
  "triangleCounts": {
    "leafy": {
      "high": 63336,
      "medium": 31438,
      "low": 12608
    },
    "young": {
      "high": 63336,
      "medium": 31438,
      "low": 12608
    },
    "mature": {
      "high": 111636,
      "medium": 53878,
      "low": 20912
    },
    "fall": {
      "high": 111636,
      "medium": 53878,
      "low": 20912
    },
    "dry": {
      "high": 48468,
      "medium": 22550,
      "low": 8368
    }
  },
  "tests": {
    "smokeCases": 15,
    "seed": 42,
    "variationSeed": 73,
    "repeatability": true,
    "finite": true,
    "bounds": true,
    "colors": true
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Spent heads",
    "dry": "Dormant stems"
  },
  "framing": "bounds",
  "ready": true
};
