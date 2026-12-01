// Original MIT procedural mesh; Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high'){
let state=seed>>>0;const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
const P=[],N=[],C=[],tau=Math.PI*2,lod={high:0,medium:1,low:2}[detail],dry=stage==='dry',young=stage==='young',fall=stage==='fall';
function tri(a,b,c,col){let u=b.map((v,i)=>v-a[i]),v=c.map((v,i)=>v-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=Math.hypot(...n);if(m<1e-12)return;n=n.map(x=>x/m);P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
const green=dry?[.48,.40,.23]:fall?[.37,.48,.19]:[.24,.48,.19];
const centers=[[0,0],[-.065,.035],[.06,-.04],[.035,.07],[-.045,-.06]];
for(let i=0;i<[100,65,36][lod];i++){let center=centers[i%5],x=center[0]+(rand()-.5)*.035,z=center[1]+(rand()-.5)*.035,a=rand()*tau,L=(.13+rand()*.16)*(young?.7:1),reach=.06+rand()*.15,w=.0009+rand()*.0012,steps=[12,8,5][lod],shade=.8+rand()*.35,col=green.map(v=>v*shade);const row=t=>{let d=reach*t*t,y=L*Math.sin(t*(dry?2.8:2.25)),xx=x+Math.cos(a)*d,zz=z+Math.sin(a)*d,h=w*(1-.96*t);return [[xx-Math.sin(a)*h,y,zz+Math.cos(a)*h],[xx,y+h*.65,zz],[xx+Math.sin(a)*h,y,zz-Math.cos(a)*h]]};for(let j=0;j<steps;j++){let b=row(j/steps),c=row((j+1)/steps);for(let k=0;k<2;k++){quad(b[k],c[k],c[k+1],b[k+1],col);quad(b[k+1],c[k+1],c[k],b[k],col)}}}
function tube(a,b,w,col){for(let k=0;k<3;k++){let p=(v,j)=>[v[0]+w*Math.cos(j*tau/3),v[1],v[2]+w*Math.sin(j*tau/3)];quad(p(a,k),p(b,k),p(b,k+1),p(a,k+1),col)}}
if(stage!=='leafy')for(let i=0;i<[13,9,5][lod];i++){let c=centers[i%5],a=rand()*tau,h=(.19+rand()*.11)*(young?.8:1),lean=.025+rand()*.055,at=t=>[c[0]+Math.cos(a)*lean*t*t,h*t,c[1]+Math.sin(a)*lean*t*t];for(let j=0;j<8;j++)tube(at(j/8),at((j+1)/8),.00075,green);let count=3+Math.floor(rand()*5),col=dry?[.52,.36,.18]:fall?[.55,.48,.25]:[.45,.57,.24];for(let k=0;k<count;k++){let base=at(.89+.10*k/count),phi=k*2.4;for(let j=0;j<[8,6,4][lod];j++){let ang=phi+j*2.4,rad=.0024,xx=base[0]+Math.cos(ang)*rad,zz=base[2]+Math.sin(ang)*rad,y=base[1]+j*.0008;let bottom=[xx,y-.0018,zz],tip=[xx+Math.cos(ang)*.002,y+.0028,zz+Math.sin(ang)*.002],ring=Array.from({length:4},(_,n)=>[xx+.0015*Math.cos(n*tau/4),y,zz+.0015*Math.sin(n*tau/4)]);for(let n=0;n<4;n++){tri(bottom,ring[(n+1)%4],ring[n],col);tri(tip,ring[n],ring[(n+1)%4],col)}}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata = {
  "id": "tz-carex-texensis",
  "scientific": "Carex texensis",
  "common": "Texas Sedge",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CATE7",
  "morphology": "Fine linear foliage, low rhizomatous colonies and compact spikelets; Wildflower Center profile verified. Supplemental morphology: https://plants.ces.ncsu.edu/plants/carex-texensis/",
  "notes": "Original five-crown patch with narrow folded arching blades and clustered terminal spikes on slender triangular culms. Underground rhizomes omitted; fruit enlarged for visibility; seasonal colors illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 9600,
      "medium": 4160,
      "low": 1440
    },
    "young": {
      "high": 13872,
      "medium": 6896,
      "low": 2416
    },
    "mature": {
      "high": 13872,
      "medium": 6896,
      "low": 2416
    },
    "fall": {
      "high": 13872,
      "medium": 6896,
      "low": 2416
    },
    "dry": {
      "high": 13872,
      "medium": 6896,
      "low": 2416
    }
  },
  "tests": {
    "smokeCases": 15,
    "seed": 42,
    "variationSeed": 73,
    "repeatability": true,
    "variation": true,
    "finite": true,
    "bounds": true,
    "colors": true,
    "unitNormals": true
  },
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Emerging spikes",
    "mature": "Fertile spikes",
    "fall": "Maturing fruit",
    "dry": "Dry foliage"
  },
  "framing": "bounds",
  "ready": true
};
