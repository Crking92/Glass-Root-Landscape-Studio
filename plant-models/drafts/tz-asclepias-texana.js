// SPDX-License-Identifier: MIT
// Original procedural Texas milkweed.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
const age=Math.max(0,Math.min(1,Number.isFinite(development)?development:1)),dc=(m,start)=>age===1?m:Math.max(start,Math.round(start+(m-start)*age));
 let s=seed>>>0; const rnd=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
 const P=[],N=[],C=[],tau=2*Math.PI,L=detail==='high'?8:detail==='medium'?6:4;
 const add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), mul=(a,k)=>a.map(v=>v*k), cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit=a=>mul(a,1/(Math.hypot(...a)||1));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(!Math.hypot(...n))return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col)}}
 function tube(a,b,r,t,col,k=L){const d=unit(sub(b,a)),u=unit(cross(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),v=cross(d,u);for(let i=0;i<k;i++){const ring=(j)=>add(mul(u,Math.cos(tau*j/k)),mul(v,Math.sin(tau*j/k)));const x=ring(i),y=ring(i+1),p=add(a,mul(x,r)),q=add(a,mul(y,r)),w=add(b,mul(y,t)),z=add(b,mul(x,t));tri(p,q,w,col);tri(p,w,z,col)}}
 const green=[.24,.39,.16],dry=[.48,.35,.22],white=[.97,.96,.89];
 function blade(a,ang,len,width,col){const d=[Math.cos(ang),.25,Math.sin(ang)],v=[-Math.sin(ang),0,Math.cos(ang)],b=add(a,mul(d,.009));tube(a,b,.0014,.001,col,4);let prev=[b,b,b];for(let j=1;j<=L;j++){const t=j/L,m=add(b,add(mul(d,len*t),[0,-.018*t*t,0])),w=width*Math.pow(Math.sin(Math.PI*t),.8),cur=[add(m,mul(v,w)),add(m,[0,.003*Math.sin(Math.PI*t),0]),add(m,mul(v,-w))];for(let k=0;k<2;k++){tri(prev[k],cur[k],cur[k+1],col);tri(prev[k],cur[k+1],prev[k+1],col);tri(prev[k],cur[k+1],cur[k],mul(col,.82));tri(prev[k],prev[k+1],cur[k+1],mul(col,.82))}prev=cur}}
 function flower(p,ang){for(let j=0;j<5;j++){const a=ang+j*tau/5,d=[Math.cos(a),0,Math.sin(a)],v=[-d[2],0,d[0]],tip=add(p,add(mul(d,.005),[0,-.004,0])),mid=add(p,mul(d,.003));tri(p,add(mid,mul(v,.0018)),tip,white);tri(p,tip,add(mid,mul(v,-.0018)),white);const h=add(p,mul(d,.002));tube(h,add(h,[0,.004,0]),.0015,.0008,[1,.99,.94],4)}tube(p,add(p,[0,.003,0]),.0014,.001,[.83,.86,.65],5)}
 const count=dc(3+Math.floor(rnd()*3),1),scale=stage==='young'?.68:1;
 for(let i=0;i<count;i++){const a=i*2.399+rnd()*.5,h=(.34+rnd()*.20)*scale,lean=.035+rnd()*.065,base=[Math.cos(a)*.014,0,Math.sin(a)*.014],at=t=>add(base,[Math.cos(a)*lean*t*t,h*t,Math.sin(a)*lean*t*t]);const stem=stage==='dry'?dry:green;
 for(let j=0;j<8;j++)tube(at(j/8),at((j+1)/8),.003*(1-j/12),.003*(1-(j+1)/12),stem);
 for(let j=1;j<=dc(6,3);j++){const t=.12+j*.105,angle=a+j*1.57; if(stage==='dry'||(stage==='fall'&&rnd()<.25))continue;const len=(.035+rnd()*.029)*scale*(1-.35*t),col=stage==='fall'?[.53,.49,.20]:[.15+rnd()*.08,.32+rnd()*.10,.12+rnd()*.05];for(let k=0;k<2;k++)blade(at(t),angle+k*Math.PI,len,len*.24,col)}
 if(stage==='mature'||stage==='young'){for(let u=0;u<dc(stage==='young'?1:2,1);u++){const root=at(.83+u*.17),hub=add(root,[Math.cos(a+u*2)*.023,.022,Math.sin(a+u*2)*.023]);tube(root,hub,.0018,.0012,green);const n=detail==='high'?24:detail==='medium'?15:9;for(let j=0;j<n;j++){const z=(j+.5)/n,theta=j*2.399,rad=.023*Math.sqrt(1-z*z),p=add(hub,[rad*Math.cos(theta),.025*z,rad*Math.sin(theta)]);tube(hub,p,.0007,.00045,green,4);flower(p,theta)}}}
 if(stage==='fall'||stage==='dry'){const p=at(.86),d=unit([Math.cos(a)*.55,.85,Math.sin(a)*.55]),len=.085+rnd()*.035,col=stage==='dry'?dry:[.38,.53,.22];for(let j=0;j<7;j++){const r=t=>.009*Math.pow(Math.sin(Math.PI*t),.75)+.0005;tube(add(p,mul(d,len*j/7)),add(p,mul(d,len*(j+1)/7)),r(j/7),r((j+1)/7),col)}}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata={
  "id": "tz-asclepias-texana",
  "scientific": "Asclepias texana",
  "common": "Texas Milkweed",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=ASTE",
  "morphology": "https://texashistory.unt.edu/ark:/67531/metapth839167/m2/1/high_res_d/UNT_2016_0007_0036.pdf",
  "notes": "TPWD supports slender stems, opposite oval to elliptic leaves and upper-node white umbels with reflexed corollas. NPSOT https://www.npsot.org/posts/native-plant/asclepias-texana/ confirms pods and deciduous habit. Wildflower Center profile retained as primary pointer, not directly retrieved. Artistic approximations: stem count, corona hoods, flower spacing, smooth closed dry follicles and seasonal persistence; seed floss omitted. NPSOT documents perennial deciduous herb with wind-dispersed seeds and terminal white clusters. No exact-taxon evidence establishing lateral root-suckering or rhizome colonies in checked sources; no automatic fill. Primary Wildflower Center profile independently retrieved for this upgrade.",
  "triangleCounts": {
    "leafy": {
      "high": 2832,
      "medium": 2160,
      "low": 1488
    },
    "young": {
      "high": 7776,
      "medium": 5256,
      "low": 3348
    },
    "mature": {
      "high": 12720,
      "medium": 8352,
      "low": 5208
    },
    "fall": {
      "high": 2624,
      "medium": 1996,
      "low": 1368
    },
    "dry": {
      "high": 720,
      "medium": 540,
      "low": 360
    }
  },
  "tests": "75 base, 150 development and 75 exact mature buffer comparisons passed in connector evaluator. Visual/browser review pending.",
  "stageLabels": {
    "leafy": "Vegetative",
    "young": "Early bloom",
    "mature": "White umbels",
    "fall": "Green follicles",
    "dry": "Dry stalks and follicles"
  },
  "framing": "bounds",
  "ready": true,
  "architectureNote": "Increasing basal stems, opposite leaf nodes and upper flower clusters; exact original mature buffers retained. No automatic recruitment.",
  "growthProfile": {
    "scientific": "Asclepias texana",
    "habit": "Erect deciduous perennial herb, opposite leaves and small white umbels",
    "reference": {
      "height": [
        1,
        3
      ],
      "spread": [
        1,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 2,
      "spread": 2,
      "initialHeight": 0.35,
      "initialSpread": 0.35,
      "heightYears": 2,
      "spreadYears": 2
    },
    "sources": [
      [
        "Native Plant Society of Texas",
        "https://www.npsot.org/posts/native-plant/asclepias-texana/"
      ],
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=ASTE"
      ]
    ],
    "note": "NPSOT gives 1–3 ft height and spread. Retain existing 2 x 2 ft design; stock and timing editable estimates. BONAP map linked by NPSOT taxon 1406, county colors not checked; existing regional eligibility unchanged."
  },
  "growthArchitecture": true
};
