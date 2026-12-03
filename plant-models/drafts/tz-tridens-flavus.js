// MIT original procedural geometry.
export function buildSpecies(seed=42,stage='mature',detail='high',development=1){
 const cfg={"h":4.5,"w":2.5,"type":"grass"};
 const L=detail==='high'?2:detail==='medium'?1:0,d=Math.max(0,Math.min(1,development)),P=[],N=[],C=[],tau=2*Math.PI;let state=seed>>>0;const r=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296),j=(a,b)=>a+(b-a)*r(),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],unit=a=>mul(a,1/(Math.hypot(...a)||1)),rad=(a,x,y)=>[Math.cos(a)*x,y,Math.sin(a)*x],tone=(c,v)=>c.map(x=>Math.max(0,Math.min(1,x*v)));
 function tri(a,b,c,col){const n=unit(cross(sub(b,a),sub(c,a)));if(Math.hypot(...n)<.5)return;for(const p of [a,b,c]){P.push(...p);N.push(...n);C.push(...col);}}
 function tube(a,b,w,v,col,k=5){const f=unit(sub(b,a)),u=unit(cross(f,Math.abs(f[1])>.9?[1,0,0]:[0,1,0])),z=cross(f,u);for(let i=0;i<k;i++){const off=t=>add(mul(u,Math.cos(t*tau/k)),mul(z,Math.sin(t*tau/k))),A=add(a,mul(off(i),w)),B=add(a,mul(off(i+1),w)),D=add(b,mul(off(i),v)),E=add(b,mul(off(i+1),v));tri(A,D,B,col);tri(B,D,E,col);}}
 function leaf(o,a,len,w,rise,col,serrate=false){const u=rad(a+Math.PI/2,1,0),v=rad(a,1,rise);let old=o,edges=[o,o];const n=[2,2,3][L];for(let k=1;k<=n;k++){let t=k/n,m=add(o,mul(v,len*t)),ww=w*Math.sin(Math.PI*t)**.8*(serrate&&k%2?.78:1),q=[add(add(m,mul(u,ww)),[0,-ww*.15,0]),add(add(m,mul(u,-ww)),[0,-ww*.15,0])];for(let h=0;h<2;h++){tri(old,edges[h],q[h],col);tri(old,q[h],m,tone(col,h?.88:1));}old=m;edges=q;}}
 function berry(o,w,h,col){const a=add(o,[0,-h,0]),b=add(o,[0,h,0]);for(let k=0;k<6;k++){let p=add(o,rad(k*tau/6,w,0)),q=add(o,rad((k+1)*tau/6,w,0));tri(a,p,q,col);tri(b,q,p,tone(col,1.12));}}
 function flower(o,a,w,col,n=5){for(let k=0;k<n;k++){let b=a+k*tau/n,m=add(o,rad(b,w*.65,.12*w)),tip=add(o,rad(b,w,.03*w)),u=rad(b+Math.PI/2,w*.32,0);tri(o,add(m,u),tip,col);tri(o,tip,sub(m,u),tone(col,.90));}}
 const dry=stage==='dry',fall=stage==='fall',bloom=stage==='young'||stage==='mature'; const H=cfg.h*.3048,R=cfg.w*.1524,grass=cfg.type==='grass',spider=cfg.type==='spider',frost=cfg.type==='frost',germ=cfg.type==='germ',stem=dry?[.51,.39,.23]:[.32,.46,.22],green=dry?[.55,.43,.27]:fall?[.43,.46,.24]:[.24,.44,.21],repro=bloom||fall||dry;
 function head(o,a){if(grass){const height=H*.23,top=add(o,[0,height,0]);tube(o,top,.003,.0015,stem,3);const tiers=[4,5,7][L],col=dry?[.59,.44,.29]:[.32,.15,.24];for(let k=0;k<tiers;k++){let t=k/tiers,p=add(o,[0,height*t,0]),reach=height*(1-t)*.65;for(let b=0;b<2;b++){let az=a+k*2.4+b*Math.PI,e=add(p,rad(az,reach,-reach*.19));tube(p,e,.0016,.0007,stem,3);for(let m=1;m<=[3,4,5][L];m++){let q=add(p,mul(sub(e,p),m/([3,4,5][L]+1))),end=add(q,rad(az+(m%2?1:-1)*.72,reach*.23,-.025));tube(q,end,.0007,.0004,stem,3);berry(end,.003,.008,col);}}}}else if(spider){leaf(o,a+.7,.105,.013,.1,green);leaf(o,a-1.4,.15,.016,.1,green);for(let k=0;k<(stage==='young'?2:4);k++){const az=a+k*2.4,p=add(o,rad(az,.025,.035+j(0,.018)));tube(o,p,.0017,.0012,stem,3);if(bloom){flower(p,az,.022,[.46,.28,.81],3);for(let t=0;t<6;t++)berry(add(p,rad(t*tau/6,.004,.008)),.0018,.0025,[.98,.76,.11]);}else berry(p,.005,.009,[.39,.35,.22]);}}else if(frost){for(let k=0;k<[5,7,10][L];k++){const az=k*2.4+a,q=add(o,rad(az,.035*Math.sqrt(k+1),.035+j(0,.025)));tube(o,q,.0025,.001,stem,3);for(let m=0;m<3;m++){let p=add(q,rad(az+m*tau/3,.015,.012));if(bloom)flower(p,az,.011,[.94,.94,.86],4);else berry(p,.004,.007,[.43,.31,.19]);}}}}
 const count=Math.round((grass?[9,15,22][L]:spider?[5,8,13][L]:frost?[4,7,11][L]:[7,13,20][L])*(.25+.75*d)),nodes=Math.round((grass?4:spider?5:frost?7:6)+3*d);
 for(let i=0;i<count;i++){const a=i*2.39996+j(-.25,.25),offset=R*(grass?.16:frost?.35:.42)*Math.sqrt((i+.4)/count)*(.45+.55*d),base=rad(a,offset,.005),h=H*j(.70,1.02)*(.65+.35*d)*(grass&&repro?.77:1),spread=R*j(.16,.45)*(grass?.40:1),col=tone(green,j(.84,1.15));let prev=base;
 for(let k=1;k<=nodes;k++){let t=k/nodes,p=add(base,rad(a,spread*t*t,h*t));const w=grass?.0035:spider?.006:frost?.009:.0028;tube(prev,p,w*(1-.5*t),w*(1-.5*t)*.95,stem,grass?3:5);
 if(frost&&!dry){for(let b=0;b<3;b++){let az=a+b*tau/3,off=rad(az,.010*(1-.5*t),0);tri(prev,add(prev,off),add(p,off),col);tri(prev,add(p,off),p,col);}}
 if((!dry||grass||r()<.20)&&(!grass||t<.73)){if(grass){leaf(p,a+k*2.4,j(.14,.34),j(.008,.016),j(-.15,.45),col);}else if(spider){leaf(p,a+(k%2?1.25:-1.25),j(.13,.26),j(.012,.022),j(-.2,.25),col);}else if(frost){leaf(p,a+k*2.4,j(.12,.25)*(1-.3*t),j(.035,.057),j(-.2,.25),col,true);}else{for(let side of [-1,1])leaf(p,a+k*1.57+side*1.57,j(.026,.055),j(.012,.020),.15,col,true);}}
 if(germ&&k>1&&k<nodes){const az=a+k*1.57,q=add(p,rad(az,j(.038,.08),j(.025,.065)));tube(p,q,.0018,.0008,stem,3);if(!dry){leaf(q,az+1.5,.030,.012,.2,col,true);leaf(q,az-1.5,.030,.012,.2,col,true);}if(repro){for(let s of [-1,1]){let o=add(q,rad(az+s*1.1,.009,.012));if(bloom){flower(o,az,.008,[.95,.93,.89],4);leaf(o,az,.013,.004,.08,[.94,.91,.89]);}else berry(o,.0025,.003,[.39,.31,.19]);}}}
 prev=p;}
 if(repro&&!germ)head(prev,a);
 if(grass){for(let k=0;k<3+Math.floor(d*3);k++){const a2=a+k*2.4;leaf(base,a2,j(.22,.43),j(.008,.014),j(.4,1.2),col);}}
 }
 return {positions:new Float32Array(P),normals:new Float32Array(N),colors:new Float32Array(C)};
}

export const metadata = {
  "id": "tz-tridens-flavus",
  "scientific": "Tridens flavus",
  "common": "Purpletop Tridens",
  "primary": "https://www.wildflower.org/plants/result.php?id_plant=TRFL2",
  "morphology": "https://rangeplants.tamu.edu/plant/purpletop/",
  "notes": "Broad arching leaves, slender culms and loose pyramidal purple drooping panicles. Rhizomatous crown increases tillers, not a creeping mat; seed recruitment not simulated. USDA and Texas A&M describe bunchgrass habit. Fine floral and leaf features simplified at landscape scale; no nativity changes.",
  "stageLabels": {
    "leafy": "Leafy shoots",
    "young": "Early flowers",
    "mature": "Full seasonal display",
    "fall": "Seed or fruit stage",
    "dry": "Dry stems"
  },
  "framing": "bounds",
  "growthArchitecture": true,
  "architectureNote": "Independent development increases shoot/tiller number, nodes and basal extent; reproductive and seasonal display separate.",
  "growthProfile": {
    "scientific": "Tridens flavus",
    "habit": "Perennial warm-season bunchgrass",
    "reference": {
      "height": [
        2.5,
        7
      ],
      "spread": null,
      "foliage": null
    },
    "design": {
      "height": 4.5,
      "spread": 2.5,
      "initialHeight": 0.6,
      "initialSpread": 0.6,
      "heightYears": 3,
      "spreadYears": 4
    },
    "sources": [
      [
        "Lady Bird Johnson Wildflower Center",
        "https://www.wildflower.org/plants/result.php?id_plant=TRFL2"
      ],
      [
        "Regional botanical reference",
        "https://rangeplants.tamu.edu/plant/purpletop/"
      ],
      [
        "USDA NRCS plant guide",
        "https://plants.sc.egov.usda.gov/DocumentLibrary/plantguide/pdf/pg_trfl2.pdf"
      ]
    ],
    "note": "Height range from cited source; zero means unknown lower bound of explicit upper limit. Spread null where not sourced. Palette targets retained. Stock and time assumptions editable estimates, not measured growth."
  },
  "ready": true,
  "triangleCounts": {
    "leafy": {
      "high": 3344,
      "medium": 1620,
      "low": 972
    },
    "young": {
      "high": 33044,
      "medium": 13410,
      "low": 5346
    },
    "mature": {
      "high": 33044,
      "medium": 13410,
      "low": 5346
    },
    "fall": {
      "high": 33044,
      "medium": 13410,
      "low": 5346
    },
    "dry": {
      "high": 33044,
      "medium": 13410,
      "low": 5346
    }
  },
  "tests": "Actual repository pure validators: 75 base, 150 development; Studio validProfile true; issues []. Browser review pending."
};
