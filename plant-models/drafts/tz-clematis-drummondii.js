export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));if(!Math.hypot(...v))return;for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function stem(a,b,r,co){let w=unit(sub(b,a)),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u),k=L+3;for(let i=0;i<k;i++){let radial=j=>add(mul(u,r*Math.cos(T*j/k)),mul(v,r*Math.sin(T*j/k)));let x=radial(i),y=radial(i+1);tri(add(a,x),add(a,y),add(b,y),co);tri(add(a,x),add(b,y),add(b,x),co)}}
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.48:1,wood=dry?[.43,.32,.22]:[.32,.43,.23];
function blade(o,az,len,width,col,tooth){let d=[Math.cos(az),.25,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],prev=null;for(let i=0;i<=L*4+4;i++){let t=i/(L*4+4),w=width*Math.sin(Math.PI*t)*(tooth&&i%2?.78:1),mid=add(o,add(mul(d,len*t),[0,.006*Math.sin(Math.PI*t),0])),row=[add(mid,mul(side,w)),add(mid,[0,w*.18,0]),add(mid,mul(side,-w))];if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],col);tri(prev[j],row[j+1],prev[j+1],col);tri(prev[j],row[j+1],row[j],col);tri(prev[j],prev[j+1],row[j+1],col)}prev=row}}
function leaf(o,az){let d=[Math.cos(az),.3,Math.sin(az)],len=(.07+rnd()*.06)*scale,end=add(o,mul(d,len));stem(o,end,.001,wood);let co=fall?[.55,.49,.22]:[.22+rnd()*.1,.40+rnd()*.12,.19];for(let j=1;j<=3;j++){let q=add(o,mul(d,len*j/4));for(let k of [-1,1])blade(q,az+k*.95,len*.48,len*.14,co,true)}blade(end,az,len*.52,len*.15,co,true)}
function cluster(o,fruit){for(let i=0;i<(fruit?12+L*12:3+L);i++){let a=rnd()*T,rr=rnd()*.035,base=add(o,[rr*Math.cos(a),rnd()*.035,rr*Math.sin(a)]);stem(o,base,.00065,wood);if(fruit){let prev=base,az=rnd()*T,len=.035+rnd()*.045;for(let j=1;j<=L*3+3;j++){let t=j/(L*3+3),q=add(base,[len*t*Math.cos(az+.9*t),len*(.8*t-.9*t*t),len*t*Math.sin(az+.9*t)]);stem(prev,q,.00055,[.84,.80,.68]);if(L>1)for(let k of [-1,1])stem(q,add(q,[.006*Math.cos(az+k*1.2),.004,.006*Math.sin(az+k*1.2)]),.00025,[.94,.91,.82]);prev=q}}else{for(let k=0;k<4;k++)blade(base,a+k*T/4,.012,.003,[.91,.91,.78],false);for(let k=0;k<6;k++)stem(base,add(base,[.003*Math.cos(k*T/6),.006,.003*Math.sin(k*T/6)]),.00045,[.85,.76,.38])}}}
for(let i=0;i<5+L*2;i++){let a=i*2.399+rnd()*.5,R=(.65+rnd()*.65)*scale,H=(.4+rnd()*.7)*scale,prev=[0,.008,0];for(let j=1;j<=12;j++){let t=j/12,az=a+.35*Math.sin(t*6+i),at=[R*t*Math.cos(az),.015+H*Math.sin(t*2.5),R*t*Math.sin(az)];stem(prev,at,.0035*scale*(1-t*.75),wood);prev=at;for(let k=0;k<2;k++){let dir=az+Math.PI/2+k*Math.PI;if(!dry&&(!fall||rnd()>.5))leaf(at,dir);if(j>3&&j%3===0){let end=add(at,[.16*scale*Math.cos(dir),.07*scale,.16*scale*Math.sin(dir)]);stem(at,end,.0015,wood);if(!dry)leaf(end,dir);if(stage==='mature'||fall||(dry&&rnd()<.25))cluster(end,fall||dry)}}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata = {
  "id": "tz-clematis-drummondii",
  "scientific": "Clematis drummondii",
  "common": "Old Man's Beard",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CLDR",
  "morphology": [
    "Climbing vine with opposite pinnately compound toothed leaves, small pale four-sepaled flowers and conspicuous feathery persistent fruit styles."
  ],
  "notes": [
    "Unsupported sprawling habit, flower clusters and plume density are artistic approximations. Primary profile URL supplied by queue; live retrieval returned 403. Male and female flowers not separately modeled."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 283992,
      "medium": 171000,
      "low": 85296
    },
    "young": {
      "high": 283998,
      "medium": 171008,
      "low": 85298
    },
    "mature": {
      "high": 507368,
      "medium": 285000,
      "low": 132360
    },
    "fall": {
      "high": 1581408,
      "medium": 646862,
      "low": 105170
    },
    "dry": {
      "high": 364680,
      "medium": 122580,
      "low": 14448
    }
  },
  "tests": {
    "smokeCases": 15,
    "seedRepeatability": true,
    "seedVariation": true
  },
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Feathery fruit",
    "dry": "Dry vine"
  },
  "framing": "bounds",
  "ready": true
};
