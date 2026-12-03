// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const stem=dry?[.49,.35,.22]:[.35,.39,.25],green=[.28,.46,.24],purple=[.81,.66,.86];
 function bloomlet(o,a,open){let end=add(o,rad(a,.006,.002));tube(o,end,.0017,.0011,dry||fall?[.43,.32,.17]:[.40,.48,.28],5);for(let k=0;k<5;k++){let q=add(end,rad(a+k*tau/5,.0013,.0012));tri(q,add(q,rad(a,.002,.001)),end,[.38,.43,.23]);}if(!open)return;let tip=add(end,rad(a,.007,.003)),side=rad(a+Math.PI/2,.002,0);tube(end,tip,.00065,.0012,purple,5);tri(tip,add(tip,side),add(tip,rad(a,.002,.0035)),purple);for(let k=-1;k<=1;k++){let p=add(tip,mul(side,k*.60)),q=add(p,rad(a,.004,-.002));tri(p,add(q,mul(side,.43)),sub(q,mul(side,.43)),tone(purple,k===0?1.06:.94));}tri(tip,add(tip,rad(a,.002,-.001)),add(tip,mul(side,.3)),[.65,.25,.54]);}
 function branch(o,a,h,reach,nodes,main){let prev=o;for(let k=1;k<=nodes;k++){let t=k/nodes,p=add(o,rad(a,reach*t*t,h*t));tube(prev,p,.00085*(1-.55*(k-1)/nodes),.00085*(1-.55*t),stem,4);let az=a+k*Math.PI/2;if(!dry){let len=j(.014,.023)*(1-.45*t)*(L===0?1.17:1);for(let s of [-1,1]){let b=az+(s<0?Math.PI:0),q=add(p,rad(b,.003,.001));tube(p,q,.00055,.00035,stem,3);leaf(q,b,len,len*.23,.20,tone(green,j(.82,1.16)),L===2);}}if((bloom||fall||dry)&&t>.46){for(let s=0;s<2;s++){let b=az+s*Math.PI,q=add(p,rad(b,.004,.002));tube(p,q,.0005,.0004,stem,3);for(let c=0;c<3;c++)bloomlet(add(q,rad(b+c*2.4,.002,.001*c)),b+c*1.3,bloom&&c===0);}}if(main&&k>1&&k<nodes-1&&r()<.24+.45*d){branch(p,az,j(.022,.060)*(1-.35*t),j(.018,.038),2+Math.floor(d*2),false);}prev=p;}}
 const n=1+Math.floor(d*3.9);for(let i=0;i<n;i++){let a=i*2.4+j(-.25,.25),h=j(.13,.23)*(.50+.50*d)*(i?j(.65,.92):1);branch(rad(a,.004*i,.002),a,h,j(.025,.064)*(.55+.45*d),Math.round([5,7,9][L]*(.65+.35*d)),true);}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-hedeoma-acinoides",
  "scientific": "Hedeoma acinoides",
  "common": "Pannyroyal (annual)",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=HEAC",
  "morphology": "https://w3.biosci.utexas.edu/prc/K12/pdf/Hedeoma%20acinoides",
  "notes": "Opposite elliptic leaves, square stems, short ascending lateral shoots, tiny lavender bilabiate flowers and persistent inflated calyces; nutlets not individually resolved. UT Williamson County flora confirms taprooted annual with condensed leafy cymes. No rosettes or rhizomes; seed regeneration not simulated. Existing common-name spelling preserved; annual pennyroyal is the preferred display alias. Flower and leaf widths slightly enlarged at low detail. No county nativity change.",
  "stageLabels": {
    "leafy": "Leafy shoots",
    "young": "Early bloom",
    "mature": "Flowering",
    "fall": "Seed maturation",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Development changes stem number, node count, short lateral branching and leaf count; one growing season only.",
  "growthProfile": {
    "scientific": "Hedeoma acinoides",
    "habit": "Slender taprooted, short-lived annual herb",
    "reference": {
      "height": [
        0.25,
        0.6666666666666666
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 1,
      "spread": 1,
      "initialHeight": 0.15,
      "initialSpread": 0.15,
      "heightYears": 0.25,
      "spreadYears": 0.25
    },
    "sources": [
      [
        "University of Texas Williamson County flora",
        "https://w3.biosci.utexas.edu/prc/K12/pdf/Hedeoma%20acinoides"
      ],
      [
        "Texas Wildbuds (cites Enquist and Correll & Johnston)",
        "https://texaswildbuds.com/hedeoma-acinoides.html"
      ]
    ],
    "note": "Texas Wildbuds describes 3–8 inch typical height. WFC species page unavailable. Keep existing 1 ft design height and spread, recommend smaller 0.5–0.75 ft height for typical new planting. Stock and 0.25-year seasonal development estimates, not perennial survival. Spread unverified."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 4160,
      "medium": 2304,
      "low": 1152
    },
    "young": {
      "high": 13532,
      "medium": 8772,
      "low": 4320
    },
    "mature": {
      "high": 13532,
      "medium": 8772,
      "low": 4320
    },
    "fall": {
      "high": 11402,
      "medium": 7302,
      "low": 3600
    },
    "dry": {
      "high": 7060,
      "medium": 5574,
      "low": 3074
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
