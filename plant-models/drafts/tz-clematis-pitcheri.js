export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),grow=(a,b)=>Math.round(a+(b-a)*age);

let s=seed>>>0;const rnd=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296),p=[],n=[],c=[],T=Math.PI*2,L=detail==='high'?3:detail==='medium'?2:1;
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,d,col){let v=cross(sub(b,a),sub(d,a));if(Math.hypot(...v)<1e-12)return;v=unit(v);for(const q of [a,b,d]){p.push(...q);n.push(...v);c.push(...col)}}
function rings(o,axis,profile,k,col){let w=unit(axis),u=unit(cross(w,Math.abs(w[1])>.9?[1,0,0]:[0,1,0])),v=cross(w,u);let rows=profile.map(([h,r,amp=0])=>Array.from({length:k},(_,i)=>{let a=T*i/k,rr=r*(1+amp*Math.cos(4*a));return add(add(o,mul(w,h)),add(mul(u,rr*Math.cos(a)),mul(v,rr*Math.sin(a))))}));for(let j=1;j<rows.length;j++)for(let i=0;i<k;i++){let h=(i+1)%k,co=Array.isArray(col[0])?col[Math.min(j-1,col.length-1)]:col;tri(rows[j-1][i],rows[j-1][h],rows[j][h],co);tri(rows[j-1][i],rows[j][h],rows[j][i],co)}}
const dry=stage==='dry',fall=stage==='fall',scale=stage==='young'?.5:1,wood=dry?[.39,.29,.19]:[.28,.37,.18];
const stem=(a,b,r,co=wood)=>rings(a,sub(b,a),[[0,r],[Math.hypot(...sub(b,a)),r*.8]],L+3,co);
function leaflet(o,az,len){let d=[Math.cos(az),.18,Math.sin(az)],side=[-Math.sin(az),0,Math.cos(az)],co=fall?[.53,.49,.20]:[.19+rnd()*.09,.35+rnd()*.14,.13];let prev;for(let i=0;i<=L+4;i++){let t=i/(L+4),w=len*.32*Math.pow(Math.sin(Math.PI*t),.8)*(1+.12*Math.sin(t*5*Math.PI)),mid=add(o,add(mul(d,len*t),[0,.008*Math.sin(Math.PI*t),0])),row=[add(mid,add(mul(side,w),[0,-w*.2,0])),mid,add(mid,add(mul(side,-w),[0,-w*.2,0]))];if(prev)for(let j=0;j<2;j++){tri(prev[j],row[j],row[j+1],co);tri(prev[j],row[j+1],prev[j+1],co);tri(prev[j],row[j+1],row[j],co);tri(prev[j],prev[j+1],row[j+1],co)}prev=row}}
function leaf(o,az){let d=[Math.cos(az),.12,Math.sin(az)],end=add(o,mul(d,.12*scale));stem(o,end,.001*scale);for(let j=1;j<=2;j++){let q=add(o,mul(d,.04*j*scale));for(let k of [-1,1])leaflet(q,az+k*1.05,.055*scale*(.8+rnd()*.4))}leaflet(end,az,.065*scale)}
function flower(o,az,fruit){let tip=add(o,[.065*Math.cos(az),.045,.065*Math.sin(az)]);stem(o,tip,.0012);if(fruit){for(let i=0;i<8+L*5;i++){let a=i*2.399,dy=.3+rnd()*.7,d=[Math.cos(a)*.8,dy,Math.sin(a)*.8],prev=tip;for(let j=1;j<=4;j++){let t=j/4,q=add(tip,add(mul(d,.035*t),[0,-.025*t*t,0]));stem(prev,q,.00045,[.68,.61,.45]);prev=q}}return}let axis=unit([.22*Math.cos(az),-1,.22*Math.sin(az)]),h=.025+rnd()*.012; rings(tip,axis,[[0,.002],[h*.18,.008],[h*.5,.009],[h*.8,.006],[h,.007,.22],[h*1.13,.012,.38]],4*(L+2),[[.34,.20,.29],[.43,.20,.48],[.39,.15,.46],[.49,.25,.53],[.66,.43,.65]]);}
for(let i=0;i<grow(1,4+L*2);i++){let a=i*2.399+rnd(),H=(1.1+rnd()*.9)*scale,R=(.22+rnd()*.35)*scale,prev=[0,.01,0];for(let j=1;j<=grow(5,12);j++){let t=j/grow(5,12),az=a+t*3.1,at=[R*Math.sin(t*1.8)*Math.cos(az),H*t,R*Math.sin(t*1.8)*Math.sin(az)];stem(prev,at,.003*scale*(1-.65*t));prev=at;for(let k=0;k<2;k++){let dir=az+k*Math.PI;if(!dry&&(!fall||rnd()>.45))leaf(at,dir);if(t>4/12&&j%3===0&&((stage==='mature'&&rnd()<.65)||(fall&&rnd()<.7)||(dry&&rnd()<.25)))flower(at,dir,stage!=='mature')}}}
return {positions:new Float32Array(p),normals:new Float32Array(n),colors:new Float32Array(c)}
}
export const metadata={
  "id": "tz-clematis-pitcheri",
  "scientific": "Clematis pitcheri",
  "common": "Purple Leatherflower",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CLPI",
  "morphology": [
    "Climbing perennial vine with opposite pinnately compound leaves, nodding purple urn-shaped four-sepal flowers and persistent feathery styles."
  ],
  "notes": "Supported climbing silhouette without modeled support; leaf lobing, sepal tips, fruit hairs and seasonal colors are artistic approximations. Primary profile URL supplied by queue; live source not independently retrieved this run. Growth retrofit: Development adds vine shoots, nodes and leaf/flower-bearing positions. Existing palette target retained.",
  "triangleCounts": {
    "leafy": {
      "high": 61920,
      "medium": 41280,
      "low": 24768
    },
    "young": {
      "high": 61920,
      "medium": 41280,
      "low": 24768
    },
    "mature": {
      "high": 70400,
      "medium": 46890,
      "low": 28224
    },
    "fall": {
      "high": 80712,
      "medium": 48450,
      "low": 27240
    },
    "dry": {
      "high": 14832,
      "medium": 11180,
      "low": 3968
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young",
    "mature": "Flowering",
    "fall": "Fruiting",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development adds vine shoots, nodes and leaf/flower-bearing positions.",
  "growthProfile": {
    "scientific": "Clematis pitcheri",
    "habit": "Herbaceous climbing vine with opposite compound leaves and nodding purple urn-shaped flowers.",
    "reference": {
      "height": [
        0,
        12
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 10,
      "spread": 5,
      "initialHeight": 1,
      "initialSpread": 0.5,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=clpi"
      ]
    ],
    "note": "Source gives stem length up to 12 ft, not unsupported height. Existing supported design target retained; trellis not modeled. Stock dimensions and calendar growth durations are illustrative estimates."
  }
};
