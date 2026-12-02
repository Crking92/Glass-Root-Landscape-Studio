export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const r=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296),P=[],N=[],C=[],add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function tube(a,b,w,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);const ring=(p,i,k)=>add(p,add(mul(u,w*k*Math.cos(i*2*Math.PI/5)),mul(v,w*k*Math.sin(i*2*Math.PI/5))));for(let i=0;i<5;i++){let x=ring(a,i,1),y=ring(a,i+1,1),z=ring(b,i+1,.55),t=ring(b,i,.55);tri(x,y,z,col);tri(x,z,t,col)}}
const count=5,scale=stage==='young'?.55:1,bark=[.35,.31,.23],dry=stage==='dry';
function leaf(p,a,l){let d=[Math.cos(a),.18,Math.sin(a)],u=[-Math.sin(a),0,Math.cos(a)],tip=add(p,mul(d,l)),mid=add(p,mul(d,l*.42)),left=add(mid,mul(u,l*.29)),right=add(mid,mul(u,-l*.29)),ridge=add(mid,[0,l*.08,0]),c=stage==='fall'?[.55,.52,.19]:[.24+r()*.1,.39+r()*.15,.16];for(const [x,y] of [[p,left],[left,tip],[tip,right],[right,p]]){tri(x,y,ridge,c);tri(y,x,ridge,mul(c,.8))}}
function fruit(p){let w=.0045,c=stage==='fall'?[.76,.29,.06]:[.48,.62,.19],a=add(p,[0,w,0]),b=add(p,[0,-w,0]);for(let j=0;j<6;j++){let ring=k=>add(p,[w*Math.cos(k*Math.PI/3),0,w*Math.sin(k*Math.PI/3)]);tri(a,ring(j),ring(j+1),c);tri(b,ring(j+1),ring(j),c)}}
for(let i=0;i<count;i++){let a=i*2.399+r()*.85,h=(1.25+r()*1.45)*scale,reach=(.38+r()*.85)*scale,base=[Math.cos(a)*.055,0,Math.sin(a)*.055],end=[Math.cos(a)*reach,h,Math.sin(a)*reach],foot=add(base,[0,.13*scale,0]),fork=add(mul(end,.35),[.04,0,-.03]);tube(base,foot,.055*scale,bark);tube(foot,fork,.031*scale,bark);tube(fork,end,.017*scale,bark);for(let j=1;j<=6;j++){let p=add(fork,mul(sub(end,fork),(j-1)/6)),ang=a+(j%2?1:-1)*(.7+r()),len=(.25+r()*.35)*scale,q=add(p,[Math.cos(ang)*len,len*.5,Math.sin(ang)*len]);tube(p,q,.004*scale,bark);for(let k=1;k<=5;k++){let t=add(p,mul(sub(q,p),k/5)),b=ang+(k%2?1:-1)*1.1;let leafSeed=s, leafLen=(.030+r()*.028)*scale; if(!dry&&(detail==='high'||k%2===1||detail==='medium'&&k===2))leaf(t,b,leafLen); else {r();r();}if(k%2===0)tube(t,add(t,[Math.cos(b)*.035*scale,.012*scale,Math.sin(b)*.035*scale]),.0018*scale,bark); const keepSeed=s; const shootLen=len*(.27+.10*Math.sin(k*1.7)); const tip=add(t,[Math.cos(b)*shootLen,.38*shootLen,Math.sin(b)*shootLen]); tube(t,tip,.0016*scale,bark); if(!dry){const sites=detail==='high'?9:detail==='medium'?6:4;for(let m=0;m<sites;m++){const u=(m+1)/(sites+1),site=add(t,mul(sub(tip,t),u)),az=b+(m%2?1:-1)*(1.05+r()*.55);leaf(site,az,(.031+r()*.030)*scale);}} s=keepSeed;if((stage==='mature'||stage==='fall')&&k%3===0)fruit(add(t,[0,-.008,0]));}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-celtis-ehrenbergiana",
  "scientific": "Celtis ehrenbergiana",
  "common": "Desert (Spiny) Hackberry",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CEEH",
  "morphology": "Dense thorny shrub, spreading woody branches, small alternate ovate leaves and orange drupes.",
  "notes": "Five asymmetric basal stems with flared feet, tapered scaffolds and low branching; stem count, bark color, leaf dimensions and seasonal colors are artistic approximations. Woody silhouette is retained across LODs. Reference URL from queue; page not independently verified. Random stream consumption is consistent across foliage LODs to preserve scaffold geometry. Owner foliage revision: leafy secondary shoots at each lateral node, nine/six/four alternate leaf sites per shoot by detail, and slightly larger ovate blades. Original seed stream preserved for scaffold architecture and thorn/fruit placement; winter remains bare.",
  "triangleCounts": {
    "leafy": {
      "high": 14550,
      "medium": 10710,
      "low": 8070
    },
    "young": {
      "high": 14550,
      "medium": 10710,
      "low": 8070
    },
    "mature": {
      "high": 14910,
      "medium": 11070,
      "low": 8430
    },
    "fall": {
      "high": 14910,
      "medium": 11070,
      "low": 8430
    },
    "dry": {
      "high": 2550,
      "medium": 2550,
      "low": 2550
    }
  },
  "tests": {
    "combinations": 75,
    "finiteBuffers": true,
    "seedRepeatability": true,
    "seedVariation": true,
    "warnings": []
  },
  "stageLabels": {
    "leafy": "Leafy shrub",
    "young": "Young shrub",
    "mature": "Fruiting shrub",
    "fall": "Orange fruit",
    "dry": "Bare thorny branches"
  },
  "framing": "bounds",
  "ready": true
};
