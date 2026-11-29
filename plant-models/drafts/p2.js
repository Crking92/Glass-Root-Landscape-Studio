// Original procedural sideoats grama; no imported geometry.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0; const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}, R=(a,b)=>a+(b-a)*rnd();
const P=[],N=[],C=[],add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
function face(a,b,c,col){tri(a,b,c,col);tri(c,b,a,col)}
const lod=detail==='high'?0:detail==='medium'?1:2, dry=stage==='dry',fall=stage==='fall',young=stage==='young',leafy=stage==='leafy';
const green=dry?[.59,.45,.26]:fall?[.48,.29,.24]:[.29,.43,.25], stem=dry||fall?[.62,.48,.29]:[.43,.53,.29], oat=dry||fall?[.72,.59,.38]:[.44,.29,.36];
const radial=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
function tube(a,b,r,t,col){const axis=unit(sub(b,a)),u=unit(cross(axis,Math.abs(axis[1])>.9?[1,0,0]:[0,1,0])),v=cross(axis,u),k=lod===0?6:4;for(let i=0;i<k;i++){const d=j=>add(mul(u,Math.cos(j*6.2831853/k)),mul(v,Math.sin(j*6.2831853/k))),x=d(i),y=d(i+1),p=add(a,mul(x,r)),q=add(a,mul(y,r)),z=add(b,mul(x,t)),w=add(b,mul(y,t));tri(p,q,z,col);tri(q,w,z,col)}}
function blade(base,a,len,w,rise){const side=radial(a+Math.PI/2,1,0),steps=[8,5,3][lod];let prev=null;for(let i=0;i<=steps;i++){const t=i/steps,mid=add(base,radial(a,len*.72*t**1.45,len*(rise*t-.48*t*t))),width=w*(.25+.75*Math.sin(Math.PI*t))*(1-t)+.00004, ridge=add(mid,[0,width*.28,0]),row=[add(mid,mul(side,width)),ridge,add(mid,mul(side,-width))];if(prev)for(let j=0;j<2;j++){face(prev[j],row[j],prev[j+1],green);face(prev[j+1],row[j],row[j+1],green)}prev=row}}
const scale=R(.86,1.13), count=[48,32,20][lod];
for(let i=0;i<count;i++){const a=i*2.399+R(-.3,.3),base=radial(a,R(.008,.105),0);blade(base,a,R(.20,.46)*scale,R(.002,.0045),R(.85,1.35))}
if(!leafy){for(let i=0;i<[22,15,9][lod];i++){const a=i*2.399+R(-.4,.4),base=radial(a,R(.015,.11),0),h=R(.55,.85)*scale*(young?.78:1),lean=R(.035,.15),at=t=>add(base,radial(a,lean*t*t,h*t));for(let j=0;j<8;j++)tube(at(j/8),at((j+1)/8),.0016*(1-.65*j/8),.0016*(1-.65*(j+1)/8),stem);
for(let j=0;j<3;j++)blade(at(.12+j*.15),a+j*Math.PI,R(.13,.25),.0028, .95);
const side=a+R(-.6,.6),num=Math.floor(R(13,22));for(let j=0;j<num;j++){const t=.64+.34*j/(num-1),p=at(t),q=add(p,radial(side,.008,-.002)),tip=add(q,radial(side,.012,-.021*(young?.65:1)));tube(p,q,.00065,.00045,stem);const axis=unit(sub(tip,q)),u=radial(side+Math.PI/2,1,0),v=unit(cross(axis,u));for(let k=0;k<3;k++){const b=add(q,mul(axis,k*.004)),end=add(b,mul(axis,.012)),mid=add(b,mul(axis,.005)),w=.0024;for(const d of [u,v,mul(u,-1),mul(v,-1)]){const m=add(mid,mul(d,w));face(b,m,end,oat);face(b,end,add(mid,mul(d,-w*.4)),oat)}if(!dry&&!fall&&!young&&lod!==2){const x=add(mid,mul(v,.003)),y=add(x,mul(v,.004));tube(x,y,.00055,.00045,[.86,.32,.12])}}}
}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "p2",
  "scientific": "Bouteloua curtipendula",
  "common": "Sideoats Grama",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=BOCU",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=BOCU",
  "notes": "Source-supported upright wiry clump, narrow basal foliage, unilateral pendent purplish spikelets, orange-red bloom accents and tan dry heads. Artistic choices: clump density, blade curvature, enlarged spikelet geometry, branch counts and stage transitions; not a variety-specific model.",
  "triangleCounts": {
    "high": 46272,
    "medium": 24360,
    "low": 9880
  },
  "tests": 15,
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Emerging heads",
    "mature": "Flowering",
    "fall": "Autumn color",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": true
};
