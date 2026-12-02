export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.55:1,wood=dry?[.48,.36,.23]:[.32,.43,.23];
const stem=(a,b,r,co)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.82]],4,co);
function leaf(o,az,len){let d=[Math.cos(az),.16,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],prev;let co=fall?[.52,.49,.24]:[.25,.43,.19];for(let i=0;i<=L+3;i++){let t=i/(L+3),w=len*.13*Math.pow(Math.sin(Math.PI*t),.8)*(.65+.6*t)+.00005,mid=add(o,add(mul(d,len*t),[0,.005*Math.sin(Math.PI*t),0])),row=[add(mid,mul(side,w)),add(mid,[0,.001*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],co);tri(prev[j],row[j+1],prev[j+1],co);tri(prev[j],row[j+1],row[j],co);tri(prev[j],prev[j+1],row[j+1],co)}prev=row}}
function bloom(o,az,fruit){let axis=unit([Math.cos(az),.65,Math.sin(az)]),base=add(o,mul(axis,.003));stem(o,base,.0007,wood);if(fruit){rings(base,axis,[[0,.001],[.003,.002],[.011,.0015],[.014,.0003]],6,[.45,.34,.19]);return}rings(base,axis,[[0,.0015],[.009,.0025],[.017,.005],[.021,.007]],6+L*2,[[.48,.58,.29],[.66,.48,.76],[.79,.62,.89]]);let u=unit(cross(axis,[0,1,0])),v=cross(u,axis),center=add(base,mul(axis,.019));for(let k=0;k<5;k++){let a=(k<2?Math.PI*.25+k*Math.PI*.5:Math.PI*1.1+(k-2)*Math.PI*.4),dir=add(mul(u,Math.cos(a)),mul(v,Math.sin(a))),side=cross(axis,dir),prev;for(let j=0;j<=L+2;j++){let t=j/(L+2),mid=add(center,add(mul(dir,.004+.008*t),mul(axis,.002+.004*t))),w=.0038*Math.sin(Math.PI*(.15+.85*t))+.0001,row=[add(mid,mul(side,w)),mid,add(mid,mul(side,-w))];if(prev)for(let h=0;h<2;h++){let co=h===0&&j===1?[.43,.21,.59]:[.73,.53,.86];tri(prev[h],row[h],row[h+1],co);tri(prev[h],row[h+1],prev[h+1],co);tri(prev[h],row[h+1],row[h],co);tri(prev[h],prev[h+1],row[h+1],co)}prev=row}}}
const count=5+Math.floor(rnd()*4);
for(let i=0;i<count;i++){let a=i*2.399+rnd()*.5,H=(.15+rnd()*.15)*scale,R=(.025+rnd()*.065)*scale,prev=[.008*Math.cos(a),.002,.008*Math.sin(a)];for(let j=1;j<=8;j++){let t=j/8,at=[Math.cos(a)*R*t*t,H*t,Math.sin(a)*R*t*t];stem(prev,at,.0018*scale*(1-.55*t),wood);prev=at;for(let k=0;k<2;k++){let az=a+j*Math.PI/2+k*Math.PI,len=(.025+rnd()*.025)*scale*(1-.35*t),keep=rnd(),flower=rnd();if(!dry&&(!fall||keep>.35))leaf(at,az,len);if(j>2&&((stage==='mature'&&flower<.28)||(fall&&flower<.23)||(dry&&flower<.08)))bloom(at,az,stage!=='mature')}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata = {
  "id": "tz-dyschoriste-linearis",
  "scientific": "Dyschoriste linearis",
  "common": "Snake Herb",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=DYLI",
  "morphology": [
    "Wildflower Center: erect perennial, several mostly unbranched square stems 15–30 cm tall, opposite narrow leaves, scattered axillary lavender bilabiate flowers, capsules.",
    "Herbarium corroboration: https://www.wildflower.org/herbaria/show.php?id=1090"
  ],
  "notes": [
    "Original starter ring and folded-leaf primitives adapted to upright square stems, narrow sessile leaves and five asymmetric corolla lobes. Hair omitted; capsule, throat markings, stem count and seasonal colors artistically approximated."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 4992,
      "medium": 4224,
      "low": 3456
    },
    "young": {
      "high": 4992,
      "medium": 4224,
      "low": 3456
    },
    "mature": {
      "high": 11152,
      "medium": 9240,
      "low": 7328
    },
    "fall": {
      "high": 4204,
      "medium": 3692,
      "low": 3180
    },
    "dry": {
      "high": 604,
      "medium": 604,
      "low": 604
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
