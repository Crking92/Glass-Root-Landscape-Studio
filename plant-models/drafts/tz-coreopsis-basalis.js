export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
const p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=unit(cross(sub(b,a),sub(d,a)));for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col,lobes=0){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(lobes*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const stem=(a,b,r,co)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.7]],L+3,co);
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.45:1,wood=dry?[.49,.36,.21]:[.29,.43,.19];
function blade(o,az,len,width){const d=[Math.cos(az),.25,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],co=fall?[.56,.49,.22]:[.25,.48,.19];let prev=null;for(let i=0;i<=L+3;i++){let t=i/(L+3),w=width*Math.pow(Math.sin(Math.PI*t),.85),mid=add(o,add(mul(d,len*t),[0,.009*Math.sin(Math.PI*t),0])),row=[add(mid,mul(side,w)),add(mid,[0,.002*Math.sin(Math.PI*t),0]),add(mid,mul(side,-w))];if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],co);tri(prev[j],row[j+1],prev[j+1],co);tri(prev[j],row[j+1],row[j],co);tri(prev[j],prev[j+1],row[j+1],co)}prev=row}}
function leaf(o,a,len,lower){let base=add(o,[.012*Math.cos(a),.005,.012*Math.sin(a)]);stem(o,base,.0007,wood);blade(base,a,len,len*.12);if(lower){for(let k of [-1,1])blade(add(base,[.012*Math.cos(a),.003,.012*Math.sin(a)]),a+k*.75,len*.67,len*.075)}}
function head(o,a,fruit){let w=unit([.15*Math.cos(a),1,.15*Math.sin(a)]),u=unit(cross(w,[1,0,0])),v=cross(w,u);const pt=(x,y,z)=>add(o,add(mul(u,x),add(mul(w,y),mul(v,z))));let R=.007+rnd()*.003; rings(o,w,[[0,.003],[.003,R],[.006,R*.95],[.009,.001]],8+L*4,fruit?[.36,.25,.12]:[.48,.25,.075]);for(let i=0;i<8;i++){let az=i*T/8,dir=add(mul(u,Math.cos(az)),mul(v,Math.sin(az)));let tip=add(o,add(mul(dir,R*1.2),mul(w,-.003)));stem(o,tip,.0009,fruit?[.45,.33,.16]:wood);if(fruit)continue;let side=cross(w,dir),prev=null,len=.013+rnd()*.006;for(let j=0;j<=L+3;j++){let t=j/(L+3),width=.0045*Math.sin(Math.PI*(.12+.78*t)),mid=add(o,add(mul(dir,R*.8+len*t),mul(w,.005-.003*t*t))),row=[add(mid,mul(side,width)),add(mid,mul(w,j===L+3?-.001: .001)),add(mid,mul(side,-width))],co=t<.27?[.62,.25,.055]:[1,.73+.08*t,.045];if(prev)for(let k=0;k<2;k++){tri(prev[k],row[k],row[k+1],co);tri(prev[k],row[k+1],prev[k+1],co);tri(prev[k],row[k+1],row[k],co);tri(prev[k],prev[k+1],row[k+1],co)}prev=row}}if(L>1)for(let i=0;i<L*12;i++){let az=i*2.39996,r=R*.82*Math.sqrt((i+.5)/(L*12)),q=pt(r*Math.cos(az),.006,r*Math.sin(az));rings(q,w,[[0,.0006],[.002,.0008],[.003,.0003]],4,fruit?[.29,.19,.09]:[.75,.43,.09])}}
let count=4+Math.floor(rnd()*3);for(let i=0;i<count;i++){let a=i*2.399+rnd()*.5,H=(.34+rnd()*.35)*scale,R=(.07+rnd()*.12)*scale,prev=[0,.006,0];for(let j=1;j<=8;j++){let t=j/8,at=[R*t*Math.cos(a),H*t,R*t*Math.sin(a)];stem(prev,at,.0025*scale*(1-.7*t),wood);prev=at;let dir=a+j*1.57;if(!dry&&j<7&&(!fall||j<4)){leaf(at,dir,.065*scale*(1-.65*t),j<5);leaf(at,dir+Math.PI,.058*scale*(1-.65*t),j<5)}if(j>=4&&j<=6){let end=add(at,[.09*scale*Math.cos(dir),(.12+.04*rnd())*scale,.09*scale*Math.sin(dir)]);stem(at,end,.0011*scale,wood);if(!dry&&!fall)leaf(add(at,mul(sub(end,at),.35)),dir+.8,.026*scale,false);if(stage==='mature'||fall||dry)head(end,dir,stage!=='mature')}}if(stage==='mature'||fall||dry)head(prev,a,stage!=='mature')}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}

export const metadata = {
  "id": "tz-coreopsis-basalis",
  "scientific": "Coreopsis basalis",
  "common": "Goldenmane Tickseed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=COBA2",
  "morphology": [
    "Annual upright branching herb, opposite leaves with divided lower foliage, yellow ray florets with dark basal markings, terminal composite heads and dry cypsela heads. Wildflower Center species gallery listing: https://www.wildflower.org/gallery/search_image.php?id_photographer=1129&pagecount=50&start=200 ; detailed profile verification pending."
  ],
  "notes": [
    "Height, branch density, ray notch, colors and seasonal transitions are artistic approximations; disk florets and cypselae simplified."
  ],
  "triangleCounts": {
    "leafy": {
      "high": 7200,
      "medium": 6000,
      "low": 4800
    },
    "young": {
      "high": 7200,
      "medium": 6000,
      "low": 4800
    },
    "mature": {
      "high": 26016,
      "medium": 20080,
      "low": 11072
    },
    "fall": {
      "high": 16944,
      "medium": 12520,
      "low": 5024
    },
    "dry": {
      "high": 13200,
      "medium": 9400,
      "low": 2528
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
    "fall": "Seed heads",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true
};
