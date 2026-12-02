export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const stem=(a,b,r,co)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.7]],L+3,co);
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.48:1,wood=dry?[.48,.36,.21]:[.34,.46,.23];
function blade(o,az,len,rise){let d=[Math.cos(az),rise,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],base=add(o,mul(d,len*.12)),co=[.23+rnd()*.09,.38+rnd()*.12,.19];stem(o,base,.001,wood);let prev;const steps=24;for(let i=0;i<=steps;i++){let t=i/steps,w=len*.23*Math.pow(Math.sin(Math.PI*t),.65)*(.24+.76*Math.pow(Math.abs(Math.sin(t*Math.PI*5)),.7))*(1-.45*t),mid=add(base,add(mul(d,len*t),[0,.035*Math.sin(Math.PI*t),0])),row=[add(mid,mul(side,w)),add(mid,[0,.003*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],co);tri(prev[j],row[j+1],prev[j+1],co);tri(prev[j],row[j+1],row[j],co);tri(prev[j],prev[j+1],row[j+1],co)}prev=row}}
function head(o,az,fruit){let axis=unit([.15*Math.cos(az),1,.15*Math.sin(az)]),u=unit(cross(axis,[1,0,0])),v=cross(axis,u),k=6+L*4; rings(o,axis,[[0,.003],[.004,.008],[.008,.007]],k,[.31,.43,.19]);if(fruit){rings(o,axis,[[.005,.006],[.012,.007],[.017,.003]],k,[.42,.31,.16]);return}rings(o,axis,[[.007,.006],[.010,.007],[.012,.004]],k,[.91,.59,.08]);let count=8+Math.floor(rnd()*3);for(let i=0;i<count;i++){let a=i*T/count,dir=add(mul(u,Math.cos(a)),mul(v,Math.sin(a))),side=cross(axis,dir),base=add(add(o,mul(axis,.009)),mul(dir,.005)),prev;for(let j=0;j<=L+3;j++){let t=j/(L+3),w=.0032*Math.pow(Math.sin(Math.PI*t*.83),.65),mid=add(base,add(mul(dir,.013*t),mul(axis,.002*Math.sin(t*Math.PI)-.001*t))),row=[add(mid,mul(side,w)),add(mid,mul(axis,j===L+3?-.0015:0)),add(mid,mul(side,-w))];if(prev)for(let z=0;z<2;z++){let co=[.98,.76+.12*t,.035];tri(prev[z],row[z],row[z+1],co);tri(prev[z],row[z+1],prev[z+1],co);tri(prev[z],row[z+1],row[z],co);tri(prev[z],prev[z+1],row[z+1],co)}prev=row}}}
if(!dry)for(let i=0;i<9+L*3;i++)blade([0,.012,0],i*2.399+rnd()*.4,(.12+rnd()*.13)*scale,.12+rnd()*.3);
if(stage!=='young')for(let i=0;i<6;i++){let a=i*2.399+rnd()*.4,H=.42+rnd()*.23,R=.09+rnd()*.12,prev=[0,.012,0];for(let j=1;j<=7;j++){let t=j/7,at=[R*t*Math.cos(a),H*t,R*t*Math.sin(a)];stem(prev,at,.004*(1-.72*t),wood);prev=at;if(!dry&&j<6)blade(at,a+j*2.4,(.11-.012*j),.28);if(j>=5){let b=a+j*2.1,end=add(at,[.075*Math.cos(b),.07,.075*Math.sin(b)]);stem(at,end,.0018,wood);if(stage==='mature'||fall||dry)head(end,b,fall||dry)}}if(stage==='mature'||fall||dry)head(prev,a,fall||dry)}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata = {
  "id": "tz-engelmannia-peristenia",
  "scientific": "Engelmannia peristenia",
  "common": "Engelmann's Daisy",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ENPE4",
  "morphology": [
    "Wildflower Center: stout perennial stems around 0.6 m, upper branching, rounded crown, deeply cleft toothed basal leaves, 8–10 yellow notched rays, brown cypselae."
  ],
  "notes": [
    "Adapted starter ring and double-sided blade primitives; lobed blade outlines, ray notch, disc and fruit heads are artistic approximations. Dry stage represents senescent flowering stems, not obligatory winter dormancy; living basal rosette represented by leafy stage. Fine hairs and individual disc florets omitted."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 10512,
      "medium": 9690,
      "low": 8880
    },
    "young": {
      "high": 3672,
      "medium": 3030,
      "low": 2400
    },
    "mature": {
      "high": 24480,
      "medium": 21178,
      "low": 17808
    },
    "fall": {
      "high": 13968,
      "medium": 12378,
      "low": 10800
    },
    "dry": {
      "high": 4176,
      "medium": 3288,
      "low": 2400
    }
  },
  "tests": {
    "smokeCases": 15,
    "fullPublisherValidation": false,
    "seedRepeatability": true,
    "seedVariation": true
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true
};
