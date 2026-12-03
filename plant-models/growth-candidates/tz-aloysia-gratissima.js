// Original procedural geometry, MIT.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
let s=seed>>>0;const rand=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
const P=[],N=[],C=[],add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,k)=>a.map(v=>v*k),sub=(a,b)=>add(a,mul(b,-1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1));
function tri(a,b,c,col){let n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const v of [a,b,c]){P.push(...v);N.push(...n);C.push(...col)}}
const lod={high:3,medium:2,low:1}[detail]||3, dry=stage==='dry',fall=stage==='fall',young=stage==='young', bloom=stage==='mature'||young;
function tube(a,b,r,t,col,k=4){let d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){let radial=j=>add(mul(u,Math.cos(j*6.283185/k)),mul(v,Math.sin(j*6.283185/k)));let x=radial(i),y=radial(i+1),A=add(a,mul(x,r)),B=add(a,mul(y,r)),D=add(b,mul(x,t)),E=add(b,mul(y,t));tri(A,B,D,col);tri(B,E,D,col)}}
function leaf(a,ang,len){let d=[Math.cos(ang),.22+rand()*.4,Math.sin(ang)],u=[-Math.sin(ang),0,Math.cos(ang)],tip=add(a,mul(d,len)),mid=add(a,mul(d,len*.55)),ridge=add(mid,[0,len*.09,0]),l=add(mid,mul(u,len*.20)),r=add(mid,mul(u,-len*.14)),g=.34+rand()*.17,col=fall?[.43,g,.17]:[g*.62,g,.22];tri(a,l,ridge,col);tri(l,tip,ridge,col);tri(tip,r,ridge,col);tri(r,a,ridge,col);tri(a,r,l,[.43,.52,.32]);tri(l,r,tip,[.43,.52,.32])}
function spike(a,ang){let d=unit([Math.cos(ang)*.4,1,Math.sin(ang)*.4]),len=.045+rand()*.03,b=add(a,mul(d,len));tube(a,b,.0015,.0006,[.39,.46,.23]);let count=lod*4;for(let i=0;i<count;i++){let t=i/count,theta=i*2.4,rad=.004*(1-.4*t),base=add(add(a,mul(d,len*t)),[Math.cos(theta)*rad,0,Math.sin(theta)*rad]);if(!bloom){tube(base,add(base,[0,.004,0]),.0015,.001,[.47,.37,.22]);continue}let center=add(base,[0,.003,0]);tube(base,center,.001,.0016,[.84,.85,.72]);for(let j=0;j<4;j++){let h=j*Math.PI/2+theta,edge=add(center,[Math.cos(h)*.003, .001,Math.sin(h)*.003]),l=add(edge,[-Math.sin(h)*.0015,0,Math.cos(h)*.0015]),r=add(edge,[Math.sin(h)*.0015,0,-Math.cos(h)*.0015]);tri(center,l,r,[.96,.96,.89]);tri(center,r,l,[.96,.96,.89])}}}
let trunks=dc(lod*2+13,3);for(let i=0;i<trunks;i++){let ang=i*2.399+rand()*.5,h=(1.3+rand()*.9)*(young?.65:1),spread=.35+rand()*.65,prev=[Math.cos(ang)*(.035+.012*(i%7)),0,Math.sin(ang)*(.035+.012*(i%7))];const nodes=dc(7,3);for(let j=1;j<=nodes;j++){let t=j/nodes,cur=[Math.cos(ang+.18*Math.sin(t*5))*spread*t**2.7,h*t,Math.sin(ang+.18*Math.sin(t*5))*spread*t**2.7];tube(prev,cur,(.009+.002*(i%5))*(1.08-t),(.008+.002*(i%5))*(1.04-t),[.47,.46,.41]);prev=cur;if(j<2)continue;for(let k=0;k<dc(3,1);k++){let theta=ang+(k?1:-1)*(1.1+rand()*.7),length=(.2+rand()*.28)*(1.2-t*.65),end=add(cur,[Math.cos(theta)*length,.15+rand()*.2,Math.sin(theta)*length]);tube(cur,end,.004,.0015,[.48,.47,.39]);const leafNodes=dc(lod*2+9,4);for(let m=1;m<=leafNodes;m++){let f=m/leafNodes,a=add(cur,mul(sub(end,cur),f)),az=theta+Math.PI/2+m*.8;if(!dry&&(!fall||rand()>.4)){leaf(a,az,(.018+rand()*.017)*(lod===1?1.4:1));leaf(a,az+Math.PI,(.018+rand()*.017)*(lod===1?1.4:1));if(lod===3)leaf(a,az+.7,.009)}if(m%3===0){let e=add(a,[Math.cos(az)*.075,.075,Math.sin(az)*.075]);tube(a,e,.0018,.0008,[.43,.43,.34]);if(!dry){leaf(e,az,.028);leaf(e,az+2,.024);leaf(e,az-2,.024);if(bloom||fall)spike(e,az)}}}if(bloom||fall)spike(end,theta)}}}
return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-aloysia-gratissima",
  "scientific": "Aloysia gratissima",
  "common": "Whitebrush",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ALGR2",
  "morphology": [
    "Multi-stemmed upright gray twiggy shrub; small narrow clustered leaves; slender white flower spikes.",
    "https://rangeplants.tamu.edu/plant/whitebrush-beebush-beebrush/",
    "https://www.texaswildbuds.com/aloysia-gratissima.html"
  ],
  "notes": "Fine upright clustered gray stems with unequal basal diameters; original artistic approximation: branch counts, colors, flower density and dry fruit geometry; illustrative stages, not calendar phenology. No imported assets. Revision 2: fuller distance-readable foliage or more varied frond structure; low-detail feature exaggeration is illustrative. Wildflower Center documents basal stem thickets and seed propagation; Texas A&M describes dense thickets, but neither establishes underground root suckering. Treat as woody basal clump with possible thicket formation; no flat mat overlay or automatic recruitment recommended. Deciduous to partly evergreen in mild winters; bloom responds to warm-season rain. https://www.wildflower.org/plants/result.php?id_plant=algr2 https://rangeplants.tamu.edu/plant/whitebrush-beebush-beebrush/ https://www.gardenstylesanantonio.com/plants/whitebrush/.",
  "triangleCounts": {
    "leafy": {
      "high": 140600,
      "medium": 82960,
      "low": 59700
    },
    "young": {
      "high": 551000,
      "medium": 291040,
      "low": 137460
    },
    "mature": {
      "high": 551000,
      "medium": 291040,
      "low": 137460
    },
    "fall": {
      "high": 317000,
      "medium": 174112,
      "low": 88236
    },
    "dry": {
      "high": 17480,
      "medium": 13192,
      "low": 9480
    }
  },
  "tests": "Validation pending: full combined validation timed out. Existing mature asset remains authoritative.",
  "stageLabels": {
    "leafy": "Leafy",
    "young": "Young flowering",
    "mature": "Mature flowering",
    "fall": "Sparse foliage and dry fruit",
    "dry": "Dormant"
  },
  "framing": "bounds",
  "ready": false,
  "growthArchitecture": true,
  "architectureNote": "Progressive basal trunks, main nodes, lateral branches and leaf-bearing nodes; mature parity intended but not yet verified.",
  "growthProfile": {
    "scientific": "Aloysia gratissima",
    "habit": "Multi-stemmed woody shrub capable of forming basal stem thickets",
    "reference": {
      "height": [
        3,
        10
      ],
      "spread": [
        6,
        10
      ],
      "foliage": null
    },
    "design": {
      "height": 9,
      "spread": 7,
      "initialHeight": 1.5,
      "initialSpread": 1,
      "heightYears": 5,
      "spreadYears": 5
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=algr2"
      ],
      [
        "Texas A&M Rangeland Plants",
        "https://rangeplants.tamu.edu/plant/whitebrush-beebush-beebrush/"
      ],
      [
        "SAWS Garden Style San Antonio",
        "https://www.gardenstylesanantonio.com/plants/whitebrush/"
      ]
    ],
    "note": "Texas A&M gives 3–10 ft height, SAWS 6–10 ft width; existing 9 x 7 ft design retained. Stock and timing estimates. BONAP county map not rechecked."
  },
  "growthValidationNote": "Original registry-linked draft SHA c3c34b4cf17b62637282b7bcb2a9b5acbdf5d868; split full base, development and mature parity checks before promotion. Inherited high geometry heavy; do not relax thresholds."
};
