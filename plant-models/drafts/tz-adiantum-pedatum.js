export function buildSpecies(seed=42,stage='mature',detail='high'){
let s=seed>>>0;const rnd=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296);
const P=[],N=[],C=[], add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
const lod={high:0,medium:1,low:2}[detail]??0, dark=[.15,.075,.09], dry=stage==='dry', young=stage==='young', fall=stage==='fall';
function rod(a,b,r,col){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u),k=[6,5,4][lod];for(let j=0;j<k;j++){const q=t=>add(mul(u,r*Math.cos(t)),mul(v,r*Math.sin(t))),x=q(j*2*Math.PI/k),y=q((j+1)*2*Math.PI/k);tri(add(a,x),add(a,y),add(b,y),col);tri(add(a,x),add(b,y),add(b,x),col)}}
const count=[16,12,9][lod];
for(let i=0;i<count;i++){const angle=i*2.39996+rnd()*.5, f=[Math.cos(angle),0,Math.sin(angle)],g=[-f[2],0,f[0]],h=(.23+rnd()*.37)*(young?.65:dry?.27:1),base=mul(f,.025+rnd()*.055),top=add(base,add(mul(f,.08+rnd()*.22),[0,h,0]));let prev=base;
for(let k=1;k<=5;k++){const t=k/5,p=add(base,add(mul(sub(top,base),t*t),[0,h*(t-t*t),0]));rod(prev,p,.0019*(1-.4*t),dry?[.29,.18,.12]:dark);prev=p}
if(dry)continue;
if(young&&i%3===0){for(let k=1;k<=12;k++){const t=k/12*6.5,r=.032*(1-k/15),p=add(top,add(mul(f,r*Math.sin(t)),[0,.025+r*Math.cos(t),0]));rod(prev,p,.0025,[.43,.19,.19]);prev=p}continue}
for(const sign of [-1,1]){let root=top;for(let j=0;j<4;j++){const a=sign*(.32+j*.48+(rnd()-.5)*.23),dir=add(mul(f,Math.cos(a)),mul(g,Math.sin(a))),side=mul([ -dir[2],0,dir[0]],sign),start=add(top,add(mul(g,sign*j*.012),mul(f,-j*.012)));if(j)rod(root,start,.0012,dark);root=start;const len=(.22-j*.027)*(young?.65:1)*(.85+rnd()*.25),n=[17,12,8][lod];let last=start;
for(let k=1;k<=n;k++){const t=k/n,pt=add(start,add(mul(dir,len*t),add(mul(side,.035*t*t),[0,.055*Math.sin(t*Math.PI)-(.055+rnd()*.015)*t*t,0])));rod(last,pt,.0011*(1-.5*t),dark);last=pt;
const w=(.016+.004*rnd())*(.55+.45*Math.sin(Math.PI*t))*(young?.75:1),l=w*1.35,center=add(pt,add(mul(side,l*.48),[0,.003*Math.sin(k),0])),col=fall?[.55+rnd()*.12,.46+rnd()*.15,.17]:[.19+rnd()*.08,.43+rnd()*.18,.13+rnd()*.07];
const outline=[pt,add(pt,mul(dir,-w*.42)),add(pt,add(mul(dir,-w*.78),mul(side,l*.72))),add(pt,add(mul(dir,-w*.38),mul(side,l))),add(pt,add(mul(dir,-w*.12),mul(side,l*.87))),add(pt,add(mul(dir,w*.12),mul(side,l*1.05))),add(pt,add(mul(dir,w*.33),mul(side,l*.88))),add(pt,add(mul(dir,w*.78),mul(side,l*.85))),add(pt,mul(dir,w*.38))];
for(let z=0;z<outline.length;z++){const a=outline[z],b=outline[(z+1)%outline.length];tri(center,a,b,col);tri(center,b,a,mul(col,.85))}
if((stage==='mature'||fall)&&lod===0&&k%3===0){const a=add(outline[3],[0,-.0007,0]),b=add(outline[5],[0,-.0007,0]);rod(a,b,.00055,[.32,.19,.10])}
}
}}
}return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)}}

export const metadata = {
  "id": "tz-adiantum-pedatum",
  "scientific": "Adiantum pedatum",
  "common": "Maidenhair Fern",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ADPE",
  "morphology": "https://hort.extension.wisc.edu/articles/northern-maidenhair-fern-adiantum-pedatum/",
  "notes": "Original procedural geometry based on Wisconsin and NC State Extension morphology: dark wiry stipes, paired spreading divisions, diminishing pinnae, lobed pinnules, marginal sori and spring crosiers. Counts, colors, curvature, simplified sori and retained dry stipes are artistic approximations. Primary profile supplied but not independently retrieved. Revision 2: fuller distance-readable foliage or more varied frond structure; low-detail feature exaggeration is illustrative.",
  "triangleCounts": {
    "leafy": {
      "high": 67392,
      "medium": 33576,
      "low": 15768
    },
    "young": {
      "high": 43344,
      "medium": 23064,
      "low": 10920
    },
    "mature": {
      "high": 75072,
      "medium": 33576,
      "low": 15768
    },
    "fall": {
      "high": 75072,
      "medium": 33576,
      "low": 15768
    },
    "dry": {
      "high": 960,
      "medium": 600,
      "low": 360
    }
  },
  "tests": "Revision 2: 15 stage/LOD finite equal Float32 buffers, bounded colors, low LOD seed repeatability and variation passed.",
  "stageLabels": {
    "leafy": "Green fronds",
    "young": "Unfurling fronds",
    "mature": "Mature fertile fronds",
    "fall": "Autumn browning",
    "dry": "Dormant remnant stalks"
  },
  "framing": "bounds",
  "ready": true
};
