// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const cfg={"h":1.5,"w":2.5};
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=cfg.h*.3048,R=cfg.w*.1524,wood=[.40,.29,.17],green=fall?[.40,.44,.24]:dry?[.33,.34,.20]:[.29,.46,.21];const count=Math.round([14,23,36][L]*(.30+.70*d)),nodes=Math.round(4+3*d);
 function head(o,a){let tip=add(o,rad(a,.018,.08+j(0,.04)));tube(o,tip,.0018,.001,green,4);if(bloom||fall&&r()<.4){flower(tip,a,.013,[.99,.63,.045],11);berry(tip,.0045,.0028,[.91,.43,.04]);}else berry(tip,.0045,.005,[.43,.32,.17]);}
 for(let i=0;i<count;i++){let a=i*2.4+j(-.3,.3),root=rad(a,j(.015,.04),.003),prev=root,reach=R*j(.60,.92)*(.6+.4*d),h=H*j(.60,.93)*(.68+.32*d),col=tone(green,j(.78,1.19));for(let k=1;k<=nodes;k++){let t=k/nodes,p=add(root,rad(a,reach*t,.02+h*Math.sin(t*1.40)));tube(prev,p,.0035*(1-.55*t),.0035*(1-.57*t),k<3?wood:green,4);if(!dry||r()<.25){leaf(p,a+(k%2?1.2:.35),j(.032,.062),j(.011,.018),.17,col,true);leaf(p,a+(k%2?1.2:.35)+Math.PI,j(.032,.062),j(.011,.018),.17,col,true);}if(k>2&&k<nodes&&r()<.22+.54*d){let az=a+(i%2?-.85:.85),q=add(p,rad(az,j(.045,.10),j(.025,.07)));tube(p,q,.0018,.0007,green,3);if(!dry){leaf(q,az+1.1,.04,.014,.12,col,true);leaf(q,az-1.1,.04,.014,.12,col,true);}if((bloom||fall)&&r()<.45)head(q,az);}if(k===nodes&&(bloom||fall||dry&&r()<.18))head(p,a);prev=p;}}
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-wedelia-acapulcensis",
  "scientific": "Wedelia acapulcensis",
  "common": "Orange Zexmenia",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=WEAC",
  "morphology": "https://www.amwua.org/plants/orange-zexmenia",
  "notes": "Opposite slightly toothed coarse foliage, orange-yellow ray heads on elevated peduncles, many arching shoots from a woody base. Separate species-level palette ID retained; local var. hispida has its own existing asset, not overwritten. Evidence for morphology from the local variety is illustrative of the species-level record, not proof of distinct taxon in Hays. No rooting or off-footprint spread assumed; coordinator should review duplicate taxonomic representation.",
  "stageLabels": {
    "leafy": "Leafy form",
    "young": "Early bloom",
    "mature": "Flowering form",
    "fall": "Fruit / seed",
    "dry": "Dry season"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Increasing basal shoots, nodes, secondary branching and occupied radius with development; seasonal flowering independent.",
  "growthProfile": {
    "scientific": "Wedelia acapulcensis",
    "habit": "Sprawling woody-based subshrub",
    "reference": {
      "height": [
        2,
        2
      ],
      "spread": [
        3,
        3
      ],
      "foliage": null
    },
    "design": {
      "height": 1.5,
      "spread": 2.5,
      "initialHeight": 0.4,
      "initialSpread": 0.65,
      "heightYears": 2,
      "spreadYears": 3
    },
    "sources": [
      [
        "Arizona Municipal Water Users Association",
        "https://www.amwua.org/plants/orange-zexmenia"
      ],
      [
        "University of Texas Williamson County flora (var. hispida)",
        "https://w3.biosci.utexas.edu/prc/K12/pages/Wedelia%20acapulcensis%20hispida.html"
      ]
    ],
    "note": "AMWUA gives single horticultural mature heights/spreads of 2 and 3 ft, repeated as point estimates, not full biological ranges. Existing palette design sizes retained. Initial stock and maturation times editable estimates. WFC species-level URL inaccessible; WFC recognizes local var. hispida."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 9786,
      "medium": 4462,
      "low": 2698
    },
    "young": {
      "high": 13654,
      "medium": 6826,
      "low": 4084
    },
    "mature": {
      "high": 13654,
      "medium": 6826,
      "low": 4084
    },
    "fall": {
      "high": 12460,
      "medium": 6156,
      "low": 3696
    },
    "dry": {
      "high": 4012,
      "medium": 2206,
      "low": 1360
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
