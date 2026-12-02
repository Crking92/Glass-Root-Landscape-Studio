export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const stem=(a,b,r,co)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.7]],L+3,co);
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.48:1,wood=dry?[.49,.36,.23]:[.43,.49,.32];
function leaf(o,az,len){let d=[Math.cos(az),.12,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],base=add(o,mul(d,len*.25));stem(o,base,.00055,wood);let co=fall?[.57,.55,.34]:[.39+rnd()*.08,.49+rnd()*.08,.37];let prev=null;for(let i=0;i<=L+3;i++){let t=i/(L+3),width=len*.12*Math.pow(Math.sin(Math.PI*t),.75)*(1.35-.65*t),mid=add(base,add(mul(d,len*t),[0,.004*Math.sin(Math.PI*t),0])),row=[add(mid,add(mul(side,width),[0,-width*.22,0])),mid,add(mid,add(mul(side,-width),[0,-width*.22,0]))];if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],co);tri(prev[j],row[j+1],prev[j+1],co);tri(prev[j],row[j+1],row[j],co);tri(prev[j],prev[j+1],row[j+1],co)}prev=row}}
function raceme(o,axis,fruit){let w=unit(axis),end=add(o,mul(w,.028*scale));stem(o,end,.00065,wood);for(let j=1;j<=7;j++){let a=j*2.399,q=add(o,mul(w,.0035*j*scale)),d=[Math.cos(a),.3,Math.sin(a)],tip=add(q,mul(d,.003*scale));stem(q,tip,.00035,wood);let k=3*(L+1);if(fruit)rings(tip,d,[[0,.0008],[.001,.0025,.16],[.0035,.0025,.18],[.0045,.0007]],k,[.55,.48,.32],3);else {rings(tip,d,[[0,.0005],[.001,.0015],[.002,.0018,.18],[.0028,.0007]],k,[.76,.78,.58],5);if(L>1)for(let m=0;m<5;m++){let b=m*T/5;stem(tip,add(tip,[.0015*Math.cos(b),.0025,.0015*Math.sin(b)]),.00018,[.91,.86,.59])}}}}
let H=(.55+rnd()*.32)*scale,lean=(rnd()-.5)*.1*scale,phase=rnd()*T,prev=[0,.002,0];const nodes=[];
for(let j=1;j<=15;j++){let t=j/15,a=phase+j*2.399,at=[lean*t+.012*scale*Math.sin(j*.6),H*t,.013*scale*Math.sin(j*.4)];stem(prev,at,.0038*scale*(1-.8*t),wood);prev=at;nodes.push({at,a,t});}
for(const {at,a,t} of nodes){if(!dry&&(!fall||rnd()>.55))leaf(at,a,(.025+rnd()*.012)*scale*(1-.4*t));}
for(let i=0;i<7;i++){let {at,a,t}=nodes[7+i],az=a+.3,reach=(.10+rnd()*.10)*scale*(1-.5*t),rise=(.12+rnd()*.11)*scale*(1-.5*t),last=at;for(let j=1;j<=6;j++){let u=j/6,q=add(at,[reach*u*Math.cos(az),rise*u,0]);q[2]=at[2]+reach*u*Math.sin(az);stem(last,q,.0018*scale*(1-.7*u),wood);last=q;if(!dry&&(!fall||rnd()>.5))leaf(q,az+j*2.399,(.018+rnd()*.012)*scale*(1-.35*u));}if(stage==='mature'||fall||dry)raceme(last,[.25*Math.cos(az),1,.25*Math.sin(az)],stage!=='mature');}
if(stage==='mature'||fall||dry)raceme(prev,[lean,1,0],stage!=='mature');
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata = {
  "id": "tz-croton-texensis",
  "scientific": "Croton texensis",
  "common": "Texas Croton",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CRTE4",
  "morphology": [
    "Erect annual, upper branching, gray-green velvety foliage and globose capsules: https://www.wildflower.org/herbaria/show.php?id=170",
    "Lanceolate leaves with rounded bases, short petioles, terminal 2–3 cm racemes: https://www.wildflower.org/herbaria/show.php?id=1150"
  ],
  "notes": [
    "Original starter ring and folded blade primitives adapted to single upright annual with alternate narrow leaves and upper branches. Hairiness approximated by muted color; flower sex, capsule lobes, branching density and seasonal colors simplified. No underground geometry."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 4104,
      "medium": 3420,
      "low": 2736
    },
    "young": {
      "high": 4104,
      "medium": 3420,
      "low": 2736
    },
    "mature": {
      "high": 12264,
      "medium": 9884,
      "low": 5264
    },
    "fall": {
      "high": 6984,
      "medium": 5484,
      "low": 3984
    },
    "dry": {
      "high": 5484,
      "medium": 4234,
      "low": 2984
    }
  },
  "tests": {
    "smokeCases": 15,
    "seedRepeatability": true,
    "seedVariation": true,
    "fullPublisherValidation": false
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
