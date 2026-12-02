export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}

// Woody architecture generated independently of foliage and tessellation.
const scale=stage==='young'?.48:1, dry=stage==='dry',fall=stage==='fall';
const wood=[.36,.30,.24],twig=[.43,.37,.28];
function stem(a,b,r,r2,co=wood){rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r2]],L+4,co)}
const nodes=[];
const count=3+Math.floor(rnd()*3),heading=rnd()*T;
for(let i=0;i<count;i++){
 let az=heading+i*2.399+(rnd()-.5)*.8,H=.85+rnd()*.55,R=.25+rnd()*.38,r=.014+rnd()*.013;
 let prev=[.035*Math.cos(az)*scale,0,.035*Math.sin(az)*scale];
 let base=add(prev,[.025*Math.cos(az)*scale,.09*scale,.025*Math.sin(az)*scale]);
 stem(prev,base,r*1.5*scale,r*scale);prev=base;
 for(let j=1;j<=9;j++){
  let t=j/9,ang=az+(j%2?.27:-.27),at=[R*t*Math.cos(ang)*scale,H*t*scale,R*t*Math.sin(ang)*scale];
  stem(prev,at,r*(1-.86*(j-1)/9)*scale,r*(1-.86*t)*scale);prev=at;
  if(j<2)continue;
  for(let k=0;k<2;k++){
   let dir=az+(k?1:-1)*( .75+rnd()*.8),len=(.18+rnd()*.24)*(1-.55*t)*scale,old=at;
   for(let m=1;m<=4;m++){
    let z=dir+(m%2?.38:-.38),end=add(old,[len/4*Math.cos(z),len*(.12+.045*m),len/4*Math.sin(z)]);
    stem(old,end,.0038*scale*(1-(m-1)*.19),.0038*scale*(1-m*.19),twig);old=end;
    nodes.push([end,z]);
    if(m===1||m===2||m===3){
     let side=z+(k?1:-1)*1.1,tip=add(end,[.075*scale*Math.cos(side),.045*scale,.075*scale*Math.sin(side)]);
     stem(end,tip,.0018*scale,.00065*scale,twig);nodes.push([tip,side]);
    }
   }
  }
 }
}
function leaf(o,az,len){
 const d=unit([Math.cos(az),.18+rnd()*.35,Math.sin(az)]),side=unit(cross(d,[0,1,0])),base=add(o,mul(d,.0025*scale));
 const co=fall?[.57,.48,.19]:[.19+rnd()*.09,.34+rnd()*.15,.13+rnd()*.07];
 let prev=null;
 for(let i=0;i<=L+3;i++){
  let t=i/(L+3),w=len*.25*Math.pow(Math.sin(Math.PI*t),.8)*(1.2-.4*t),mid=add(base,add(mul(d,len*t),[0,.0015*Math.sin(Math.PI*t),0])),row=[add(mid,mul(side,w)),add(mid,[0,w*.18,0]),add(mid,mul(side,-w))];
  if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],co);tri(prev[j],row[j+1],prev[j+1],co);tri(prev[j],row[j+1],row[j],co);tri(prev[j],prev[j+1],row[j+1],co)}prev=row;
 }
}
for(const [o,az] of nodes){
 const keep=rnd(),phase=rnd()*T,flower=rnd();
 if(!dry&&(!fall||keep>.55))for(let j=0;j<4+L;j++)leaf(o,az+phase+j*2.399,(.014+rnd()*.010)*scale);
 if(stage==='mature'&&flower<.28){
  for(let j=0;j<3;j++){let a=phase+j*T/3,b=add(o,[.004*Math.cos(a),.005,.004*Math.sin(a)]);stem(o,b,.00045,.0003,twig);
   rings(b,[0,1,0],[[0,.001],[.001,.0027],[.002,.003,.2]],5*(L+1),[.72,.72,.28],5);
  }
 }else if(fall&&flower<.32){rings(o,[0,1,0],[[0,.001],[.002,.0035],[.005,.0035],[.007,.001]],6+L*3,[.38,.28,.17],3)}
}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata = {
  "id": "tz-colubrina-texensis",
  "scientific": "Colubrina texensis",
  "common": "Texas Hogplum",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COTE6",
  "morphology": [
    "Wildflower Center herbarium specimen 345: much-branched shrub to 1.5 m, zigzag nodes, fascicled ovate leaves approximately 7 x 14 mm, clustered flowers. https://www.wildflower.org/herbaria/show.php?id=345"
  ],
  "notes": [
    "Three to five unequal basal stems, modest root flare, low scaffolds, gray-brown bark, branch angles and density are artistic approximations; specimen does not establish stem count. Architecture is generated before foliage and independent of LOD. Flowers and three-lobed capsules simplified; dormant visual inspection pending.",
    "Owner foliage revision: additional inner secondary shoots, two more leaves per node at every LOD and modestly enlarged ovate leaf blades. Preserve zigzag woody habit and seasonal thinning."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 118020,
      "medium": 85032,
      "low": 57420
    },
    "young": {
      "high": 118020,
      "medium": 85032,
      "low": 57420
    },
    "mature": {
      "high": 141990,
      "medium": 103608,
      "low": 71370
    },
    "fall": {
      "high": 65538,
      "medium": 50880,
      "low": 32634
    },
    "dry": {
      "high": 5124,
      "medium": 4392,
      "low": 3660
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
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
