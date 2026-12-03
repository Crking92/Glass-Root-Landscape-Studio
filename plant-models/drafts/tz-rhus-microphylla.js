// MIT original procedural geometry; no imported assets.
const cfg={"mode":"sumac","h":6,"w":7};

export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const D=Math.max(0,Math.min(1,development)),L=detail==='high'?2:detail==='medium'?1:0,H=cfg.h*.3048,W=cfg.w*.1524,T=6.2831853,P=[],N=[],C=[],M=cfg.mode;
let s=seed>>>0;const r=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),A=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],m=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],sub=(a,b)=>A(a,m(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],u=a=>m(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],shade=(a,k)=>a.map(v=>Math.min(1,v*k));
const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature',green=fall?[.53,.41,.19]:[.27,.44,.23],wood=M==='sumac'?[.24,.22,.19]:[.36,.29,.22];
function tri(a,b,c,col){const n=u(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col);}
function tube(a,b,w,v,col,k=4){const f=u(sub(b,a)),x=u(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,x);for(let i=0;i<k;i++){const off=n=>A(m(x,Math.cos(n*T/k)),m(z,Math.sin(n*T/k)));quad(A(a,m(off(i),w)),A(b,m(off(i),v)),A(b,m(off(i+1),v)),A(a,m(off(i+1),w)),col);}}
function leaf(a,q,len,w,shape='oval'){const f=rad(q,1,.25),side=rad(q+T/4,1,0),c=shade(green,j(.8,1.18)),n=[3,4,6][L];let prev=[a,a,a];for(let i=1;i<=n;i++){const t=i/n;let k=Math.sin(Math.PI*t)**.65;if(shape==='oak')k*=(.5+t)*(1+.26*Math.sin(t*6*Math.PI));if(shape==='lobed')k*=.48+.52*Math.abs(Math.sin(t*3*Math.PI));const p=A(a,A(m(f,len*t),[0,len*.12*Math.sin(Math.PI*t),0])),v=[A(p,A(m(side,-w*k),[0,-w*k*.25,0])),p,A(p,A(m(side,w*k),[0,-w*k*.25,0]))];quad(prev[0],v[0],v[1],prev[1],c);quad(prev[1],v[1],v[2],prev[2],shade(c,.90));prev=v;}}
function compound(a,q,len,w,pairs){const tip=A(a,rad(q,len,len*.15));tube(a,tip,w*.08,w*.025,green,3);for(let k=0;k<pairs;k++)for(const side of [-1,1])leaf(A(a,m(sub(tip,a),(k+1)/(pairs+1))),q+side*1.1,len*(pairs===1?.8:.42),w);leaf(tip,q,len*(pairs===1?.8:.42),w);}
function ball(a,x,y,c){for(let k=0;k<6+L*2;k++){const n=6+L*2,p=A(a,rad(k*T/n,x,0)),q=A(a,rad((k+1)*T/n,x,0));tri(A(a,[0,y,0]),p,q,c);tri(A(a,[0,-y,0]),q,p,shade(c,.85));}}
function petals(a,q,sz,n,cup){ball(a,sz*.25,sz*(M==='susan'?.52:.19),M==='susan'?[.18,.10,.07]:[.72,.59,.13]);for(let i=0;i<n;i++){const z=q+i*T/n,side=rad(z+T/4,sz*(M==='susan'?.12:.25),0),p=A(a,rad(z,sz*.22,0)),mid=A(a,rad(z,sz*.65,cup*.4)),tip=A(a,rad(z,sz,cup));quad(p,A(mid,side),tip,sub(mid,side),shade([.99,.70,.025],j(.87,1)));}}
if(['wafer','oak','sumac'].includes(M)){
const tree=M!=='sumac',tr=[0,tree?H*.25*(.65+.35*D):0,0];if(tree)tube([0,0,0],tr,H*.022,H*.009,wood,6);
const branches=Math.round((M==='sumac'?16:12)*(.33+.67*D)),nodes=Math.round(3+3*D);
for(let b=0;b<branches;b++){const q=b*2.399963+j(-.4,.4),root=A(tr,rad(q,W*.035,0)),h=H*j(.48,.78)*(.7+.3*D),w=W*j(.55,.96)*(.65+.35*D);let last=root;for(let k=1;k<=nodes;k++){const t=k/nodes,p=A(root,rad(q+j(-.2,.2),w*t**.8,h*t**.75));tube(last,p,H*.012*(1-.8*t),H*.006*(1-.82*t),wood,5);if(k>=2)for(let v=0;v<1+L;v++){const z=q+(v%2?1:-1)*j(.5,1.7),tip=A(p,rad(z,W*j(.08,.20),H*j(.025,.1)));tube(p,tip,H*.0018,H*.0005,wood,3);if(!dry)for(let n=0;n<3+L*2;n++){const a=A(p,m(sub(tip,p),(n+.5)/(3+L*2))),ang=z+(n%2?1:-1)*1.1;if(M==='wafer')compound(a,ang,.13*(L===0?1.6:1),.034,1);else if(M==='sumac')compound(a,ang,.036*(L===0?2:1),.006*(L===0?2:1),3);else leaf(a,ang,.17*(L===0?1.6:1),.07,'oak');}
if((bloom||fall)&&r()<.4)for(let i=0;i<3;i++){const a=A(tip,rad(z+i*2.4,.025,.01));tube(tip,a,.001,.0006,green,3);if(M==='wafer'&&fall){const f=rad(z,1,0);for(let k=0;k<8;k++){const off=n=>A(m(f,.012*Math.cos(n*T/8)),[0,.012*Math.sin(n*T/8),0]);tri(a,A(a,off(k)),A(a,off(k+1)),[.64,.55,.29]);}ball(a,.003,.004,[.45,.34,.18]);}else if(M==='oak'){if(fall){ball(a,.009,.013,[.55,.35,.16]);ball(A(a,[0,-.006,0]),.010,.006,[.35,.27,.18]);}else tube(a,A(a,[0,-.075,0]),.003,.001,[.65,.56,.28]);}else ball(a,.006,.005,fall?[.78,.25,.10]:[.89,.89,.72]);}
}last=p;}}
}else{
const shoots=Math.round((M==='butter'?10:7)*(.3+.7*D)),nodes=Math.round(3+3*D);if(!dry)for(let i=0;i<Math.round([7,12,18][L]*(.45+.55*D));i++){const q=i*2.399963,a=rad(q,.012,.012),len=Math.min(W,.20)*j(.65,1.1);if(M==='butter')for(let v=-2;v<=2;v++)leaf(A(a,rad(q,len*.2,.02)),q+v*.5,len*.75,len*.18,'lobed');else leaf(a,q,len,len*.22);}
for(let i=0;i<shoots;i++){const q=i*2.399963+j(-.2,.2),h=H*j(.56,1)*(.65+.35*D),w=W*j(.2,.72);let last=[0,0,0];for(let k=1;k<=nodes;k++){const t=k/nodes,p=rad(q,w*t*t,h*t);tube(last,p,.003*(1-.7*t),.0008,green);if(!dry&&t<.85)leaf(p,q+(k%2?1:-1)*1.1,.085*(1-.4*t),.018,M==='butter'?'lobed':'oval');if(k===nodes&&(bloom||fall||dry)){const sz=M==='susan'?.035:.020;if(fall||dry)ball(p,sz*.3,sz*(M==='susan'?.54:.32),[.26,.18,.09]);else petals(p,q,sz,M==='susan'?12:15,M==='butter'?sz*.32:-sz*.10);}last=p;}}
}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-rhus-microphylla",
  "scientific": "Rhus microphylla",
  "common": "Littleleaf Sumac",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=RHMI3",
  "morphology": "https://rangeplants.tamu.edu/plant/littleleaf-sumac/",
  "notes": "Odd-pinnate minute foliage and orange-red fruit clusters. Disturbance resprouting documented; no continuous mat assumed. Low LOD uses enlarged leaf panels; reproductive details simplified. No visual review or county nativity reassessment. Mature seed-42 low LOD is 21,408 triangles; high is 278,376. Numerical budget passes, but optimize foliage aggregation for mass shrub placements and verify live frame rate.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early bloom",
    "mature": "Flowering",
    "fall": "Fruit or seed",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent branch or shoot and node counts vary with development; seasonal stage independent. Continuous colony layer not assumed.",
  "growthProfile": {
    "scientific": "Rhus microphylla",
    "habit": "Dense woody shrub with fine rigid branches",
    "reference": {
      "height": [
        3,
        10
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 6,
      "spread": 7,
      "initialHeight": 1.5,
      "initialSpread": 1.5,
      "heightYears": 7,
      "spreadYears": 8
    },
    "sources": [
      [
        "Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=RHMI3"
      ],
      [
        "Morphology reference",
        "https://rangeplants.tamu.edu/plant/littleleaf-sumac/"
      ],
      [
        "US Forest Service FEIS",
        "https://research.fs.usda.gov/feis/species-reviews/rhumic"
      ]
    ],
    "note": "Height reference from linked authorities; zero denotes unknown lower bound of explicit maximum. Width unknown; target, stock and timing estimates only. Nativity unchanged; BONAP verification outstanding."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 271200,
      "medium": 85120,
      "low": 19680
    },
    "young": {
      "high": 278376,
      "medium": 89212,
      "low": 21408
    },
    "mature": {
      "high": 278376,
      "medium": 89212,
      "low": 21408
    },
    "fall": {
      "high": 278376,
      "medium": 89212,
      "low": 21408
    },
    "dry": {
      "high": 2400,
      "medium": 1920,
      "low": 1440
    }
  },
  "tests": "75 base + 150 developmental cases passed using actual repository validator functions via JavaScript evaluator; zero errors/warnings. Studio validProfile and validPublished passed. Default mature equals explicit mature in tested cases. Visual/browser review pending."
};
