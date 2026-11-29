export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){const q=unit(cross(sub(b,a),sub(d,a)));if(!Math.hypot(...q))return;for(const v of [a,b,d]){p.push(...v);n.push(...q);c.push(...col)}}
function tube(a,b,r,t,col,k=5){const w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);const ring=(o,rad,i)=>add(o,mul(add(mul(u,Math.cos(i*6.283185307/k)),mul(v,Math.sin(i*6.283185307/k))),rad));for(let i=0;i<k;i++){const A=ring(a,r,i),B=ring(a,r,i+1),C=ring(b,t,i+1),D=ring(b,t,i);tri(A,B,C,col);tri(A,C,D,col)}}
const wood=[.39,.29,.19],green=stage==='fall'?[.62,.55,.23]:[.24,.43,.17],lod={high:3,medium:2,low:1}[detail]||3,scale=stage==='young'?.65:1;
function blade(o,dir,len,width,col){const d=unit(dir),u=unit(cross(d,[0,1,0])),v=unit(cross(u,d));let prevL=o,prevR=o;for(let i=1;i<=6;i++){const t=i/6,w=width*Math.pow(Math.sin(Math.PI*t),.65),mid=add(add(o,mul(d,len*t)),mul(v,.008*Math.sin(Math.PI*t))),L=add(mid,mul(u,w)),R=add(mid,mul(u,-w));tri(prevL,prevR,R,col);tri(prevL,R,L,col);prevL=L;prevR=R}}
function leaf(o,ang){const d=[Math.cos(ang),.15,Math.sin(ang)],side=[-Math.sin(ang),0,Math.cos(ang)],tip=add(o,mul(d,.23));tube(o,tip,.0018,.0006,green,3);for(let j=1;j<=6;j++)for(const sign of [-1,1]){const a=add(o,mul(d,j*.032));blade(a,add(mul(d,.5),mul(side,sign)),.048*(1-j*.055),.012,green)}blade(tip,d,.04,.011,green)}
function spike(o,dir){const d=unit(dir),end=add(o,mul(d,.125));tube(o,end,.002,.0008,wood,4);for(let j=0;j<12;j++){const a=add(o,mul(d,.009*j));for(let k=0;k<lod+2;k++){const ang=k*6.283185307/(lod+2)+j*2.4,rad=[Math.cos(ang),.15,Math.sin(ang)],b=add(a,mul(rad,.009*(1-j/18)));if(stage==='mature'){blade(a,rad,.012,.004,[.24,.09,.39]);tube(b,add(b,[0,.009,0]),.0007,.0005,[.95,.55,.09],3)}else{tube(a,b,.003,.002,[.48,.34,.18],4)}}}}
for(let i=0;i<5+lod*2;i++){const ang=i*2.39996+rnd()*.5,h=(1.9+rnd()*.9)*scale,spread=(.45+rnd()*.65)*scale,d=[Math.cos(ang),0,Math.sin(ang)],base=mul(d,.07*rnd()),mid=add(mul(d,spread*.35),[0,h*.56,0]),top=add(mul(d,spread),[0,h,0]);tube(base,mid,.025*scale,.014*scale,wood,7);tube(mid,top,.014*scale,.004,wood,6);
for(let j=0;j<3+lod;j++){const t=.25+j*.7/(2+lod),a=add(mid,mul(sub(top,mid),t)),theta=ang+j*2.4,side=[Math.cos(theta),0,Math.sin(theta)],b=add(a,add(mul(side,.32+rnd()*.22),[0,.25+rnd()*.2,0]));tube(a,b,.006,.0018,wood,5);if(stage!=='dry')for(let k=1;k<=3+lod;k++){if(stage==='fall'&&rnd()<.35)continue;leaf(add(a,mul(sub(b,a),k/(4+lod))),theta+k*2.4)}if(stage==='mature'||stage==='fall'||stage==='dry')spike(b,[side[0]*.3,1,side[2]*.3]);}
}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)};
}

export const metadata = {
  "id": "tz-amorpha-fruticosa",
  "scientific": "Amorpha fruticosa",
  "common": "Indigo Bush",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=AMFR",
  "morphology": "Open multistem deciduous shrub, upper-crown pinnate foliage, narrow terminal violet racemes with orange anthers, small legumes.",
  "notes": "Original procedural approximation; branch count, leaflet dimensions, colors and seasonal transitions artistic. Pods simplified; no gland detail. Young stage scaled stems, not exact ontogeny.",
  "triangleCounts": {
    "leafy": {
      "high": 59950,
      "medium": 34209,
      "low": 17150
    },
    "young": {
      "high": 59950,
      "medium": 34209,
      "low": 17150
    },
    "mature": {
      "high": 127798,
      "medium": 71289,
      "low": 34510
    },
    "fall": {
      "high": 72192,
      "medium": 40823,
      "low": 20670
    },
    "dry": {
      "high": 33154,
      "medium": 18324,
      "low": 8750
    }
  },
  "tests": "15 seed-42 stage/LOD cases: finite matching Float32Array buffers, positive bounds, bounded colors; mature high seed 42 repeatability and seed 73 variation.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fall pods",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
