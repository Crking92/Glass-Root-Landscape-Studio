// Original MIT procedural mesh; Y-up meters.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),grow=(a,b)=>Math.round(a+(b-a)*age);

let s=seed>>>0;const rand=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),T=2*Math.PI,L={high:0,medium:1,low:2}[detail],P=[],N=[],C=[];
const add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/Math.hypot(...a)),mix=(a,b,t)=>add(mul(a,1-t),mul(b,t));
function tri(a,b,c,col){let n=cross(sub(b,a),sub(c,a)),m=Math.hypot(...n);if(m<1e-10)return;n=mul(n,1/m);P.push(...a,...b,...c);N.push(...n,...n,...n);C.push(...col,...col,...col)}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function tube(a,b,r,q,col){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u),n=[8,6,4][L],pt=(p,w,i)=>add(p,add(mul(u,w*Math.cos(i*T/n)),mul(v,w*Math.sin(i*T/n))));for(let i=0;i<n;i++)quad(pt(a,r,i),pt(a,r,i+1),pt(b,q,i+1),pt(b,q,i),col)}
const bark=[.29,.22,.18],flower=stage==='young',dry=stage==='dry',fall=stage==='fall';
function blade(p,a,size,col){let u=[Math.cos(a),.16,Math.sin(a)],v=[-Math.sin(a),.24,Math.cos(a)],n=[16,12,8][L],center=add(p,mul(u,size*.38)),ring=[];for(let i=0;i<n;i++){let t=i*T/n,x=-Math.cos(t),w=Math.sin(t)*(.72+.18*Math.cos(t)),y=.12*Math.sin(5*t)+.08*Math.cos(t);ring.push(add(p,add(mul(u,size*(x+.72)),add(mul(v,size*w),[0,size*y,0]))))}for(let i=0;i<n;i++){tri(center,ring[i],ring[(i+1)%n],col);tri(center,ring[(i+1)%n],ring[i],mul(col,.83))}}
function bloom(p,a){let u=[Math.cos(a),0,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)],col=[.78,.19,.48];for(let j=0;j<5;j++){let t=j*T/5,tip=add(p,add(mul(u,.012*Math.cos(t)),[0,.012*Math.sin(t),0])),w=mul(v,.005);tri(p,add(tip,w),add(tip,[0,.003,0]),col);tri(p,add(tip,[0,.003,0]),sub(tip,w),col)}}
function pod(p,a){let u=[Math.cos(a),-.8,Math.sin(a)],v=[-Math.sin(a),0,Math.cos(a)],tip=add(p,mul(u,.065)),mid=mix(p,tip,.5),col=dry?[.35,.20,.11]:[.48,.24,.15];quad(p,add(mid,mul(v,.009)),tip,sub(mid,mul(v,.009)),col);quad(p,sub(mid,mul(v,.009)),tip,add(mid,mul(v,.009)),col)}
function twig(a,b,r,depth,angle){let mid=add(mix(a,b,.52),[(rand()-.5)*.12,.06,(rand()-.5)*.12]);tube(a,mid,r,r*.72,bark);tube(mid,b,r*.72,r*.43,bark);if(flower&&depth<=2){for(let k=0;k<[9,6,4][L];k++){let p=mix(mid,b,(k+.5)/10);for(let j=0;j<3;j++)bloom(add(p,[.015*Math.cos(j*T/3),0,.015*Math.sin(j*T/3)]),angle+j)}}if(depth>0){for(let j=0;j<3;j++){let t=angle+(j-1)*1.05+(rand()-.5)*.5,len=(.35+rand()*.35)*depth,origin=mix(mid,b,.55+j*.22),end=add(origin,[Math.cos(t)*len,.22+rand()*.35,Math.sin(t)*len]);twig(origin,end,r*.43,depth-1,t)}}else{for(let j=0;j<grow(4,[20,13,7][L]);j++){let t=rand(),p=mix(mid,b,t),ang=angle+j*2.399,off=[Math.cos(ang)*.035,.02,Math.sin(ang)*.035],base=add(p,off);if(!dry&&!flower){tube(p,base,.0015,.0008,bark);let col=fall?[.65+rand()*.2,.48+rand()*.15,.12]:[.13+rand()*.08,.32+rand()*.15,.12+rand()*.06];blade(base,ang,.032+rand()*.018,col)}else rand();if((fall||dry)&&j%6===0)pod(p,ang)}}}
for(let i=0;i<grow(1,4);i++){let a=i*T/4+rand()*.4,root=[Math.cos(a)*.07,0,Math.sin(a)*.07],fork=[Math.cos(a)*.36,.85+rand()*.25,Math.sin(a)*.36];tube(root,fork,.065,.04,bark);for(let j=0;j<grow(1,3);j++){let t=a+(j-1)*.75,end=add(fork,[Math.cos(t)*(.45+rand()*.25),.65+rand()*.35,Math.sin(t)*(.45+rand()*.25)]);twig(fork,end,.035,grow(1,2),t)}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}
export const metadata={
  "id": "tz-cercis-canadensis-var-mexicana",
  "scientific": "Cercis canadensis var. mexicana",
  "common": "Mexican Redbud",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=CECAM",
  "morphology": "https://www.wildflower.org/plants/result.php?id_plant=CECA4",
  "notes": "Original compact multistem tree, small rounded cordate undulating leaves, pink flowers on bare branches, flattened pods. Matte color approximates leathery foliage; flowers simplified and stages illustrative. Growth retrofit: Development independently adds basal trunks, crown forks, recursive twig structure and leaves. Existing palette target retained.",
  "triangleCounts": {
    "leafy": {
      "high": 108736,
      "medium": 54336,
      "low": 20672
    },
    "young": {
      "high": 47176,
      "medium": 31872,
      "low": 21248
    },
    "mature": {
      "high": 108736,
      "medium": 54336,
      "low": 20672
    },
    "fall": {
      "high": 110464,
      "medium": 55632,
      "low": 21536
    },
    "dry": {
      "high": 6784,
      "medium": 5088,
      "low": 3392
    }
  },
  "tests": "Repository validator functions: 75 base, 150 developmental; no errors or budget warnings. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Spring bloom on bare wood",
    "mature": "Summer foliage",
    "fall": "Autumn foliage and pods",
    "dry": "Bare branches and retained pods"
  },
  "framing": "bounds",
  "ready": true,
  "growthArchitecture": true,
  "architectureNote": "Development independently adds basal trunks, crown forks, recursive twig structure and leaves.",
  "growthProfile": {
    "scientific": "Cercis canadensis var. mexicana",
    "habit": "Compact multistem redbud with glossy wavy heart-shaped foliage and spring pink flowers on bare branches.",
    "reference": {
      "height": [
        18,
        25
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 25,
      "spread": 25,
      "initialHeight": 4,
      "initialSpread": 3,
      "heightYears": 12,
      "spreadYears": 14
    },
    "sources": [
      [
        "University of Florida IFAS",
        "https://ask.ifas.ufl.edu/publication/ST151"
      ]
    ],
    "note": "Source uses synonym Cercis mexicana. Existing design dimensions retained. Wildflower Center describes western native distribution; no new county eligibility claim or change. Stock dimensions and growth durations are editable estimates."
  }
};
